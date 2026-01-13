"use client";

import { useFormContext } from "react-hook-form";
import {
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import type { CardCreationSchema } from "@/lib/zod/card-creation";

function MaklumatMajlis() {
	const form = useFormContext<CardCreationSchema>();

	return (
		<div className="bg-base-100">
			<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
				{/* Tarikh Majlis */}
				<FormField
					control={form.control}
					name="tarikh"
					render={({ field }) => {
						// Handle date conversion for the input
						const minDate = new Date(Date.now() + 0.5 * 24 * 60 * 60 * 1000)
							.toISOString()
							.split("T")[0];

						// Convert Date object to string format for the input
						const dateValue =
							field.value instanceof Date
								? field.value.toISOString().split("T")[0]
								: field.value;

						return (
							<FormItem>
								<FormLabel className="text-sm font-medium">
									Tarikh <span className="text-red-500">*</span>
								</FormLabel>
								<FormControl>
									<Input
										type="date"
										min={minDate}
										{...field}
										value={dateValue}
										onChange={(e) => {
											// Convert string back to Date object when changed
											if (e.target.value) {
												field.onChange(new Date(e.target.value));
											} else {
												field.onChange(undefined);
											}
										}}
									/>
								</FormControl>
								<FormMessage />
							</FormItem>
						);
					}}
				/>

				{/* Masa */}
				<FormField
					control={form.control}
					name="masa"
					render={({ field }) => (
						<FormItem>
							<FormLabel className="text-sm font-medium">
								Masa <span className="text-red-500">*</span>
							</FormLabel>
							<FormControl>
								<Input type="time" {...field} />
							</FormControl>
							<FormMessage />
						</FormItem>
					)}
				/>

				{/* Lokasi */}
				<FormField
					control={form.control}
					name="lokasi"
					render={({ field }) => (
						<FormItem>
							<FormLabel className="text-sm font-medium">
								Lokasi <span className="text-red-500">*</span>
							</FormLabel>
							<FormControl>
								<Input type="text" {...field} />
							</FormControl>
							<FormMessage />
						</FormItem>
					)}
				/>

				{/* Link Google Maps */}
				<FormField
					control={form.control}
					name="linkGmap"
					render={({ field }) => (
						<FormItem>
							<FormLabel className="text-sm font-medium">
								Link Google Maps
							</FormLabel>
							<FormControl>
								<Input
									type="url"
									placeholder="https://google.com/maps"
									{...field}
									value={field.value ?? ""}
									onChange={(e) => field.onChange(e.target.value)}
								/>
							</FormControl>
							<FormMessage />
						</FormItem>
					)}
				/>

				{/* Alamat Lokasi */}
				<FormField
					control={form.control}
					name="alamatLokasi"
					render={({ field }) => (
						<FormItem>
							<FormLabel className="text-sm font-medium">
								Alamat Lokasi <span className="text-red-500">*</span>
							</FormLabel>
							<FormControl>
								<textarea
									className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
									rows={3}
									{...field}
								/>
							</FormControl>
							<FormMessage />
						</FormItem>
					)}
				/>
			</div>
		</div>
	);
}

export default MaklumatMajlis;
