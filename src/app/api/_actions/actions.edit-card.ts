"use server";

// Songs are now managed in the database via the Song model
import { prisma } from "@/lib/prisma";
import {
	canChangeDate,
	isEventLocked,
} from "@/lib/utils/server-only/cardRules";
import { getServerSession } from "@/lib/utils/server-only/server-auth";
// import type { CardPackage } from "@/lib/store/cardCreationStore";
import {
	type CardUpdateSchema,
	cardUpdateSchema,
} from "@/lib/zod/card-creation";

export interface UpdateCardResult {
	success: boolean;
	cardId?: string;
	error?: string;
	lockStatus?: {
		locked: boolean;
		remainingDateChanges: number;
		freezeWindow?: boolean;
		allowedToChangeDateToday?: boolean;
	};
}

export async function UpdateCard(
	cardId: string,
	formData: CardUpdateSchema,
): Promise<UpdateCardResult> {
	try {
		const user = await getServerSession(true);
		if (!user?.user.id) throw new Error("User not found");

		const validatedData = cardUpdateSchema
			.omit({ pakej: true })
			.parse(formData);
		// Prevent clients from altering package: remove pakej from the payload we spread later
		const cardFromDb = await prisma.card.findFirst({
			where: {
				id: cardId,
				userId: user.user.id,
			},
			select: {
				pakej: true,
				tarikh: true,
				dateChangeCount: true,
				cardDesignId: true,
			},
		});

		if (!cardFromDb) {
			throw new Error("Card not found");
		}

		// Block basic users from changing card design
		if (cardFromDb.pakej === "basic" && validatedData.cardDesignId) {
			if (validatedData.cardDesignId !== cardFromDb.cardDesignId) {
				throw new Error(
					"Upgrade to Premium to change card designs. Basic plan users cannot change their card design.",
				);
			}
		}

		// Enforce date-change rules and locking
		const currentDate = cardFromDb.tarikh;
		const nextDate = validatedData.tarikh;
		const locked = isEventLocked(currentDate);
		if (locked) {
			throw new Error(
				"Majlis telah bermula. Kad dikunci dan tidak boleh diubah.",
			);
		}

		const dateCheck = canChangeDate(
			currentDate,
			nextDate,
			cardFromDb.dateChangeCount,
		);
		if (!dateCheck.allowed) {
			throw new Error(
				dateCheck.message || "Pertukaran tarikh tidak dibenarkan.",
			);
		}

		const isChangingDate =
			currentDate.toDateString() !== nextDate.toDateString();

		const updatedCard = await prisma.$transaction(async (tx) => {
			return await tx.card.update({
				where: {
					id: cardId,
					userId: user.user.id,
				},
				data: {
					pakej: cardFromDb.pakej, // do not allow user to change plan from basic to premium
					...validatedData,
					...(cardFromDb.pakej === "basic" // enforce premium restriction for basic plan cards
						? { rsvp: false, songId: null }
						: { rsvp: validatedData.rsvp, songId: validatedData.songId }),
					fontUtama: validatedData.fontUtama.font,
					warnaFontUtama: validatedData.fontUtama.warna,
					fontSekunder: validatedData.fontSekunder.font,
					warnaFontSekunder: validatedData.fontSekunder.warna,
					// increment dateChangeCount only if the calendar day actually changes
					...(isChangingDate ? { dateChangeCount: { increment: 1 } } : {}),
					hubungi: {
						deleteMany: {},
						createMany: { data: validatedData.hubungi },
					},
					aturCara: {
						deleteMany: {},
						createMany: { data: validatedData.aturCara },
					},
				},
				select: {
					tarikh: true,
					dateChangeCount: true,
				},
			});
		});

		// Calculate updated lock status
		const updatedLocked = isEventLocked(updatedCard.tarikh);
		const updatedDateCheck = canChangeDate(
			updatedCard.tarikh,
			updatedCard.tarikh,
			updatedCard.dateChangeCount,
		);

		const lockStatus = {
			locked: updatedLocked,
			remainingDateChanges: Math.max(0, 3 - updatedCard.dateChangeCount),
			freezeWindow: false,
			allowedToChangeDateToday: updatedDateCheck.allowed,
		};

		return {
			success: true,
			cardId,
			lockStatus,
		};
	} catch (error) {
		console.error("Error updating card:", error);
		return {
			success: false,
			error: error instanceof Error ? error.message : "Failed to update card",
		};
	}
}
