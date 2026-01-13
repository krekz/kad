"use client";
import { useEffect, useState } from "react";
import BottomNavbar from "@/components/bottom-navbar";
import CardContent from "@/components/card/CardContent";
import CardFront from "@/components/card/CardFront";
import { useCardImages } from "@/hooks/useCardImages";
import { cardDetailsStore } from "@/lib/store/cardDetailsStore";
import { setCurrentFont } from "@/lib/utils/fonts";

function Card() {
	const [showNavbar, setShowNavbar] = useState(false);
	const { frontImageLoaded, contentImageLoaded } = useCardImages();

	useEffect(() => {
		const handleScroll = () => {
			const scrollPercentage =
				(window.scrollY /
					(document.documentElement.scrollHeight - window.innerHeight)) *
				100;
			setShowNavbar(scrollPercentage >= 10);
		};

		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	const cardDetails = cardDetailsStore((s) => s.cardDetails);
	if (!cardDetails) return null;

	const secondaryFont = setCurrentFont(cardDetails.fontSekunder);

	return (
		<div
			className={`w-full max-w-[420px] mx-auto min-h-dvh text-center ${secondaryFont.className} relative shadow-2xl`}
		>
			<div
				className="flex flex-col items-center justify-center w-full"
				style={{
					color: cardDetails.warnaFontSekunder,
				}}
			>
				<CardFront isLoaded={frontImageLoaded} />
				<CardContent isLoaded={contentImageLoaded} />
				<BottomNavbar show={showNavbar} />
			</div>
		</div>
	);
}

export default Card;
