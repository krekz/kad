import "server-only";
import { prisma } from "@/lib/prisma";

export async function ensureOwnership(cardId: string, userId: string) {
	const card = await prisma.card.findFirst({
		where: { id: cardId, userId },
		select: { id: true, pakej: true, rsvp: true, tarikh: true, qrCode: true },
	});
	if (!card) return { ok: false as const, status: 404, message: "Not found" };
	return { ok: true as const, card };
}

export async function ensureOwnershipAndPremium(
	cardId: string,
	userId: string,
) {
	const card = await prisma.card.findFirst({
		where: { id: cardId, userId },
		select: { id: true, pakej: true },
	});
	if (!card)
		return { ok: false as const, status: 404, message: "Card not found" };
	if (card.pakej !== "premium")
		return { ok: false as const, status: 403, message: "Premium required" };
	return { ok: true as const, card };
}
