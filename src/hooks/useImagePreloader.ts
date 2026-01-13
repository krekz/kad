import { useEffect, useState } from "react";

interface UseImagePreloaderReturn {
	isLoaded: boolean;
	isLoading: boolean;
	error: string | null;
}

export function useImagePreloader(imageUrl?: string): UseImagePreloaderReturn {
	const [isLoaded, setIsLoaded] = useState(false);
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		if (!imageUrl) {
			setIsLoaded(false);
			setIsLoading(false);
			setError(null);
			return;
		}

		setIsLoading(true);
		setIsLoaded(false);
		setError(null);

		const img = new Image();

		img.onload = () => {
			setIsLoaded(true);
			setIsLoading(false);
			setError(null);
		};

		img.onerror = () => {
			setIsLoaded(false);
			setIsLoading(false);
			setError("Failed to load image");
		};

		img.src = imageUrl;

		return () => {
			img.onload = null;
			img.onerror = null;
		};
	}, [imageUrl]);

	return { isLoaded, isLoading, error };
}
