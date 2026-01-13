"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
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
import { Checkbox } from "@/components/ui/checkbox";
import {
	Table,
	TableBody,
	TableCaption,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";

export interface RsvpEntry {
	id: string;
	nama: string;
	status: "hadir" | "tidak_hadir";
	bilangan: number;
	createdAt: string; // ISO string
}

interface Props {
	cardId: string;
	initialRsvps: RsvpEntry[];
	locked?: boolean;
}

export function RsvpTableClient({
	cardId,
	initialRsvps,
	locked = false,
}: Props) {
	const queryClient = useQueryClient();
	const [selected, setSelected] = useState<Set<string>>(new Set());

	// Fetch RSVPs with initial data from server
	const { data: rsvps = initialRsvps } = useQuery<RsvpEntry[]>({
		queryKey: ["rsvps", cardId],
		initialData: initialRsvps,
		queryFn: async () => {
			const res = await fetch(
				`/api/card/${cardId}/rsvp/guest?cardId=${cardId}`,
			);
			if (!res.ok) throw new Error("Gagal mengambil data RSVP");
			const json = await res.json();
			const list = (json?.data?.rsvps ?? []) as Array<{
				id: string;
				nama: string;
				status: string;
				bilangan: number;
				telefon: string | null;
				catatan: string | null;
				createdAt: string | Date;
			}>;
			return list.map((r) => ({
				id: r.id,
				nama: r.nama,
				status: (r.status === "hadir" ? "hadir" : "tidak_hadir") as
					| "hadir"
					| "tidak_hadir",
				bilangan: r.bilangan,
				telefon: r.telefon ?? null,
				catatan: r.catatan ?? null,
				createdAt: (typeof r.createdAt === "string"
					? r.createdAt
					: (r.createdAt as Date).toString()) as string,
			}));
		},
		staleTime: 30_000,
	});

	const allSelected = rsvps.length > 0 && selected.size === rsvps.length;

	const summary = useMemo(() => {
		const hadir = rsvps.filter((r) => r.status === "hadir").length;
		const tidak_hadir = rsvps.filter((r) => r.status === "tidak_hadir").length;
		const totalGuests = rsvps
			.filter((r) => r.status === "hadir")
			.reduce((sum, r) => sum + r.bilangan, 0);
		return { total: rsvps.length, hadir, tidak_hadir, totalGuests };
	}, [rsvps]);

	function toggleAll(checked: boolean) {
		setSelected(checked ? new Set(rsvps.map((r) => r.id)) : new Set());
	}

	function toggleOne(id: string, checked: boolean) {
		setSelected((prev) => {
			const next = new Set(prev);
			if (checked) next.add(id);
			else next.delete(id);
			return next;
		});
	}

	// Delete selected (mutation with optimistic update)
	const deleteSelectedMutation = useMutation({
		mutationFn: async (ids: string[]) => {
			const res = await fetch(`/api/card/${cardId}/rsvp/entries`, {
				method: "DELETE",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ ids }),
			});
			if (!res.ok) throw new Error(await res.text());
			return (await res.json()) as { success: boolean; deleted: number };
		},
		onMutate: async (ids) => {
			await queryClient.cancelQueries({ queryKey: ["rsvps", cardId] });
			const previous = queryClient.getQueryData<RsvpEntry[]>(["rsvps", cardId]);
			queryClient.setQueryData<RsvpEntry[]>(["rsvps", cardId], (old = []) =>
				old.filter((r) => !ids.includes(r.id)),
			);
			setSelected(new Set());
			return { previous };
		},
		onError: (err, _variables, ctx) => {
			if (ctx?.previous) {
				queryClient.setQueryData(["rsvps", cardId], ctx.previous);
			}
			console.error(err);
			toast.error("Gagal memadam rekod terpilih");
		},
		onSuccess: (data) => {
			toast.success(`Berjaya padam ${data.deleted} rekod`);
		},
		onSettled: () => {
			queryClient.invalidateQueries({ queryKey: ["rsvps", cardId] });
		},
	});

	const deleteAllMutation = useMutation({
		mutationFn: async () => {
			const res = await fetch(`/api/card/${cardId}/rsvp/entries`, {
				method: "DELETE",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ all: true }),
			});
			if (!res.ok) throw new Error(await res.text());
			return (await res.json()) as { success: boolean; deleted: number };
		},
		onMutate: async () => {
			await queryClient.cancelQueries({ queryKey: ["rsvps", cardId] });
			const previous = queryClient.getQueryData<RsvpEntry[]>(["rsvps", cardId]);
			queryClient.setQueryData<RsvpEntry[]>(["rsvps", cardId], []);
			setSelected(new Set());
			return { previous };
		},
		onError: (err, _vars, ctx) => {
			if (ctx?.previous)
				queryClient.setQueryData(["rsvps", cardId], ctx.previous);
			console.error(err);
			toast.error("Gagal memadam semua rekod");
		},
		onSuccess: (data) => {
			toast.success(`Berjaya padam ${data.deleted} rekod`);
		},
		onSettled: () => {
			queryClient.invalidateQueries({ queryKey: ["rsvps", cardId] });
		},
	});

	const deleteOneMutation = useMutation({
		mutationFn: async (id: string) => {
			const res = await fetch(`/api/card/${cardId}/rsvp/entries`, {
				method: "DELETE",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ ids: [id] }),
			});
			if (!res.ok) throw new Error(await res.text());
			return (await res.json()) as { success: boolean; deleted: number };
		},
		onMutate: async (id) => {
			await queryClient.cancelQueries({ queryKey: ["rsvps", cardId] });
			const previous = queryClient.getQueryData<RsvpEntry[]>(["rsvps", cardId]);
			queryClient.setQueryData<RsvpEntry[]>(["rsvps", cardId], (old = []) =>
				old.filter((r) => r.id !== id),
			);
			setSelected((prev) => {
				const next = new Set(prev);
				next.delete(id);
				return next;
			});
			return { previous };
		},
		onError: (err, _id, ctx) => {
			if (ctx?.previous)
				queryClient.setQueryData(["rsvps", cardId], ctx.previous);
			console.error(err);
			toast.error("Gagal memadam rekod");
		},
		onSuccess: () => {
			toast.success("Rekod dipadam");
		},
		onSettled: () => {
			queryClient.invalidateQueries({ queryKey: ["rsvps", cardId] });
		},
	});

	const isDeleting =
		deleteSelectedMutation.isPending ||
		deleteAllMutation.isPending ||
		deleteOneMutation.isPending;

	return (
		<div className="space-y-3">
			<div className="flex flex-wrap items-center justify-between gap-3">
				<div className="text-sm text-muted-foreground">
					<p>{summary.total} Rekod</p>
					<p className="text-green-600 font-medium">{summary.hadir} Hadir</p>
					<p className="text-red-600 font-medium">
						{summary.tidak_hadir} Tidak Hadir
					</p>
					<p>{summary.totalGuests} Tetamu</p>
				</div>
				<div className="flex items-center gap-2">
					<AlertDialog>
						<AlertDialogTrigger asChild>
							<Button
								variant="destructive"
								disabled={selected.size === 0 || locked || isDeleting}
							>
								Padam Terpilih ({selected.size})
							</Button>
						</AlertDialogTrigger>
						<AlertDialogContent>
							<AlertDialogHeader>
								<AlertDialogTitle>
									Pasti untuk memadam rekod terpilih?
								</AlertDialogTitle>
								<AlertDialogDescription>
									Tindakan ini tidak boleh diundur. {selected.size} rekod akan
									dipadam.
								</AlertDialogDescription>
							</AlertDialogHeader>
							<AlertDialogFooter>
								<AlertDialogCancel>Batal</AlertDialogCancel>
								<AlertDialogAction
									onClick={() =>
										deleteSelectedMutation.mutate(Array.from(selected))
									}
								>
									Padam
								</AlertDialogAction>
							</AlertDialogFooter>
						</AlertDialogContent>
					</AlertDialog>

					<AlertDialog>
						<AlertDialogTrigger asChild>
							<Button
								variant="outline"
								className="border-destructive text-destructive"
								disabled={rsvps.length === 0 || locked || isDeleting}
							>
								Padam Semua
							</Button>
						</AlertDialogTrigger>
						<AlertDialogContent>
							<AlertDialogHeader>
								<AlertDialogTitle>
									Pasti untuk memadam semua rekod?
								</AlertDialogTitle>
								<AlertDialogDescription>
									Semua RSVP untuk kad ini akan dipadam.
								</AlertDialogDescription>
							</AlertDialogHeader>
							<AlertDialogFooter>
								<AlertDialogCancel>Batal</AlertDialogCancel>
								<AlertDialogAction onClick={() => deleteAllMutation.mutate()}>
									Padam Semua
								</AlertDialogAction>
							</AlertDialogFooter>
						</AlertDialogContent>
					</AlertDialog>
				</div>
			</div>

			<div className="rounded-xl border bg-card">
				<Table>
					<TableCaption>
						{rsvps.length === 0
							? "Belum ada tetamu RSVP buat masa ini."
							: "Senarai RSVP tetamu"}
					</TableCaption>
					<TableHeader>
						<TableRow>
							<TableHead className="w-10">
								<Checkbox
									checked={allSelected}
									onCheckedChange={(v) => toggleAll(Boolean(v))}
									aria-label="Pilih semua"
								/>
							</TableHead>
							<TableHead>Nama</TableHead>
							<TableHead>Status</TableHead>
							<TableHead>Bilangan</TableHead>
							<TableHead>Dihantar</TableHead>
							<TableHead className="text-right">Tindakan</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{rsvps.length === 0 ? (
							<TableRow>
								<TableCell
									colSpan={6}
									className="text-center text-muted-foreground"
								>
									Tiada tetamu RSVP lagi. Kongsikan kad anda untuk mula menerima
									RSVP.
								</TableCell>
							</TableRow>
						) : (
							rsvps.map((r) => {
								const isChecked = selected.has(r.id);
								return (
									<TableRow key={r.id} data-checked={isChecked || undefined}>
										<TableCell className="w-10">
											<Checkbox
												checked={isChecked}
												onCheckedChange={(v) => toggleOne(r.id, Boolean(v))}
												aria-label={`Pilih ${r.nama}`}
											/>
										</TableCell>
										<TableCell className="font-medium">{r.nama}</TableCell>
										<TableCell>
											<span
												className={
													r.status === "hadir"
														? "text-green-600"
														: "text-red-600"
												}
											>
												{r.status === "hadir" ? "Hadir" : "Tidak Hadir"}
											</span>
										</TableCell>
										<TableCell>{r.bilangan}</TableCell>
										<TableCell className="text-muted-foreground">
											{new Date(r.createdAt).toLocaleString()}
										</TableCell>
										<TableCell className="text-right">
											<AlertDialog>
												<AlertDialogTrigger asChild>
													<Button
														size="icon"
														variant="ghost"
														className="text-destructive"
														disabled={locked || isDeleting}
														aria-label={`Padam ${r.nama}`}
													>
														<Trash2 className="h-4 w-4" />
													</Button>
												</AlertDialogTrigger>
												<AlertDialogContent>
													<AlertDialogHeader>
														<AlertDialogTitle>
															Pasti untuk memadam rekod ini?
														</AlertDialogTitle>
														<AlertDialogDescription>
															Tindakan ini tidak boleh diundur.
														</AlertDialogDescription>
													</AlertDialogHeader>
													<AlertDialogFooter>
														<AlertDialogCancel>Batal</AlertDialogCancel>
														<AlertDialogAction
															onClick={() => deleteOneMutation.mutate(r.id)}
														>
															Padam
														</AlertDialogAction>
													</AlertDialogFooter>
												</AlertDialogContent>
											</AlertDialog>
										</TableCell>
									</TableRow>
								);
							})
						)}
					</TableBody>
				</Table>
			</div>
		</div>
	);
}
