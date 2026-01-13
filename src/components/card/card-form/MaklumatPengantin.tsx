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
import { capitalizeEverySpace } from "@/lib/utils/global-util";
import type { CardCreationSchema } from "@/lib/zod/card-creation";

function MaklumatPengantin() {
	const form = useFormContext<CardCreationSchema>();

	return (
		<div className="bg-base-100">
			<div className="grid grid-cols-1 md:grid-cols-2 gap-2">
				{/* Nama Combo Pasangan */}
				<div className="mb-6 col-span-1 md:col-span-2">
					<FormField
						control={form.control}
						name="namaComboPasangan"
						render={({ field }) => (
							<FormItem>
								<FormLabel className="text-sm font-medium">
									Couple Name
									<span className="text-red-500">*</span>
								</FormLabel>
								<FormControl>
									<Input
										placeholder="Afiq & Nabilah"
										{...field}
										onChange={(e) => {
											const raw = e.target.value;
											const prev = String(field.value ?? "");
											const hadTrailingSpace = /\s$/.test(raw);
											if (raw.includes("&")) {
												// Enforce single word on both sides of '&' but allow backspacing over spaces and '&'
												const [leftRaw, rightRawMaybe] = raw.split("&", 2);
												const left = (leftRaw ?? "").trim().replace(/\s+/g, "");
												const rightRaw = rightRawMaybe ?? "";
												const right = rightRaw.trim().replace(/\s+/g, "");
												let normalized: string;
												if (rightRaw.length === 0) {
													// User has deleted everything after '&'
													normalized = `${left} &`;
												} else if (/&\s$/.test(raw) && right.length === 0) {
													// User has a space after '&' but no word yet -> keep trailing space
													normalized = `${left} & `;
												} else if (right.length === 0) {
													// No trailing space after '&' and no right word
													normalized = `${left} &`;
												} else {
													normalized = `${left} & ${right}`;
												}
												field.onChange(capitalizeEverySpace(normalized));
												return;
											}
											// Before '&': keep only one word; auto-insert ' & ' when first space is typed
											const leftOnly = raw.trim().replace(/\s+/g, "");
											if (hadTrailingSpace && leftOnly) {
												// If the previous value had '&' but user removed it via backspace, do NOT auto-insert again
												if (prev.includes("&")) {
													field.onChange(capitalizeEverySpace(leftOnly));
													return;
												}
												field.onChange(capitalizeEverySpace(`${leftOnly} & `));
												return;
											}
											field.onChange(capitalizeEverySpace(leftOnly));
										}}
									/>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>
				</div>

				{/* Bahagian Lelaki */}
				<div className="mb-6 col-span-1">
					<h3 className="text-lg font-medium mb-3 text-primary">Lelaki</h3>
					<div className="grid grid-cols-1 gap-2 bg-base-200 rounded-lg">
						{/* Nama Pengantin Lelaki */}
						<FormField
							control={form.control}
							name="namaPengantinLelaki"
							render={({ field }) => (
								<FormItem>
									<FormLabel className="text-sm font-medium">
										Nama Pengantin <span className="text-red-500">*</span>
									</FormLabel>
									<FormControl>
										<Input
											placeholder="Nama penuh"
											{...field}
											onChange={(e) =>
												field.onChange(capitalizeEverySpace(e.target.value))
											}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						{/* Nama Ayah Lelaki */}
						<FormField
							control={form.control}
							name="namaAyahLelaki"
							render={({ field }) => (
								<FormItem>
									<FormLabel className="text-sm font-medium">
										Nama Ayah <span className="text-red-500">*</span>
									</FormLabel>
									<FormControl>
										<Input
											placeholder="Nama penuh ayah"
											{...field}
											onChange={(e) =>
												field.onChange(capitalizeEverySpace(e.target.value))
											}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>

						{/* Nama Ibu Lelaki */}
						<FormField
							control={form.control}
							name="namaIbuLelaki"
							render={({ field }) => (
								<FormItem>
									<FormLabel className="text-sm font-medium">
										Nama Ibu <span className="text-red-500">*</span>
									</FormLabel>
									<FormControl>
										<Input
											placeholder="Nama penuh ibu"
											{...field}
											onChange={(e) =>
												field.onChange(capitalizeEverySpace(e.target.value))
											}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>
				</div>

				{/* Bahagian Perempuan */}
				<div className="col-span-1">
					<h3 className="text-lg font-medium mb-3 text-primary">Perempuan</h3>
					<div className="grid grid-cols-1 gap-2 bg-base-200 rounded-lg">
						{/* Nama Pengantin Perempuan */}
						<FormField
							control={form.control}
							name="namaPengantinPerempuan"
							render={({ field }) => (
								<FormItem>
									<FormLabel className="text-sm font-medium">
										Nama Pengantin <span className="text-red-500">*</span>
									</FormLabel>
									<FormControl>
										<Input
											placeholder="Nama penuh"
											{...field}
											onChange={(e) =>
												field.onChange(capitalizeEverySpace(e.target.value))
											}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>

						<FormField
							control={form.control}
							name="namaAyahPerempuan"
							render={({ field }) => (
								<FormItem>
									<FormLabel className="text-sm font-medium">
										Nama Ayah <span className="text-red-500">*</span>
									</FormLabel>
									<FormControl>
										<Input
											placeholder="Nama penuh ayah"
											{...field}
											onChange={(e) =>
												field.onChange(capitalizeEverySpace(e.target.value))
											}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>

						{/* Nama Ibu Perempuan */}
						<FormField
							control={form.control}
							name="namaIbuPerempuan"
							render={({ field }) => (
								<FormItem>
									<FormLabel className="text-sm font-medium">
										Nama Ibu <span className="text-red-500">*</span>
									</FormLabel>
									<FormControl>
										<Input
											placeholder="Nama penuh ibu"
											{...field}
											onChange={(e) =>
												field.onChange(capitalizeEverySpace(e.target.value))
											}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>
				</div>
			</div>
		</div>
	);
}

export default MaklumatPengantin;
