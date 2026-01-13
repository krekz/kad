import { useEffect, useState } from "react";
import { cardDetailsStore } from "@/lib/store/cardDetailsStore";
import { useImagePreloader } from "./useImagePreloader";

interface UseCardImagesReturn {
	frontImageLoaded: boolean;
	contentImageLoaded: boolean;
	allImagesLoaded: boolean;
	isLoading: boolean;
}

export function useCardImages(): UseCardImagesReturn {
	const cardDetails = cardDetailsStore((s) => s.cardDetails);
	const [delayedContentLoaded, setDelayedContentLoaded] = useState(false);

	const frontBgUrl = cardDetails?.cardDesign?.backgroundFrontUrl;
	const contentBgUrl = cardDetails?.cardDesign?.contentBackgroundUrl;

	const { isLoaded: frontImageLoaded, isLoading: frontLoading } =
		useImagePreloader(frontBgUrl);
	const { isLoaded: contentImageActuallyLoaded, isLoading: contentLoading } =
		useImagePreloader(contentBgUrl);

	const allImagesActuallyLoaded =
		frontImageLoaded && contentImageActuallyLoaded;
	const isLoading = frontLoading || contentLoading;

	// Add 1.5s delay for content image to appear after all images are loaded
	useEffect(() => {
		if (allImagesActuallyLoaded && !delayedContentLoaded) {
			const timer = setTimeout(() => {
				setDelayedContentLoaded(true);
			}, 1500);

			return () => clearTimeout(timer);
		}

		// Reset delayed state when images are not loaded
		if (!allImagesActuallyLoaded) {
			setDelayedContentLoaded(false);
		}
	}, [allImagesActuallyLoaded, delayedContentLoaded]);

	return {
		frontImageLoaded,
		contentImageLoaded: delayedContentLoaded,
		allImagesLoaded: allImagesActuallyLoaded && delayedContentLoaded,
		isLoading,
	};
}
