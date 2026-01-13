import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import CardPreviewHydrator from "@/components/card/CardPreviewHydrator";
import { prisma } from "@/lib/prisma";
import { isEventLocked } from "@/lib/utils/server-only/cardRules";
import { getServerSession } from "@/lib/utils/server-only/server-auth";
import type { Prisma } from "../../../../../prisma/generated/prisma";

type Props = {
	params: Promise<{ cardId: string }>;
};

const getCardDetails = cache(async (cardId: string) => {
	if (!cardId) return null;

	const cardDetails = await prisma.card.findUnique({
		where: {
			id: cardId,
		},
		include: {
			aturCara: true,
			hubungi: true,
			images: true,
			cardDesign: true,
			song: true,
		},
		omit: {
			createdAt: true,
			updatedAt: true,
		},
	});
	return cardDetails;
});

export type CardDetails = Prisma.PromiseReturnType<typeof getCardDetails>;

export async function generateMetadata(
	{ params }: Props,
	parent: ResolvingMetadata,
): Promise<Metadata> {
	const { cardId } = await params;
	const cardDetails = await getCardDetails(cardId);

	if (!cardDetails) {
		return {
			title: "Card Not Found",
		};
	}

	const previousImages = (await parent).openGraph?.images || [];

	return {
		title: cardDetails.namaComboPasangan,
		description: `Jemputan ke majlis ${cardDetails.namaComboPasangan}`,
		openGraph: {
			title: `${cardDetails.namaComboPasangan}`,
			description: `Jemputan ke majlis ${cardDetails.namaComboPasangan}`,
			type: "website",
			images: [{ url: "/images/default-card.jpg" }, ...previousImages],
		},
		twitter: {
			card: "summary_large_image",
			title: `${cardDetails.namaComboPasangan}`,
			description: `Jemputan ke majlis ${cardDetails.namaComboPasangan}`,
		},
	};
}

async function PreviewCardPage({ params }: Props) {
	const { cardId } = await params;
	if (!cardId) notFound();

	const [cardDetails, session] = await Promise.all([
		getCardDetails(cardId),
		getServerSession(true),
	]);
	if (!cardDetails) notFound();

	// Determine lock/expiry
	const locked = isEventLocked(cardDetails.tarikh as unknown as Date, true);

	// Only owner can view after expiry
	if (locked) {
		const isOwner = session?.user.id && cardDetails.userId === session.user.id;
		if (!isOwner) notFound();
	}

	// Force RSVP disabled when expired (do not delete content)
	const hydrated = {
		...cardDetails,
		rsvp: locked ? false : cardDetails.rsvp,
	} as typeof cardDetails;

	return <CardPreviewHydrator cardDetails={hydrated} cardId={cardId} />;
}

export default PreviewCardPage;
