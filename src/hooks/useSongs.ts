import { useQuery } from "@tanstack/react-query";

interface Song {
	id: string;
	name: string;
	url: string;
	key: string;
	createdAt: string;
	updatedAt: string;
}

interface SongsResponse {
	songs: Song[];
}

export function useSongs() {
	return useQuery({
		queryKey: ["songs"],
		queryFn: async (): Promise<SongsResponse> => {
			const response = await fetch("/api/admin/songs");
			if (!response.ok) {
				throw new Error("Failed to fetch songs");
			}
			return response.json();
		},
		staleTime: 5 * 60 * 1000, // 5 minutes
	});
}

export type { Song, SongsResponse };
