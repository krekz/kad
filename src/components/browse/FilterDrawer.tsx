"use client";

import { Filter, X } from "lucide-react";
import { useId } from "react";
import { Button } from "@/components/ui/button";
import {
	Drawer,
	DrawerClose,
	DrawerContent,
	DrawerHeader,
	DrawerTitle,
	DrawerTrigger,
} from "@/components/ui/drawer";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { browserFilterStore } from "@/lib/store/browserFilterStore";

export function FilterDrawer() {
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

	const categoryId = useId();
	const styleId = useId();
	const tagsId = useId();
	const sortId = useId();

	const hasActiveFilters =
		category !== "all" || style !== "all" || tags !== "all";

	return (
		<Drawer>
			<DrawerTrigger asChild>
				<Button variant="outline" size="sm" className="relative">
					<Filter className="h-4 w-4 mr-2" />
					Filters
					{hasActiveFilters && (
						<div className="absolute -top-1 -right-1 h-3 w-3 bg-primary rounded-full" />
					)}
				</Button>
			</DrawerTrigger>
			<DrawerContent>
				<DrawerHeader className="text-left">
					<DrawerTitle>Filter Designs</DrawerTitle>
				</DrawerHeader>
				<div className="px-4 pb-6 space-y-4">
					{/* Category Filter */}
					<div className="space-y-2">
						<label htmlFor={categoryId} className="text-sm font-medium">
							Category
						</label>
						<Select value={category} onValueChange={setCategory}>
							<SelectTrigger id={categoryId}>
								<SelectValue placeholder="Category" />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="all">All Categories</SelectItem>
								<SelectItem value="wedding">Wedding</SelectItem>
								<SelectItem value="others">Others</SelectItem>
							</SelectContent>
						</Select>
					</div>

					{/* Style Filter */}
					<div className="space-y-2">
						<label htmlFor={styleId} className="text-sm font-medium">
							Style
						</label>
						<Select value={style} onValueChange={setStyle}>
							<SelectTrigger id={styleId}>
								<SelectValue placeholder="Style" />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="all">All Styles</SelectItem>
								<SelectItem value="elegant">Elegant</SelectItem>
								<SelectItem value="modern">Modern</SelectItem>
								<SelectItem value="classic">Classic</SelectItem>
							</SelectContent>
						</Select>
					</div>

					{/* Tags Filter */}
					<div className="space-y-2">
						<label htmlFor={tagsId} className="text-sm font-medium">
							Tags
						</label>
						<Select value={tags} onValueChange={setTags}>
							<SelectTrigger id={tagsId}>
								<SelectValue placeholder="Tags" />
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
					<div className="space-y-2">
						<label htmlFor={sortId} className="text-sm font-medium">
							Sort by
						</label>
						<Select value={sort} onValueChange={setSort}>
							<SelectTrigger id={sortId}>
								<SelectValue placeholder="Sort by" />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="newest">Newest</SelectItem>
								<SelectItem value="oldest">Oldest</SelectItem>
								<SelectItem value="name-asc">Name A-Z</SelectItem>
								<SelectItem value="name-desc">Name Z-A</SelectItem>
							</SelectContent>
						</Select>
					</div>

					{/* Actions */}
					<div className="flex gap-3 pt-4">
						{hasActiveFilters && (
							<Button
								variant="outline"
								onClick={resetFilters}
								className="flex-1"
							>
								<X className="h-4 w-4 mr-2" />
								Reset
							</Button>
						)}
						<DrawerClose asChild>
							<Button className="flex-1">Apply Filters</Button>
						</DrawerClose>
					</div>
				</div>
			</DrawerContent>
		</Drawer>
	);
}
