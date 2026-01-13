"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { type SubmitHandler, useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
	Card,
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
import {
	type CardDesignFormData,
	cardDesignSchema,
} from "@/lib/zod/card-design";

export function CardDesignUploadForm() {
	const form = useForm<CardDesignFormData>({
		resolver: zodResolver(cardDesignSchema),
		defaultValues: {
			name: "",
			category: undefined,
			tags: undefined,
			style: undefined,
		},
		mode: "onSubmit",
	});

	const [result, setResult] = useState<null | {
		id: string;
		name: string | null;
	}>(null);

	const qc = useQueryClient();

	const mutation = useMutation({
		mutationFn: async (fd: FormData) => {
			const res = await fetch("/api/admin/card-design", {
				method: "POST",
				body: fd,
			});
			if (!res.ok) {
				const data = await res.json().catch(() => ({}));
				throw new Error(data?.error || "Upload failed");
			}
			return (await res.json()) as {
				design: { id: string; name: string | null };
			};
		},
		onSuccess: (data) => {
			setResult(data.design);
			qc.invalidateQueries({ queryKey: ["card-designs"] });
			form.reset();
		},
	});

	const onSubmit: SubmitHandler<CardDesignFormData> = (values) => {
		const fd = new FormData();
		fd.append("name", values.name);
		fd.append("category", values.category);
		fd.append("tags", values.tags);
		fd.append("style", values.style);
		fd.append("thumbnail", values.thumbnail);
		fd.append("backgroundFront", values.backgroundFront);
		fd.append("contentBackground", values.contentBackground);
		if (values.cornerTopLeft) fd.append("cornerTopLeft", values.cornerTopLeft);
		if (values.cornerTopRight)
			fd.append("cornerTopRight", values.cornerTopRight);
		if (values.cornerBottomLeft)
			fd.append("cornerBottomLeft", values.cornerBottomLeft);
		if (values.cornerBottomRight)
			fd.append("cornerBottomRight", values.cornerBottomRight);
		mutation.mutate(fd);
	};

	return (
		<Card>
			<CardHeader>
				<CardTitle>Admin: Upload Card Design</CardTitle>
				<CardDescription>
					Required: Design name, thumbnail, background front, and content
					background (max 1MB each, PNG/JPEG only). Optional: Up to 4 corner
					images.
				</CardDescription>
			</CardHeader>
			<CardContent>
				<Form {...form}>
					<form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
						<div className="grid gap-4">
							<FormField
								control={form.control}
								name="name"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Design Name *</FormLabel>
										<FormControl>
											<Input
												type="text"
												placeholder="E.g. Royal Gold"
												{...field}
											/>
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
											<FormLabel>Category *</FormLabel>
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
											<FormLabel>Tags *</FormLabel>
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
											<FormLabel>Style *</FormLabel>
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
							<FormField
								control={form.control}
								name="thumbnail"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Design Thumbnail (required)</FormLabel>
										<FormControl>
											<Input
												type="file"
												accept="image/*"
												onChange={(e) => field.onChange(e.target.files?.[0])}
											/>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
						</div>
						<div className="grid gap-4 sm:grid-cols-2">
							<FormField
								control={form.control}
								name="backgroundFront"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Background Front (required)</FormLabel>
										<FormControl>
											<Input
												type="file"
												accept="image/*"
												onChange={(e) => field.onChange(e.target.files?.[0])}
											/>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
							<FormField
								control={form.control}
								name="contentBackground"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Content Background (required)</FormLabel>
										<FormControl>
											<Input
												type="file"
												accept="image/*"
												onChange={(e) => field.onChange(e.target.files?.[0])}
											/>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
						</div>
						<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
							<FormField
								control={form.control}
								name="cornerTopLeft"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Corner Top Left</FormLabel>
										<FormControl>
											<Input
												type="file"
												accept="image/*"
												onChange={(e) => field.onChange(e.target.files?.[0])}
											/>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
							<FormField
								control={form.control}
								name="cornerTopRight"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Corner Top Right</FormLabel>
										<FormControl>
											<Input
												type="file"
												accept="image/*"
												onChange={(e) => field.onChange(e.target.files?.[0])}
											/>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
							<FormField
								control={form.control}
								name="cornerBottomLeft"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Corner Bottom Left</FormLabel>
										<FormControl>
											<Input
												type="file"
												accept="image/*"
												onChange={(e) => field.onChange(e.target.files?.[0])}
											/>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
							<FormField
								control={form.control}
								name="cornerBottomRight"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Corner Bottom Right</FormLabel>
										<FormControl>
											<Input
												type="file"
												accept="image/*"
												onChange={(e) => field.onChange(e.target.files?.[0])}
											/>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
						</div>
						{mutation.error ? (
							<p className="text-sm text-destructive">
								{(mutation.error as Error).message}
							</p>
						) : null}
						{result ? (
							<p className="text-sm text-green-600 dark:text-green-400">
								Created design {result.name || "(no name)"} with id {result.id}
							</p>
						) : null}
						<div>
							<Button type="submit" disabled={mutation.isPending}>
								{mutation.isPending ? "Uploading..." : "Create Design"}
							</Button>
						</div>
					</form>
				</Form>
			</CardContent>
		</Card>
	);
}
