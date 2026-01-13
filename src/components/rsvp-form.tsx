"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
	Form,
	FormControl,
	FormDescription,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

// RSVP validation schema
const rsvpSchema = z.object({
	nama: z
		.string()
		.min(2, "Nama mestilah sekurang-kurangnya 2 aksara")
		.max(100, "Nama tidak boleh melebihi 100 aksara")
		.trim(),
	bilangan: z
		.number()
		.min(1, "Bilangan tetamu mestilah sekurang-kurangnya 1")
		.max(10, "Bilangan tetamu tidak boleh melebihi 10"),
	status: z.enum(["hadir", "tidak_hadir"]),
	cardId: z.string().min(1, "Card ID diperlukan"),
});

type RsvpFormData = z.infer<typeof rsvpSchema>;

interface RsvpFormProps {
	cardId: string;
	onSuccess?: () => void;
}

// API function to submit RSVP
async function submitRsvp(data: RsvpFormData) {
	const response = await fetch(`/api/card/${data.cardId}/rsvp/guest`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify(data),
	});

	if (!response.ok) {
		const errorData = await response.json();
		throw new Error(errorData.error || "Failed to submit RSVP");
	}

	return response.json();
}

export function RsvpForm({ cardId, onSuccess }: RsvpFormProps) {
	const queryClient = useQueryClient();

	const form = useForm<RsvpFormData>({
		resolver: zodResolver(rsvpSchema),
		defaultValues: {
			nama: "",
			bilangan: 1,
			status: "hadir",
			cardId: cardId,
		},
	});

	const rsvpMutation = useMutation({
		mutationFn: submitRsvp,
		onSuccess: (data) => {
			toast.success(data.message);
			form.reset({
				nama: "",
				bilangan: 1,
				status: "hadir",
				cardId: cardId,
			});
			// Invalidate and refetch RSVP data
			queryClient.invalidateQueries({ queryKey: ["rsvps", cardId] });
			onSuccess?.();
		},
		onError: (error: Error) => {
			toast.error(error.message);
		},
	});

	const onSubmit = (data: RsvpFormData) => {
		rsvpMutation.mutate(data);
	};

	return (
		<div className="space-y-4">
			<div className="text-center mb-4">
				<p className="text-muted-foreground text-sm">
					Sila sahkan kehadiran anda
				</p>
			</div>

			<Form {...form}>
				<form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
					<FormField
						control={form.control}
						name="nama"
						render={({ field }) => (
							<FormItem>
								<FormLabel>
									Nama Penuh <span className="text-red-500">*</span>
								</FormLabel>
								<FormControl>
									<Input
										placeholder="Masukkan nama penuh anda"
										{...field}
										disabled={rsvpMutation.isPending}
									/>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>

					<FormField
						control={form.control}
						name="status"
						render={({ field }) => (
							<FormItem className="space-y-3">
								<FormLabel>
									Status Kehadiran <span className="text-red-500">*</span>
								</FormLabel>
								<FormControl>
									<RadioGroup
										onValueChange={field.onChange}
										defaultValue={field.value}
										className="flex flex-col space-y-1"
										disabled={rsvpMutation.isPending}
									>
										<FormItem className="flex items-center space-x-3 space-y-0">
											<FormControl>
												<RadioGroupItem value="hadir" />
											</FormControl>
											<FormLabel className="font-normal">
												Ya, saya akan hadir
											</FormLabel>
										</FormItem>
										<FormItem className="flex items-center space-x-3 space-y-0">
											<FormControl>
												<RadioGroupItem value="tidak_hadir" />
											</FormControl>
											<FormLabel className="font-normal">
												Maaf, saya tidak dapat hadir
											</FormLabel>
										</FormItem>
									</RadioGroup>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>

					{form.watch("status") === "hadir" && (
						<FormField
							control={form.control}
							name="bilangan"
							render={({ field }) => (
								<FormItem>
									<FormLabel>
										Bilangan Tetamu <span className="text-red-500">*</span>
									</FormLabel>
									<FormControl>
										<Input
											type="number"
											min={1}
											max={10}
											placeholder="1"
											{...field}
											onChange={(e) => field.onChange(Number(e.target.value))}
											disabled={rsvpMutation.isPending}
										/>
									</FormControl>
									<FormDescription>
										Termasuk diri anda (1-10 orang)
									</FormDescription>
									<FormMessage />
								</FormItem>
							)}
						/>
					)}

					<Button
						type="submit"
						className="w-full"
						disabled={rsvpMutation.isPending}
					>
						{rsvpMutation.isPending ? "Menghantar..." : "Hantar RSVP"}
					</Button>
				</form>
			</Form>
		</div>
	);
}
