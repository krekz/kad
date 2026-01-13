"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { useCardDesigns } from "@/hooks/useCardDesigns";
import { nameToSlug } from "@/lib/utils/slug";

export function CardDesignsList() {
	const designsQuery = useCardDesigns();

	return (
		<Card>
			<CardHeader>
				<CardTitle>All Card Designs</CardTitle>
			</CardHeader>
			<CardContent>
				{designsQuery.isLoading ? (
					<p className="text-muted-foreground">Loading designs...</p>
				) : designsQuery.isError ? (
					<p className="text-destructive">Failed to load designs.</p>
				) : (designsQuery.data?.length ?? 0) === 0 ? (
					<p className="text-muted-foreground">No designs yet.</p>
				) : (
					<ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
						{designsQuery.data!.map((d) => (
							<li key={d.id}>
								<Card className="h-full">
									{d.thumbnailUrl && (
										<div className="aspect-video w-full overflow-hidden rounded-t-lg">
											<Image
												src={d.thumbnailUrl}
												alt={d.name || "Design thumbnail"}
												width={400}
												height={225}
												className="h-full w-full object-contain"
												sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
											/>
										</div>
									)}
									<CardHeader className="pb-3">
										<CardTitle className="text-base">
											{d.name || "(no name)"}
										</CardTitle>
										<CardDescription className="text-xs">
											{new Date(d.createdAt).toLocaleString()}
										</CardDescription>
										<div className="justify-self-end">
											<Button>
												<Link
													target="_blank"
													href={`/preview/demo/${nameToSlug(d.name || "")}`}
												>
													Preview
												</Link>
											</Button>
											<Button asChild variant="outline" size="sm">
												<Link href={`/admin/card-design/${d.id}`}>Manage</Link>
											</Button>
										</div>
									</CardHeader>
								</Card>
							</li>
						))}
					</ul>
				)}
			</CardContent>
		</Card>
	);
}
