import { create } from "zustand";

export type CategoryFilter = "all" | "wedding" | "others";
export type StyleFilter = "all" | "elegant" | "modern" | "classic";
export type TagsFilter = "all" | "new" | "hot" | "popular" | "none";
export type SortOption = "newest" | "oldest" | "name-asc" | "name-desc";

interface BrowseFiltersState {
	category: CategoryFilter;
	style: StyleFilter;
	tags: TagsFilter;
	sort: SortOption;
	searchQuery: string;

	// Actions
	setCategory: (category: CategoryFilter) => void;
	setStyle: (style: StyleFilter) => void;
	setTags: (tags: TagsFilter) => void;
	setSort: (sort: SortOption) => void;
	setSearchQuery: (query: string) => void;
	resetFilters: () => void;
}

export const browserFilterStore = create<BrowseFiltersState>((set) => ({
	// Initial state
	category: "all",
	style: "all",
	tags: "all",
	sort: "newest",
	searchQuery: "",

	// Actions
	setCategory: (category) => set({ category }),
	setStyle: (style) => set({ style }),
	setTags: (tags) => set({ tags }),
	setSort: (sort) => set({ sort }),
	setSearchQuery: (searchQuery) => set({ searchQuery }),
	resetFilters: () =>
		set({
			category: "all",
			style: "all",
			tags: "all",
			sort: "newest",
			searchQuery: "",
		}),
}));
