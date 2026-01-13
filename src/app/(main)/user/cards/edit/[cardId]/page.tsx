import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import CardForm from "@/components/card/card-form/CardForm";
import { ExistingCardProvider } from "@/components/providers/ExistingCardProvider";
import { prisma } from "@/lib/prisma";
import {
	canChangeDate,
	isEventLocked,
} from "@/lib/utils/server-only/cardRules";
import { getServerSession } from "@/lib/utils/server-only/server-auth";

const getCardDetails = cache(async (cardId: string, userId: string) => {
	if (!cardId || !userId) return null;

	const cardDetails = await prisma.card.findFirst({
		where: {
			id: cardId,
			userId: userId,
		},
		include: {
			hubungi: true,
			aturCara: true,
		},
	});

	return cardDetails;
});

type Props = {
	params: Promise<{ cardId: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { cardId } = await params;
	const session = await getServerSession();

	if (!session) {
		return {
			title: "Edit Card",
		};
	}

	const cardDetails = await getCardDetails(cardId, session.user.id);

	if (!cardDetails) {
		return {
			title: "Card Not Found",
		};
	}

	return {
		title: `${cardDetails.namaComboPasangan}`,
		description: `Edit invitation card for ${cardDetails.namaComboPasangan}`,
	};
}

async function EditCardPage({ params }: Props) {
	const { cardId } = await params;
	if (!cardId) notFound();
	const session = await getServerSession();
	if (!session) notFound();

	const cardDetails = await getCardDetails(cardId, session.user.id);

	if (!cardDetails) notFound();

	// Calculate lock status directly instead of making HTTP request
	const locked = isEventLocked(cardDetails.tarikh);
	const dateCheck = canChangeDate(
		cardDetails.tarikh,
		cardDetails.tarikh,
		cardDetails.dateChangeCount,
	);

	const lockStatus = {
		locked,
		remainingDateChanges: Math.max(0, 3 - cardDetails.dateChangeCount),
		freezeWindow: false,
		allowedToChangeDateToday: dateCheck.allowed,
	};

	// Transform the data to match the expected structure in CardForm
	const formattedCardDetails = {
		...cardDetails,
		fontUtama: {
			font: cardDetails.fontUtama,
			warna: cardDetails.warnaFontUtama,
		},
		fontSekunder: {
			font: cardDetails.fontSekunder,
			warna: cardDetails.warnaFontSekunder,
		},
		hubungi: cardDetails.hubungi.map((h) => ({
			nama: h.nama,
			nombor: h.nombor,
		})),
		aturCara: cardDetails.aturCara.map((a) => ({
			masa: a.masa,
			acara: a.acara,
		})),
	};

	return (
		<ExistingCardProvider
			existingCard={formattedCardDetails}
			lockStatus={lockStatus}
		>
			<CardForm />
		</ExistingCardProvider>
	);
}

export default EditCardPage;
