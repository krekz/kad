import { create } from "zustand";
import type { CardDesign } from "@/hooks/useCardDesigns";

interface CardDesignState {
	designs: CardDesign[];
	selectedDesign: CardDesign | null;
	isLoading: boolean;
	isError: boolean;
	setDesigns: (designs: CardDesign[]) => void;
	setSelectedDesign: (design: CardDesign | null) => void;
	getDesignById: (id: string) => CardDesign | undefined;
	setLoading: (loading: boolean) => void;
	setError: (error: boolean) => void;
	reset: () => void;
}

export const cardDesignStore = create<CardDesignState>((set, get) => ({
	designs: [],
	selectedDesign: null,
	isLoading: true,
	isError: false,
	setDesigns: (designs) => set({ designs }),
	setSelectedDesign: (design) => set({ selectedDesign: design }),
	getDesignById: (id) => get().designs.find((design) => design.id === id),
	setLoading: (loading) => set({ isLoading: loading }),
	setError: (error) => set({ isError: error }),
	reset: () =>
		set({
			designs: [],
			selectedDesign: null,
			isLoading: false,
			isError: false,
		}),
}));
