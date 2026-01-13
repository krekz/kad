"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { nameToSlug } from "@/lib/utils/slug";
import { AuthGuardButton } from "../browse/AuthGuardButton";

interface Design {
	id: string;
	name: string | null;
	thumbnailUrl: string | null;
	category: string | null;
}

interface DesignCarouselProps {
	designs: Design[];
}

export function DesignCarousel({ designs }: DesignCarouselProps) {
	const [currentIndex, setCurrentIndex] = useState(0);
	const [direction, setDirection] = useState(0);

	const slideVariants = {
		enter: (direction: number) => ({
			x: direction > 0 ? 300 : -300,
			opacity: 0,
		}),
		center: {
			zIndex: 1,
			x: 0,
			opacity: 1,
		},
		exit: (direction: number) => ({
			zIndex: 0,
			x: direction < 0 ? 300 : -300,
			opacity: 0,
		}),
	};

	const swipeConfidenceThreshold = 10000;
	const swipePower = (offset: number, velocity: number) => {
		return Math.abs(offset) * velocity;
	};

	const paginate = useCallback(
		(newDirection: number) => {
			setDirection(newDirection);
			setCurrentIndex((prevIndex) => {
				if (newDirection === 1) {
					return prevIndex === designs.length - 1 ? 0 : prevIndex + 1;
				} else {
					return prevIndex === 0 ? designs.length - 1 : prevIndex - 1;
				}
			});
		},
		[designs.length],
	);

	// Auto-play functionality
	useEffect(() => {
		const timer = setInterval(() => {
			paginate(1);
		}, 5000);

		return () => clearInterval(timer);
	}, [paginate]);

	return (
		<div className="md:hidden relative">
			{/* Carousel Container */}
			<div className="relative h-[420px] overflow-hidden rounded-2xl bg-gradient-to-br from-rose-50/30 via-white to-pink-50/20">
				<AnimatePresence initial={false} custom={direction}>
					<motion.div
						key={currentIndex}
						custom={direction}
						variants={slideVariants}
						initial="enter"
						animate="center"
						exit="exit"
						transition={{
							x: { type: "spring", stiffness: 300, damping: 30 },
							opacity: { duration: 0.2 },
						}}
						drag="x"
						dragConstraints={{ left: 0, right: 0 }}
						dragElastic={1}
						onDragEnd={(_, { offset, velocity }) => {
							const swipe = swipePower(offset.x, velocity.x);

							if (swipe < -swipeConfidenceThreshold) {
								paginate(1);
							} else if (swipe > swipeConfidenceThreshold) {
								paginate(-1);
							}
						}}
						className="absolute inset-0 flex items-center justify-center"
					>
						<div className="group bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden hover:shadow-2xl transition-all duration-500 w-full max-w-sm mx-auto">
							{/* Design Image */}
							<div className="relative aspect-[4/3] overflow-hidden">
								<Image
									src={
										designs[currentIndex]?.thumbnailUrl ||
										"/placeholder-card.png"
									}
									alt={designs[currentIndex]?.name || "Wedding Card Design"}
									fill
									className="object-contain transition-transform duration-700"
									priority
								/>
								<div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
							</div>

							{/* Design Info */}
							<div className="p-6 bg-white">
								<div className="flex items-center justify-between mb-4">
									<h3 className="font-bold text-xl text-slate-900 group-hover:text-rose-600 transition-colors duration-300">
										{designs[currentIndex]?.name}
									</h3>
									<span className="text-xs text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full font-medium">
										{designs[currentIndex]?.category}
									</span>
								</div>

								<div className="flex gap-2">
									<Button asChild className="flex-1" variant="outline">
										<Link
											href={`/preview/demo/${nameToSlug(designs[currentIndex]?.name || "")}`}
										>
											Preview
										</Link>
									</Button>
									<AuthGuardButton
										href={`/browse/${designs[currentIndex]?.id}`}
										className="flex-1 text-xs sm:text-sm h-9 px-2 sm:px-3 bg-primary hover:bg-primary/90"
									>
										<span className="hidden sm:inline">Buy Now</span>
										<span className="sm:hidden">Buy</span>
									</AuthGuardButton>
								</div>
							</div>
						</div>
					</motion.div>
				</AnimatePresence>
			</div>

			{/* Navigation Dots */}
			<div className="flex justify-center items-center gap-2 mt-6">
				{designs.map((_, index) => (
					<button
						key={index}
						type="button"
						onClick={() => {
							setDirection(index > currentIndex ? 1 : -1);
							setCurrentIndex(index);
						}}
						className={`transition-all duration-300 rounded-full ${
							index === currentIndex
								? "w-8 h-2 bg-gradient-to-r from-rose-500 to-pink-600"
								: "w-2 h-2 bg-gray-300 hover:bg-gray-400"
						}`}
						aria-label={`Go to slide ${index + 1}`}
					/>
				))}
			</div>
		</div>
	);
}
