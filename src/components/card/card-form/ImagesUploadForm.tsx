"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Trash2, Upload } from "lucide-react";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useMemo, useState } from "react";
import { useDropzone } from "react-dropzone";
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
	AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { FormLabel } from "@/components/ui/form";

interface CardImageItem {
	id: string;
	url: string;
	key: string;
}

function ImagesUploadForm() {
	const params = useParams();
	const cardId = useMemo(() => (params?.cardId as string) || "", [params]);

	const [error, setError] = useState<string | null>(null);
	const queryClient = useQueryClient();
	const imagesQuery = useQuery<{ images: CardImageItem[] }>({
		queryKey: ["card-images", cardId],
		enabled: Boolean(cardId),
		queryFn: async () => {
			const res = await fetch(`/api/card/${cardId}/images`, {
				cache: "no-store",
			});
			if (!res.ok) throw new Error("Gagal memuatkan gambar");
			return (await res.json()) as { images: CardImageItem[] };
		},
	});

	const maxImages = 5;
	const current = imagesQuery.data?.images?.length ?? 0;
	const remaining = Math.max(0, maxImages - current);
	const accept = {
		"image/jpeg": [],
		"image/png": [],
		"image/webp": [],
		"image/jpg": [],
	} as const;

	const uploadMutation = useMutation<{ image: CardImageItem }, Error, File>({
		mutationFn: async (file: File) => {
			const formData = new FormData();
			formData.append("file", file);
			const res = await fetch(`/api/card/${cardId}/images`, {
				method: "POST",
				body: formData,
			});
			if (!res.ok) {
				const j = await res.json().catch(() => ({}));
				throw new Error(j?.error || "Gagal memuat naik");
			}
			return (await res.json()) as { image: CardImageItem };
		},
		onSuccess: () => {
			void queryClient.invalidateQueries({ queryKey: ["card-images", cardId] });
		},
		onError: (e: unknown) =>
			setError(e instanceof Error ? e.message : "Gagal memuat naik"),
	});

	const deleteMutation = useMutation({
		mutationFn: async (key: string) => {
			const res = await fetch(
				`/api/card/${cardId}/images?key=${encodeURIComponent(key)}`,
				{ method: "DELETE" },
			);
			if (!res.ok) throw new Error("Gagal memadam");
			return true;
		},
		onSuccess: () => {
			void queryClient.invalidateQueries({ queryKey: ["card-images", cardId] });
		},
		onError: (e: unknown) =>
			setError(e instanceof Error ? e.message : "Gagal memadam"),
	});

	const onDropAccepted = (files: File[]) => {
		if (!files?.length || remaining <= 0) return;
		setError(null);
		const batch = files.slice(0, remaining);
		(async () => {
			for (const f of batch) {
				await uploadMutation.mutateAsync(f);
			}
		})().catch(() => {});
	};

	const onDropRejected = () => {
		setError("Fail ditolak. Pastikan format JPG/PNG/WEBP dan maksimum 5MB.");
	};

	const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
		onDropAccepted,
		onDropRejected,
		accept,
		maxFiles: remaining || 1,
		maxSize: 5 * 1024 * 1024,
		disabled: remaining <= 0 || uploadMutation.isPending,
		multiple: true,
		noClick: true,
		noKeyboard: true,
	});
	return (
		<div className="space-y-3">
			{/* Images uploader */}
			<div className="flex items-center justify-between">
				<FormLabel>Gambar (pilihan)</FormLabel>
				<span className="text-xs text-muted-foreground">
					{imagesQuery.data?.images?.length ?? 0}/{maxImages}
				</span>
			</div>
			{error && <div className="text-sm text-rose-600">{error}</div>}
			<div
				{...getRootProps()}
				className={`border-2 border-dashed rounded-md p-4 flex flex-col items-center justify-center gap-2 ${remaining <= 0 ? "opacity-50 pointer-events-none" : ""}`}
			>
				<input {...getInputProps()} />
				<Upload className="h-5 w-5 text-muted-foreground" />
				<p className="text-sm text-muted-foreground text-center">
					{isDragActive
						? "Lepaskan fail untuk muat naik"
						: "Seret & lepas gambar di sini atau pilih dari peranti."}
					<br />
					Format: JPG/PNG/WEBP. Maks 5MB setiap satu.
				</p>
				<Button
					type="button"
					variant="secondary"
					size="sm"
					disabled={uploadMutation.isPending || remaining <= 0}
					onClick={() => open()}
				>
					Pilih Fail
				</Button>
			</div>

			{/* Thumbnails */}
			<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-3">
				{imagesQuery.isLoading && (
					<div className="col-span-full text-sm text-muted-foreground text-center py-4">
						Memuatkan...
					</div>
				)}
				{(imagesQuery.data?.images ?? []).map((img: CardImageItem) => (
					<div
						key={img.key}
						className="relative group border rounded-md overflow-hidden aspect-square"
					>
						<Image
							width={200}
							height={200}
							src={img.url}
							alt="Kad galeri item"
							className="w-full h-full object-cover"
						/>
						<div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-200" />
						<AlertDialog>
							<AlertDialogTrigger asChild>
								<Button
									variant="destructive"
									size="icon"
									className="absolute top-1 right-1 h-6 w-6 opacity-100 transition-opacity duration-200"
								>
									<Trash2 className="h-3 w-3" />
								</Button>
							</AlertDialogTrigger>
							<AlertDialogContent className="w-[90vw] max-w-md">
								<AlertDialogHeader>
									<AlertDialogTitle>Padam gambar?</AlertDialogTitle>
									<AlertDialogDescription>
										Tindakan ini tidak boleh dibatalkan. Gambar akan dipadam
										secara kekal.
									</AlertDialogDescription>
								</AlertDialogHeader>
								<AlertDialogFooter className="flex-col-reverse sm:flex-row gap-2">
									<AlertDialogCancel className="w-full sm:w-auto">
										Batal
									</AlertDialogCancel>
									<AlertDialogAction
										className="w-full sm:w-auto"
										onClick={() => void deleteMutation.mutateAsync(img.key)}
									>
										Padam
									</AlertDialogAction>
								</AlertDialogFooter>
							</AlertDialogContent>
						</AlertDialog>
					</div>
				))}
			</div>
		</div>
	);
}

export default ImagesUploadForm;
