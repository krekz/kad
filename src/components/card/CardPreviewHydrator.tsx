"use client";

import { useLayoutEffect } from "react";
import type { CardDetails } from "@/app/(preview)/preview/[cardId]/page";
import { cardDetailsStore } from "@/lib/store/cardDetailsStore";
import Card from "./Card";

interface Props {
	cardDetails: CardDetails;
	cardId: string;
}

export default function CardPreviewHydrator({ cardDetails }: Props) {
	const card = cardDetailsStore((s) => s.cardDetails);
	const setCardDetails = cardDetailsStore((s) => s.setCardDetails);

	useLayoutEffect(() => {
		if (!card) setCardDetails(cardDetails);
	}, [card, cardDetails, setCardDetails]);

	if (!card) return null; // render after store is hydrated
	return <Card />;
}
