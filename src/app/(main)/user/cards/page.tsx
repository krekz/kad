import { Calendar, Edit3, Eye, MessageCircle } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
	Tooltip,
	TooltipContent,
	TooltipProvider,
	TooltipTrigger,
} from "@/components/ui/tooltip";
import { prisma } from "@/lib/prisma";
import { formatDateToMY } from "@/lib/utils/global-util";
import { getServerSession } from "@/lib/utils/server-only/server-auth";

export const metadata: Metadata = {
	title: "Manage Cards",
	description: "Manage and preview your invitation cards",
};

async function UserCardsPage() {
	const sessionData = await getServerSession();
	if (!sessionData) notFound();

	const cards = await prisma.card.findMany({
		where: {
			userId: sessionData.user.id,
		},
		select: {
			id: true,
			namaComboPasangan: true,
			createdAt: true,
			pakej: true,
			cardDesign: {
				select: {
					thumbnailUrl: true,
				},
			},
		},
		orderBy: {
			createdAt: "desc",
		},
	});

	return (
		<TooltipProvider>
			<div className="flex-1 py-4 w-full bg-gradient-to-br from-background to-muted/20">
				<div className="max-w-7xl mx-auto w-full">
					<div className="mb-8">
						<h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
							Purchased Cards
						</h1>
						<p className="text-muted-foreground text-xs sm:text-sm md:text-base">
							Manage and preview your beautiful cards
						</p>
					</div>

					{cards.length > 0 ? (
						<div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-2 sm:gap-3 md:gap-4">
							{cards.map((card) => (
								<div
									key={card.id}
									className="group relative bg-card rounded-xl md:rounded-2xl border border-border/50 overflow-hidden hover:shadow-xl hover:shadow-primary/10 transition-all duration-300"
								>
									{/* Card Image */}
									<div className="relative aspect-[3/4] bg-gradient-to-br from-muted/30 to-muted/10 p-2 sm:p-3 md:p-4">
										<Image
											draggable={false}
											src={card.cardDesign?.thumbnailUrl ?? `/basic.png`}
											alt={`Wedding Card - ${card.namaComboPasangan}`}
											width={600}
											height={800}
											className="w-full h-full object-contain rounded-lg transition-transform duration-300"
										/>

										{/* Overlay gradient */}
										<div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 rounded-lg" />
									</div>

									{/* Card Content */}
									<div className="p-2 sm:p-3 md:p-4 space-y-2 md:space-y-3">
										<div className="space-y-1">
											<h3 className="font-semibold text-sm sm:text-base md:text-lg line-clamp-1 group-hover:text-primary transition-colors">
												{card.namaComboPasangan}
											</h3>
											<div className="flex items-center gap-1 text-xs text-muted-foreground">
												<Calendar className="w-3 h-3 flex-shrink-0" />
												<span className="truncate">
													Created {formatDateToMY(card.createdAt, "string")}
												</span>
											</div>
										</div>

										{/* Action Buttons */}
										<div className="flex items-center justify-between py-3 border-t border-border/50">
											<div className="flex items-center gap-1 sm:gap-2">
												{/* Edit Button */}
												<Tooltip>
													<TooltipTrigger asChild>
														<Button
															variant="outline"
															size="sm"
															asChild
															className="h-7 w-7 md:h-8 md:w-8 p-0 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200"
														>
															<Link href={`/user/cards/edit/${card.id}`}>
																<Edit3 className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4" />
															</Link>
														</Button>
													</TooltipTrigger>
													<TooltipContent>
														<p>Edit Card</p>
													</TooltipContent>
												</Tooltip>

												{/* RSVP Button */}
												{card.pakej === "premium" && (
													<Tooltip>
														<TooltipTrigger asChild>
															<Button
																variant="outline"
																size="sm"
																asChild
																className="h-7 w-7 md:h-8 md:w-8 p-0 hover:bg-green-50 hover:text-green-600 hover:border-green-200"
															>
																<Link href={`/user/cards/edit/${card.id}/rsvp`}>
																	<MessageCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4" />
																</Link>
															</Button>
														</TooltipTrigger>
														<TooltipContent>
															<p>View RSVPs</p>
														</TooltipContent>
													</Tooltip>
												)}
											</div>

											{/* Preview Button */}
											<Tooltip>
												<TooltipTrigger asChild>
													<Button
														size="sm"
														asChild
														className="h-7 md:h-8 px-2 sm:px-3 text-xs sm:text-sm bg-primary hover:bg-primary/90 text-primary-foreground"
													>
														<Link href={`/preview/${card.id}`} target="_blank">
															<Eye className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 mr-1" />
															<span className="hidden sm:inline">Preview</span>
														</Link>
													</Button>
												</TooltipTrigger>
												<TooltipContent>
													<p>Preview Card</p>
												</TooltipContent>
											</Tooltip>
										</div>
									</div>
								</div>
							))}
						</div>
					) : (
						<p>No cards found.</p>
					)}
				</div>
			</div>
		</TooltipProvider>
	);
}

export default UserCardsPage;
