import { useQuery } from "@tanstack/react-query";

export interface CardDesign {
	id: string;
	name: string | null;
	category: string;
	tags: string;
	style: string;
	thumbnailUrl: string | null;
	createdAt: string;
	_count: {
		cards: number;
	};
}

interface BrowseDesignsResponse {
	designs: CardDesign[];
}

async function fetchDesigns(): Promise<BrowseDesignsResponse> {
	const response = await fetch("/api/browse/designs");
	if (!response.ok) {
		throw new Error("Failed to fetch designs");
	}
	return response.json();
}

export function useBrowseDesigns() {
	return useQuery({
		queryKey: ["browse-designs"],
		queryFn: fetchDesigns,
		staleTime: 5 * 60 * 1000, // 5 minutes
	});
}
