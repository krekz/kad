import * as motion from "motion/react-client";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";
import { AuthGuardButton } from "../browse/AuthGuardButton";
import { Badge } from "../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { DesignCarousel } from "./DesignCarousel";

async function FeaturedDesigns() {
	// Fetch 3 designs from database
	const designs = await prisma.cardDesign.findMany({
		take: 4,
		orderBy: {
			createdAt: "desc",
		},
		select: {
			id: true,
			name: true,
			thumbnailUrl: true,
			category: true,
		},
	});

	return (
		<section className="py-10 px-4">
			<div className="mx-auto max-w-7xl">
				{/* Header with Browse All button */}
				<motion.div
					className="flex items-center justify-between mb-12"
					initial={{ opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6, ease: "easeOut" }}
				>
					<div>
						<h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
							Tema Popular Pilihan
						</h2>
						<p className="text-lg text-slate-600">
							Lihat koleksi tema kad jemputan terpopular minggu ini
						</p>
					</div>
					<Button asChild variant="outline" className="hidden md:flex">
						<Link href="/browse" className="flex items-center gap-2">
							Lihat Semua Tema
							<svg
								width="16"
								height="16"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="2"
								aria-hidden="true"
							>
								<path d="M5 12h14M12 5l7 7-7 7" />
							</svg>
						</Link>
					</Button>
				</motion.div>

				{/* Design Cards - Carousel on Mobile, Grid on Desktop */}
				<div>
					{/* Mobile Carousel */}
					<DesignCarousel designs={designs} />

					{/* Desktop Grid */}
					<div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-5">
						{designs.map((design, index) => (
							<motion.div
								key={design.id}
								initial={{ opacity: 0, y: 40 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{
									duration: 0.6,
									delay: index * 0.15,
									ease: "easeOut",
								}}
							>
								<Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 gap-2">
									<div className="relative aspect-[4/3] overflow-hidden">
										<Image
											draggable={false}
											src={design.thumbnailUrl || "/placeholder-card.png"}
											alt={design.name || "Wedding Card Design"}
											fill
											className="object-contain transition-transform duration-300"
										/>
									</div>

									<CardHeader className="pb-3">
										<div className="flex items-center justify-between">
											<CardTitle className="text-lg transition-colors">
												{design.name}
											</CardTitle>
											<Badge variant="secondary" className="text-xs">
												{design.category}
											</Badge>
										</div>
									</CardHeader>

									<CardContent className="pt-0">
										<div className="flex gap-2">
											<Button asChild variant="outline" className="flex-1">
												<Link href={`/preview/${design.id}`}>Preview</Link>
											</Button>
											<AuthGuardButton
												href={`/browse/${design.id}`}
												className="flex-1"
											>
												Buy
											</AuthGuardButton>
										</div>
									</CardContent>
								</Card>
							</motion.div>
						))}
					</div>
				</div>

				{/* Mobile Browse All Button */}
				<div className="flex justify-center mt-12 md:hidden">
					<Button asChild variant="outline" size="lg">
						<Link href="/browse" className="flex items-center gap-2">
							Lihat Semua Tema
							<svg
								width="16"
								height="16"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="2"
								aria-hidden="true"
							>
								<path d="M5 12h14M12 5l7 7-7 7" />
							</svg>
						</Link>
					</Button>
				</div>
			</div>
		</section>
	);
}

export default FeaturedDesigns;
