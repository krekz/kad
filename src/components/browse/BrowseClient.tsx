"use client";

import { Eye, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useDebounce } from "use-debounce";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { type CardDesign, useBrowseDesigns } from "@/hooks/useBrowseDesigns";
import { browserFilterStore } from "@/lib/store/browserFilterStore";
import { nameToSlug } from "@/lib/utils/slug";
import { Input } from "../ui/input";
import { AuthGuardButton } from "./AuthGuardButton";
import { DesktopFilters } from "./DesktopFilters";
import { FilterDrawer } from "./FilterDrawer";

function BrowseHeader() {
	const { setSearchQuery } = browserFilterStore();
	const [localSearchQuery, setLocalSearchQuery] = useState("");
	const [debouncedSearchQuery] = useDebounce(localSearchQuery, 300);

	// Update the global search query when debounced value changes
	useEffect(() => {
		setSearchQuery(debouncedSearchQuery);
	}, [debouncedSearchQuery, setSearchQuery]);

	return (
		<div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
			<div className="space-y-2">
				<h1 className="text-3xl md:text-4xl font-bold tracking-tight">
					Browse Designs
				</h1>
				<p className="text-muted-foreground">
					Discover beautiful invitation designs for your special occasions
				</p>
			</div>

			{/* Search and Mobile Filter */}
			<div className="flex gap-3 w-full lg:w-auto">
				{/* Search */}
				<div className="relative flex-1 lg:flex-none">
					<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
					<Input
						placeholder="Search designs..."
						value={localSearchQuery}
						onChange={(e) => setLocalSearchQuery(e.target.value)}
						className="pl-10 w-full lg:w-[250px]"
					/>
				</div>

				{/* Mobile Filter Button */}
				<div className="lg:hidden">
					<FilterDrawer />
				</div>
			</div>
		</div>
	);
}

function DesignCard({ design }: { design: CardDesign }) {
	const designSlug = design.name ? nameToSlug(design.name) : design.id;
	const isHot = design.tags === "hot";
	const isPopular = design.tags === "popular";

	return (
		<Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 border-0 shadow-sm gap-0">
			<div className="aspect-[4/3] overflow-hidden bg-muted/50 relative">
				{design.thumbnailUrl ? (
					<Image
						draggable={false}
						src={design.thumbnailUrl}
						alt={design.name || "Design thumbnail"}
						width={300}
						height={225}
						className="h-full w-full object-contain transition-transform duration-700"
					/>
				) : (
					<div className="h-full w-full flex items-center justify-center text-muted-foreground">
						No preview
					</div>
				)}

				{/* Badges */}
				<div className="absolute top-3 right-3 flex flex-col gap-1">
					{isHot && (
						<Badge
							variant="secondary"
							className="bg-red-500/90 text-white backdrop-blur-sm"
						>
							Hot
						</Badge>
					)}
					{isPopular && (
						<Badge
							variant="secondary"
							className="bg-purple-500/90 text-white backdrop-blur-sm"
						>
							Popular
						</Badge>
					)}
				</div>
			</div>

			<CardHeader className="p-3 sm:p-4 pb-2 sm:pb-3">
				<CardTitle className="text-sm sm:text-lg font-semibold line-clamp-1">
					{design.name || "Untitled Design"}
				</CardTitle>
				<CardDescription className="line-clamp-2 text-xs sm:text-sm">
					{design.style.charAt(0).toUpperCase() + design.style.slice(1)}{" "}
					{design.category} invitation design
				</CardDescription>
			</CardHeader>

			<CardFooter className="p-2 sm:p-4 pt-0 flex flex-row gap-1 sm:gap-2">
				<Button
					variant="outline"
					size="sm"
					className="flex-1 text-xs sm:text-sm h-9 px-2 sm:px-3"
					asChild
				>
					<Link target="_blank" href={`/preview/demo/${designSlug}`}>
						<Eye className="w-3 h-3 sm:w-4 sm:h-4 sm:mr-2" />
						<span className="hidden sm:inline">Preview</span>
					</Link>
				</Button>

				<AuthGuardButton
					size="sm"
					className="flex-1 text-xs sm:text-sm h-9 px-2 sm:px-3 bg-primary hover:bg-primary/90"
					href={`/browse/${design.id}`}
				>
					<span className="hidden sm:inline">Buy Now</span>
					<span className="sm:hidden">Buy</span>
				</AuthGuardButton>
			</CardFooter>
		</Card>
	);
}

export default function BrowseClient() {
	const { data, isLoading, error } = useBrowseDesigns();
	const { category, style, tags, sort, searchQuery } = browserFilterStore();

	const filteredAndSortedDesigns = useMemo(() => {
		if (!data?.designs) return [];

		const filtered = data.designs.filter((design) => {
			// Category filter
			if (category !== "all" && design.category !== category) return false;

			// Style filter
			if (style !== "all" && design.style !== style) return false;

			// Tags filter
			if (tags !== "all" && design.tags !== tags) return false;

			// Search filter
			if (searchQuery) {
				const query = searchQuery.toLowerCase();
				const name = design.name?.toLowerCase() || "";
				const categoryMatch = design.category.toLowerCase().includes(query);
				const styleMatch = design.style.toLowerCase().includes(query);
				const tagsMatch = design.tags.toLowerCase().includes(query);

				if (
					!name.includes(query) &&
					!categoryMatch &&
					!styleMatch &&
					!tagsMatch
				) {
					return false;
				}
			}

			return true;
		});

		// Sort
		filtered.sort((a, b) => {
			switch (sort) {
				case "newest":
					return (
						new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
					);
				case "oldest":
					return (
						new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
					);
				case "name-asc":
					return (a.name || "").localeCompare(b.name || "");
				case "name-desc":
					return (b.name || "").localeCompare(a.name || "");
				default:
					return 0;
			}
		});

		return filtered;
	}, [data?.designs, category, style, tags, sort, searchQuery]);

	if (error) {
		return (
			<div className="mx-auto py-12 px-2 sm:px-4 space-y-8">
				<div className="text-center">
					<h2 className="text-2xl font-bold text-destructive">
						Error Loading Designs
					</h2>
					<p className="text-muted-foreground mt-2">
						Please try refreshing the page
					</p>
				</div>
			</div>
		);
	}

	return (
		<div className="px-2 md:px-0 mx-auto max-w-7xl py-4 space-y-8">
			{/* Header with Search and Mobile Filter */}
			<BrowseHeader />

			{/* Desktop Layout with Sidebar */}
			<div className="flex gap-8">
				{/* Desktop Filters Sidebar */}
				<div className="hidden lg:block flex-shrink-0">
					<DesktopFilters />
				</div>

				{/* Main Content */}
				<div className="flex-1 space-y-6">
					{isLoading ? (
						<div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-2 sm:gap-3">
							{Array.from({ length: 8 }).map((_, i) => (
								<Card
									key={i}
									className="overflow-hidden animate-pulse border-none py-8 gap-0"
								>
									<div className="aspect-[4/3] bg-muted" />
									<CardHeader className="p-3 sm:p-4">
										<div className="h-4 bg-muted rounded w-3/4" />
										<div className="h-3 bg-muted rounded w-full" />
									</CardHeader>
									<CardFooter className="p-2 sm:p-4 pt-0 flex gap-2">
										<div className="h-9 bg-muted rounded flex-1" />
										<div className="h-9 bg-muted rounded flex-1" />
									</CardFooter>
								</Card>
							))}
						</div>
					) : filteredAndSortedDesigns.length === 0 ? (
						<div className="text-center py-12">
							<h3 className="text-xl font-semibold text-muted-foreground">
								No designs found
							</h3>
							<p className="text-muted-foreground mt-2">
								Try adjusting your filters or search terms
							</p>
						</div>
					) : (
						<div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-2 sm:gap-3">
							{filteredAndSortedDesigns.map((design) => (
								<DesignCard key={design.id} design={design} />
							))}
						</div>
					)}
				</div>
			</div>
		</div>
	);
}
