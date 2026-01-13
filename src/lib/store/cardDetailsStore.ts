import { create } from "zustand";
import type { CardDetails } from "@/app/(preview)/preview/[cardId]/page";

interface CardDetailsState {
	cardDetails: CardDetails | null;
	setCardDetails: (data: CardDetails) => void;
	reset: () => void;
}

export const cardDetailsStore = create<CardDetailsState>((set) => ({
	cardDetails: null,
	setCardDetails: (data) => set({ cardDetails: data }),
	reset: () => set({ cardDetails: null }),
}));
