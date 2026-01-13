"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardAction,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { nameToSlug } from "@/lib/utils/slug";
import {
	type CardDesignUpdateFormData,
	cardDesignUpdateSchema,
} from "@/lib/zod/card-design";
import type { AdminCardDesign } from "./page";

interface Props {
	id: string;
	design: AdminCardDesign;
}

export default function DesignDetailClient({ id, design }: Props) {
	const qc = useQueryClient();
	const router = useRouter();

	const form = useForm<CardDesignUpdateFormData>({
		resolver: zodResolver(cardDesignUpdateSchema),
		defaultValues: {
			name: design?.name || "",
			category: design?.category as "wedding" | "others" | undefined,
			tags: design?.tags as "new" | "hot" | "popular" | "none" | undefined,
			style: design?.style as "elegant" | "modern" | "classic" | undefined,
		},
		mode: "onSubmit",
	});

	const updateMutation = useMutation({
		mutationFn: async (fd: FormData) => {
			const res = await fetch(`/api/admin/card-design/${id}`, {
				method: "PATCH",
				body: fd,
			});
			if (!res.ok) {
				const d: unknown = await res.json().catch(() => ({}));
				const message = (() => {
					if (d && typeof d === "object" && "error" in d) {
						const val = (d as Record<string, unknown>).error;
						if (typeof val === "string") return val;
					}
					return "Update failed";
				})();
				throw new Error(message);
			}
			return res.json();
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["card-design", id] });
			qc.invalidateQueries({ queryKey: ["card-designs"] });
			form.reset(); // Reset form after successful update
		},
	});

	const deleteMutation = useMutation({
		mutationFn: async () => {
			const res = await fetch(`/api/admin/card-design/${id}`, {
				method: "DELETE",
			});
			if (!res.ok) throw new Error("Delete failed");
			return res.json();
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["card-designs"] });
			router.push("/admin/card-design");
		},
	});

	// Handle form submission
	const onSubmit = (data: CardDesignUpdateFormData) => {
		const fd = new FormData();

		// Only add fields that have values (for partial updates)
		if (data.name?.trim()) {
			fd.append("name", data.name.trim());
		}

		if (data.category) {
			fd.append("category", data.category);
		}

		if (data.tags) {
			fd.append("tags", data.tags);
		}

		if (data.style) {
			fd.append("style", data.style);
		}

		if (data.thumbnail) {
			fd.append("thumbnail", data.thumbnail);
		}

		if (data.backgroundFront) {
			fd.append("backgroundFront", data.backgroundFront);
		}

		if (data.contentBackground) {
			fd.append("contentBackground", data.contentBackground);
		}

		if (data.cornerTopLeft) {
			fd.append("cornerTopLeft", data.cornerTopLeft);
		}

		if (data.cornerTopRight) {
			fd.append("cornerTopRight", data.cornerTopRight);
		}

		if (data.cornerBottomLeft) {
			fd.append("cornerBottomLeft", data.cornerBottomLeft);
		}

		if (data.cornerBottomRight) {
			fd.append("cornerBottomRight", data.cornerBottomRight);
		}

		updateMutation.mutate(fd);
	};

	// Handle corner removal
	const handleRemoveCorner = (corner: string) => {
		const fd = new FormData();
		fd.append(`remove_${corner}`, "true");
		updateMutation.mutate(fd);
	};

	// Handle individual file replacement
	const handleFileReplace = (slot: string, file: File) => {
		const fd = new FormData();
		fd.append(slot, file);
		updateMutation.mutate(fd);
	};

	return (
		<div className="p-6 space-y-6">
			<Card>
				<CardHeader className="flex flex-row items-start justify-between gap-4">
					<div>
						<CardTitle>Manage Design</CardTitle>
						<CardDescription>ID: {design?.id}</CardDescription>
					</div>
					<CardAction>
						<Button>
							<Link
								target="_blank"
								href={`/preview/demo/${nameToSlug(design?.name || "")}`}
							>
								Preview
							</Link>
						</Button>
						<Button
							variant="destructive"
							disabled={deleteMutation.isPending}
							onClick={() => {
								if (confirm("Delete this design? This cannot be undone.")) {
									deleteMutation.mutate();
								}
							}}
						>
							{deleteMutation.isPending ? "Deleting..." : "Delete Design"}
						</Button>
					</CardAction>
				</CardHeader>
			</Card>

			<Card>
				<CardHeader>
					<CardTitle>Update Design Details</CardTitle>
					<CardDescription>
						Change design information (optional)
					</CardDescription>
				</CardHeader>
				<CardContent>
					<Form {...form}>
						<form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
							<FormField
								control={form.control}
								name="name"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Design Name</FormLabel>
										<FormControl>
											<Input placeholder="Optional name" {...field} />
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>

							<div className="grid gap-4 sm:grid-cols-3">
								<FormField
									control={form.control}
									name="category"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Category</FormLabel>
											<Select
												onValueChange={field.onChange}
												value={field.value}
											>
												<FormControl>
													<SelectTrigger>
														<SelectValue placeholder="Select category" />
													</SelectTrigger>
												</FormControl>
												<SelectContent>
													<SelectItem value="wedding">Wedding</SelectItem>
													<SelectItem value="others">Others</SelectItem>
												</SelectContent>
											</Select>
											<FormMessage />
										</FormItem>
									)}
								/>

								<FormField
									control={form.control}
									name="tags"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Tags</FormLabel>
											<Select
												onValueChange={field.onChange}
												value={field.value}
											>
												<FormControl>
													<SelectTrigger>
														<SelectValue placeholder="Select tags" />
													</SelectTrigger>
												</FormControl>
												<SelectContent>
													<SelectItem value="new">New</SelectItem>
													<SelectItem value="hot">Hot</SelectItem>
													<SelectItem value="popular">Popular</SelectItem>
													<SelectItem value="none">None</SelectItem>
												</SelectContent>
											</Select>
											<FormMessage />
										</FormItem>
									)}
								/>

								<FormField
									control={form.control}
									name="style"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Style</FormLabel>
											<Select
												onValueChange={field.onChange}
												value={field.value}
											>
												<FormControl>
													<SelectTrigger>
														<SelectValue placeholder="Select style" />
													</SelectTrigger>
												</FormControl>
												<SelectContent>
													<SelectItem value="elegant">Elegant</SelectItem>
													<SelectItem value="modern">Modern</SelectItem>
													<SelectItem value="classic">Classic</SelectItem>
												</SelectContent>
											</Select>
											<FormMessage />
										</FormItem>
									)}
								/>
							</div>

							<Button
								type="submit"
								disabled={updateMutation.isPending}
								className="w-full sm:w-auto"
							>
								{updateMutation.isPending ? "Updating..." : "Update Details"}
							</Button>
						</form>
					</Form>
				</CardContent>
			</Card>

			<Card>
				<CardHeader>
					<CardTitle>Current Assets</CardTitle>
					<CardDescription>Preview of uploaded images</CardDescription>
				</CardHeader>
				<CardContent className="space-y-4">
					<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
						<AssetPreview
							title="Design Thumbnail"
							url={design?.thumbnailUrl || undefined}
							slot="thumbnail"
							onReplace={handleFileReplace}
						/>
						<AssetPreview
							title="Background Front"
							url={design?.backgroundFrontUrl || undefined}
							slot="backgroundFront"
							onReplace={handleFileReplace}
						/>
						<AssetPreview
							title="Content Background"
							url={design?.contentBackgroundUrl || undefined}
							slot="contentBackground"
							onReplace={handleFileReplace}
						/>
					</div>
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
						<AssetPreview
							title="Corner TL"
							url={design?.cornerTopLeftUrl || undefined}
							slot="cornerTopLeft"
							onRemove={() => handleRemoveCorner("cornerTopLeft")}
							onReplace={handleFileReplace}
						/>
						<AssetPreview
							title="Corner TR"
							url={design?.cornerTopRightUrl || undefined}
							slot="cornerTopRight"
							onRemove={() => handleRemoveCorner("cornerTopRight")}
							onReplace={handleFileReplace}
						/>
						<AssetPreview
							title="Corner BL"
							url={design?.cornerBottomLeftUrl || undefined}
							slot="cornerBottomLeft"
							onRemove={() => handleRemoveCorner("cornerBottomLeft")}
							onReplace={handleFileReplace}
						/>
						<AssetPreview
							title="Corner BR"
							url={design?.cornerBottomRightUrl || undefined}
							slot="cornerBottomRight"
							onRemove={() => handleRemoveCorner("cornerBottomRight")}
							onReplace={handleFileReplace}
						/>
					</div>
				</CardContent>
			</Card>
		</div>
	);
}

function AssetPreview({
	title,
	url,
	onRemove,
	onReplace,
	slot,
}: {
	title: string;
	url?: string;
	onRemove?: () => void;
	onReplace?: (slot: string, file: File) => void;
	slot: string;
}) {
	const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0];
		if (file && onReplace) {
			onReplace(slot, file);
		}
		// Reset input value to allow re-uploading same file
		e.target.value = "";
	};

	return (
		<Card>
			<CardHeader className="flex flex-row items-center justify-between gap-2">
				<CardTitle className="text-base">{title}</CardTitle>
				<CardAction className="flex gap-1">
					<div>
						<Input
							type="file"
							accept="image/png,image/jpeg,image/jpg"
							onChange={handleFileChange}
							className="hidden"
							id={`file-${slot}`}
						/>
						<Button
							type="button"
							variant="outline"
							size="sm"
							onClick={() => document.getElementById(`file-${slot}`)?.click()}
						>
							{url ? "Replace" : "Upload"}
						</Button>
					</div>
					{url && onRemove ? (
						<Button
							type="button"
							variant="outline"
							size="sm"
							onClick={onRemove}
						>
							Remove
						</Button>
					) : null}
				</CardAction>
			</CardHeader>
			<CardContent>
				{url ? (
					<Image
						src={url}
						alt={title}
						width={640}
						height={320}
						className="w-auto max-w-full h-auto max-h-40 object-contain rounded bg-muted mx-auto"
						sizes="(max-width: 768px) 100vw, 50vw"
					/>
				) : (
					<div className="h-40 flex items-center justify-center text-sm text-muted-foreground">
						No image
					</div>
				)}
			</CardContent>
		</Card>
	);
}
