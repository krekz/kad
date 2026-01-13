"use client";

import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { cardDesignStore } from "@/lib/store/cardDesignStore";

export interface CardDesign {
	id: string;
	name: string | null;
	createdAt: string;
	thumbnailUrl: string | null;
	thumbnailKey: string | null;
	backgroundFrontUrl: string;
	backgroundFrontKey: string;
	contentBackgroundUrl: string;
	contentBackgroundKey: string;
	cornerTopLeftUrl: string | null;
	cornerTopLeftKey: string | null;
	cornerTopRightUrl: string | null;
	cornerTopRightKey: string | null;
	cornerBottomLeftUrl: string | null;
	cornerBottomLeftKey: string | null;
	cornerBottomRightUrl: string | null;
	cornerBottomRightKey: string | null;
	_count: { cards: number };
}

async function fetchCardDesigns(): Promise<CardDesign[]> {
	const res = await fetch("/api/admin/card-design", { method: "GET" });
	if (!res.ok) throw new Error("Failed to load designs");
	const data = (await res.json()) as { designs: CardDesign[] };
	return data.designs;
}

export function useCardDesigns() {
	const { setDesigns, setLoading, setError } = cardDesignStore();

	const query = useQuery({
		queryKey: ["card-designs"],
		queryFn: fetchCardDesigns,
		staleTime: 60_000,
	});

	// Sync with Zustand store when data changes
	useEffect(() => {
		setLoading(query.isPending);
		setError(query.isError);

		if (query.isSuccess && query.data) {
			setDesigns(query.data);
		}
	}, [
		query.data,
		query.isPending,
		query.isSuccess,
		query.isError,
		setDesigns,
		setLoading,
		setError,
	]);

	return query;
}
