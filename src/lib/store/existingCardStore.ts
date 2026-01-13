import { create } from "zustand";
import type { CardCreationSchema } from "@/lib/zod/card-creation";

interface ExistingCardState {
	// Card data
	existingCard: (CardCreationSchema & { id: string }) | null;

	// Lock status
	lockStatus: {
		locked: boolean;
		remainingDateChanges: number;
		freezeWindow?: boolean;
		allowedToChangeDateToday?: boolean;
	} | null;

	// Legacy pakej for backward compatibility
	pakej: "basic" | "premium";

	// Actions
	setExistingCard: (card: CardCreationSchema & { id: string }) => void;
	setLockStatus: (status: {
		locked: boolean;
		remainingDateChanges: number;
		freezeWindow?: boolean;
		allowedToChangeDateToday?: boolean;
	}) => void;
	setPakej: (pakej: "basic" | "premium") => void;
	reset: () => void;
}

export const existingCardStore = create<ExistingCardState>((set) => ({
	existingCard: null,
	lockStatus: null,
	pakej: "basic",

	setExistingCard: (card) =>
		set({
			existingCard: card,
			pakej: card.pakej as "basic" | "premium",
		}),
	setLockStatus: (status) => set({ lockStatus: status }),
	setPakej: (pakej) => set({ pakej }),
	reset: () =>
		set({
			existingCard: null,
			lockStatus: null,
			pakej: "basic",
		}),
}));
