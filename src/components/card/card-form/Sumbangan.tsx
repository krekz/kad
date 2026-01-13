"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useCallback, useMemo } from "react";
import { useDropzone } from "react-dropzone";
import { useFormContext } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import type { CardCreationSchema } from "@/lib/zod/card-creation";

const ACCEPT = { "image/*": [".png", ".jpg", ".jpeg"] } as const;
const MAX_SIZE = 1 * 1024 * 1024; // 1MB

function Sumbangan() {
	const form = useFormContext<CardCreationSchema>();
	const params = useParams();
	const cardId = useMemo(() => (params?.cardId as string) || "", [params]);
	const qc = useQueryClient();

	// Fetch current QR
	const { data: qrData, isPending: isQrLoading } = useQuery<{
		qr: { key: string; url: string } | null;
	}>({
		queryKey: ["card", cardId, "qr"],
		enabled: Boolean(cardId),
		queryFn: async () => {
			const res = await fetch(`/api/card/${cardId}/qr`, { cache: "no-store" });
			if (!res.ok) throw new Error("Gagal mendapatkan QR");
			return (await res.json()) as { qr: { key: string; url: string } | null };
		},
		staleTime: 30_000,
	});

	// Upload QR
	const uploadMutation = useMutation({
		mutationFn: async (file: File) => {
			const fd = new FormData();
			fd.append("file", file);
			const res = await fetch(`/api/card/${cardId}/qr`, {
				method: "POST",
				body: fd,
			});
			if (!res.ok) {
				const msg = (await res.json().catch(() => ({}))) as { error?: string };
				throw new Error(msg.error || "Gagal memuat naik QR");
			}
			return (await res.json()) as { qr: { key: string; url: string } };
		},
		onSuccess: () => {
			toast.success("QR berjaya dimuat naik", { position: "top-center" });
			qc.invalidateQueries({ queryKey: ["card", cardId, "qr"] });
		},
		onError: (e: unknown) => {
			const err = e instanceof Error ? e.message : "Ralat memuat naik";
			toast.error(err, { position: "top-center" });
		},
	});

	// Delete QR
	const deleteMutation = useMutation({
		mutationFn: async () => {
			const res = await fetch(`/api/card/${cardId}/qr`, { method: "DELETE" });
			if (!res.ok) throw new Error("Gagal memadam QR");
			return true;
		},
		onSuccess: () => {
			toast.success("QR dipadam", { position: "top-center" });
			qc.invalidateQueries({ queryKey: ["card", cardId, "qr"] });
		},
		onError: (e: unknown) => {
			const err = e instanceof Error ? e.message : "Ralat memadam";
			toast.error(err, { position: "top-center" });
		},
	});

	const onDrop = useCallback(
		(acceptedFiles: File[]) => {
			if (!acceptedFiles?.length) return;
			uploadMutation.mutate(acceptedFiles[0]);
		},
		[uploadMutation],
	);

	const { getRootProps, getInputProps, isDragActive, fileRejections } =
		useDropzone({
			onDrop,
			accept: ACCEPT,
			multiple: false,
			maxSize: MAX_SIZE,
			disabled: uploadMutation.isPending || deleteMutation.isPending,
		});

	// Show rejection messages
	const firstReject = fileRejections[0];
	if (firstReject?.errors?.length) {
		const msg = firstReject.errors[0]?.message || "Fail tidak disokong";
		toast.error(msg, { position: "top-center" });
	}

	const hasQr = Boolean(qrData?.qr);
	const qrUrl = qrData?.qr?.url || "";

	return (
		<div className="bg-base-100">
			<div className="space-y-5">
				{/* QR Code Upload (React Query + Dropzone) */}
				<div className="space-y-2">
					<FormLabel className="text-sm font-medium">
						QR Code DuitNow / Bank (Max 1MB)
					</FormLabel>
					<div
						{...getRootProps()}
						className={`border border-dashed rounded-md p-4 text-sm cursor-pointer transition ${
							isDragActive ? "bg-muted/50" : "bg-background"
						} ${uploadMutation.isPending ? "opacity-60 pointer-events-none" : ""}`}
					>
						<input {...getInputProps()} />
						<p className="text-muted-foreground">
							{isDragActive
								? "Lepaskan untuk memuat naik"
								: "Seret & lepas atau klik untuk pilih fail (PNG/JPG, max 1MB)"}
						</p>
					</div>

					{/* Preview + Actions */}
					<div className="flex items-center gap-3">
						{isQrLoading ? (
							<div className="flex items-center gap-2">
								<div className="animate-spin h-4 w-4 border-2 border-muted-foreground border-t-transparent rounded-full"></div>
								<span className="text-xs text-muted-foreground">
									Memuatkan...
								</span>
							</div>
						) : hasQr ? (
							<div className="flex items-center gap-3">
								<Image
									width={112}
									height={112}
									src={qrUrl}
									alt="QR"
									className="h-28 w-28 object-contain rounded border"
								/>
								<Button
									type="button"
									variant="outline"
									size="sm"
									onClick={() => deleteMutation.mutate()}
									disabled={
										deleteMutation.isPending || uploadMutation.isPending
									}
								>
									{deleteMutation.isPending ? "Memadam..." : "Padam QR"}
								</Button>
							</div>
						) : (
							<div className="text-xs text-muted-foreground">
								Tiada QR dimuat naik
							</div>
						)}
					</div>
				</div>

				{/* Maklumat Bank */}
				<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
					{/* Nama Bank */}
					<FormField
						control={form.control}
						name="namaBank"
						render={({ field }) => (
							<FormItem>
								<FormLabel className="text-sm font-medium">
									Nama Bank <span className="text-red-500">*</span>
								</FormLabel>
								<FormControl>
									<Input type="text" placeholder="cth: Maybank" {...field} />
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>

					{/* Nombor Akaun Bank */}
					<FormField
						control={form.control}
						name="noAkaunBank"
						render={({ field }) => (
							<FormItem>
								<FormLabel className="text-sm font-medium">
									No. Akaun Bank <span className="text-red-500">*</span>
								</FormLabel>
								<FormControl>
									<Input type="text" placeholder="cth: 1234567890" {...field} />
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>
					<FormField
						control={form.control}
						name="namaPenerimaAkaun"
						render={({ field }) => (
							<FormItem>
								<FormLabel className="text-sm font-medium">
									Nama Penerima Akaun <span className="text-red-500">*</span>
								</FormLabel>
								<FormControl>
									<Input
										type="text"
										placeholder="Nama penuh seperti di bank"
										{...field}
									/>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>
				</div>
			</div>
		</div>
	);
}

export default Sumbangan;
