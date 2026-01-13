import Image from "next/image";
import { useEffect, useState } from "react";
import { Card, CardContent as CardContentUI } from "@/components/ui/card";
import type { CarouselApi } from "@/components/ui/carousel";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
} from "@/components/ui/carousel";
import { cardDetailsStore } from "@/lib/store/cardDetailsStore";
import { cn } from "@/lib/utils";

function CardCarousel() {
	// Carousel state for syncing thumbnails (must be before any early returns)
	const [carouselApi, setCarouselApi] = useState<CarouselApi | null>(null);
	const [selectedIndex, setSelectedIndex] = useState(0);

	useEffect(() => {
		if (!carouselApi) return;
		const onSelect = () => setSelectedIndex(carouselApi.selectedScrollSnap());
		onSelect();
		carouselApi.on("select", onSelect);
		return () => {
			carouselApi.off("select", onSelect);
		};
	}, [carouselApi]);

	const cardImages = cardDetailsStore((s) => s.cardDetails?.images);
	if (!cardImages) return null;
	return (
		<div className="mt-7">
			{cardImages.length > 0 && (
				<Carousel
					className="w-full max-w-sm mx-auto"
					setApi={(api) => setCarouselApi(api)}
				>
					<CarouselContent>
						{cardImages?.map((image, index) => (
							<CarouselItem key={index}>
								<div className="p-1">
									<Card className="overflow-hidden py-0">
										<CardContentUI className="p-0">
											<div className="aspect-square w-full relative">
												<Image
													fill
													src={image.url}
													alt={`carousel ${index + 1}`}
													className="object-cover"
													loading="lazy"
													decoding="async"
												/>
											</div>
										</CardContentUI>
									</Card>
								</div>
							</CarouselItem>
						))}
					</CarouselContent>
					{/* <CarouselPrevious className="left-2" />
					<CarouselNext className="right-2" /> */}
				</Carousel>
			)}

			{/* Thumbnails */}
			{cardImages?.length > 1 ? (
				<div className="mt-3 flex flex-wrap justify-center gap-2 px-4">
					{cardImages?.map((image, index) => (
						<button
							key={index}
							type="button"
							onClick={() => carouselApi?.scrollTo(index)}
							aria-label={`Go to image ${index + 1}`}
							className={cn(
								"relative overflow-hidden rounded-md border focus:outline-none focus:ring-2 focus:ring-amber-500/70",
								selectedIndex === index
									? "ring-2 ring-amber-500 border-amber-500"
									: "border-black",
							)}
						>
							<Image
								src={image.url}
								alt={`thumbnail ${index + 1}`}
								width={64}
								height={64}
								className="h-16 w-16 object-cover"
								loading="lazy"
								decoding="async"
							/>
						</button>
					))}
				</div>
			) : null}
		</div>
	);
}

export default CardCarousel;
