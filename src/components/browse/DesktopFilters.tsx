"use client";

import { Button } from "@/components/ui/button";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { browserFilterStore } from "@/lib/store/browserFilterStore";

export function DesktopFilters() {
	const {
		category,
		style,
		tags,
		sort,
		setCategory,
		setStyle,
		setTags,
		setSort,
		resetFilters,
	} = browserFilterStore();

	const hasActiveFilters =
		category !== "all" || style !== "all" || tags !== "all";

	return (
		<div className="w-44 space-y-8">
			{/* Header */}
			<div className="flex items-center justify-between">
				<h3 className="font-medium text-lg">Filters</h3>
				{hasActiveFilters && (
					<Button
						variant="ghost"
						size="sm"
						onClick={resetFilters}
						className="text-xs text-muted-foreground hover:text-foreground"
					>
						Clear all
					</Button>
				)}
			</div>

			{/* Filters */}
			<div className="space-y-6">
				{/* Category */}
				<div className="space-y-3">
					<h4 className="text-sm font-medium">Category</h4>
					<Select value={category} onValueChange={setCategory}>
						<SelectTrigger className="h-10 border-0 border-b border-border w-full rounded-none bg-transparent focus:ring-0 focus:border-foreground">
							<SelectValue placeholder="All Categories" />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="all">All Categories</SelectItem>
							<SelectItem value="wedding">Wedding</SelectItem>
							<SelectItem value="others">Others</SelectItem>
						</SelectContent>
					</Select>
				</div>

				{/* Style */}
				<div className="space-y-3">
					<h4 className="text-sm font-medium">Style</h4>
					<Select value={style} onValueChange={setStyle}>
						<SelectTrigger className="h-10 border-0 border-b border-border w-full rounded-none bg-transparent focus:ring-0 focus:border-foreground">
							<SelectValue placeholder="All Styles" />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="all">All Styles</SelectItem>
							<SelectItem value="elegant">Elegant</SelectItem>
							<SelectItem value="modern">Modern</SelectItem>
							<SelectItem value="classic">Classic</SelectItem>
						</SelectContent>
					</Select>
				</div>

				{/* Tags */}
				<div className="space-y-3">
					<h4 className="text-sm font-medium">Tags</h4>
					<Select value={tags} onValueChange={setTags}>
						<SelectTrigger className="h-10 border-0 border-b border-border w-full rounded-none bg-transparent focus:ring-0 focus:border-foreground">
							<SelectValue placeholder="All Tags" />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="all">All Tags</SelectItem>
							<SelectItem value="new">New</SelectItem>
							<SelectItem value="hot">Hot</SelectItem>
							<SelectItem value="popular">Popular</SelectItem>
							<SelectItem value="none">None</SelectItem>
						</SelectContent>
					</Select>
				</div>

				{/* Sort */}
				<div className="space-y-3 pt-4 border-t border-border">
					<h4 className="text-sm font-medium">Sort by</h4>
					<Select value={sort} onValueChange={setSort}>
						<SelectTrigger className="h-10 border-0 border-b border-border w-full rounded-none bg-transparent focus:ring-0 focus:border-foreground">
							<SelectValue placeholder="Newest" />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="newest">Newest</SelectItem>
							<SelectItem value="oldest">Oldest</SelectItem>
							<SelectItem value="name-asc">Name A-Z</SelectItem>
							<SelectItem value="name-desc">Name Z-A</SelectItem>
						</SelectContent>
					</Select>
				</div>
			</div>
		</div>
	);
}
