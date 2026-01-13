import { FileWarning } from "lucide-react";
import { useFormContext } from "react-hook-form";
import {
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
import { fontPrimaryLists, fontSecondaryLists } from "@/lib/constants/fonts";
import {
	capitalizeEverySpace,
	handleFontHover,
	handleFontHoverEnd,
} from "@/lib/utils/global-util";
import type { CardCreationSchema } from "@/lib/zod/card-creation";
import { CardDesignCombobox } from "./CardDesignCombobox";

function CardCreation() {
	const form = useFormContext<CardCreationSchema>();
	return (
		<div className="space-y-6">
			<div className="py-1">
				<h2 className="text-xl md:text-2xl font-semibold border-b pb-3 mb-4">
					Details
				</h2>
				<div className="mb-4">
					<FormField
						control={form.control}
						name="pakej"
						render={({ field }) => (
							<FormItem>
								<FormLabel className="text-lg font-semibold">
									Choose package
								</FormLabel>
								<Select onValueChange={field.onChange} defaultValue="basic">
									<FormControl>
										<SelectTrigger className="w-full bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 hover:border-blue-300 transition-all duration-200">
											<SelectValue placeholder="Pilih pakej kad jemputan" />
										</SelectTrigger>
									</FormControl>
									<SelectContent className="bg-white border-2 border-blue-100 shadow-xl">
										<SelectItem
											value="basic"
											className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-blue-100"
										>
											<div className="flex flex-col">
												<span className="font-medium text-blue-700">Basic</span>
											</div>
										</SelectItem>
										<SelectItem
											value="premium"
											className="hover:bg-gradient-to-r hover:from-amber-50 hover:to-amber-100"
										>
											<div className="flex flex-col">
												<span className="font-medium text-amber-700">
													Premium
												</span>
											</div>
										</SelectItem>
									</SelectContent>
								</Select>
								<FormMessage />
							</FormItem>
						)}
					/>
				</div>
				{/* Card Design */}
				<CardDesignCombobox />
				{/* Guest Information */}
				<div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
					<FormField
						control={form.control}
						name="namaComboPasangan"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Couple Name</FormLabel>
								<FormControl>
									<Input
										placeholder="Ahmad & Sarah"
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

					<FormField
						control={form.control}
						name="tarikh"
						render={({ field }) => {
							// Get today's date in YYYY-MM-DD format for min attribute
							const today = new Date();
							const minDate = today.toISOString().split("T")[0];

							// Convert field value to string format safely
							const dateValue =
								field.value instanceof Date &&
								!Number.isNaN(field.value.getTime())
									? field.value.toISOString().split("T")[0]
									: "";

							return (
								<FormItem>
									<FormLabel>Tarikh Majlis</FormLabel>
									<FormControl>
										<Input
											type="date"
											min={minDate}
											value={dateValue}
											onChange={(e) => {
												const inputValue = e.target.value;
												if (inputValue) {
													const newDate = new Date(inputValue);
													// Only update if valid date
													if (!Number.isNaN(newDate.getTime())) {
														field.onChange(newDate);
													}
												}
											}}
											onBlur={field.onBlur}
											name={field.name}
											ref={field.ref}
											disabled={field.disabled}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							);
						}}
					/>

					<FormField
						control={form.control}
						name="lokasi"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Lokasi</FormLabel>
								<FormControl>
									<Input
										placeholder="Dewan PWTC"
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
						name="masa"
						render={({ field }) => (
							<FormItem>
								<FormLabel>
									Masa <span className="text-red-500">*</span>
								</FormLabel>
								<FormControl>
									<Input type="time" {...field} />
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>
				</div>

				<div className="space-y-6 md:space-y-0 md:grid md:grid-cols-2 md:gap-3">
					{/* Primary Font */}
					<FormField
						control={form.control}
						name="fontUtama.font"
						render={({ field }) => (
							<FormItem className="mt-3">
								<FormLabel>Primary Font</FormLabel>
								<Select
									onValueChange={field.onChange}
									defaultValue={field.value}
								>
									<FormControl>
										<SelectTrigger className="w-full">
											<SelectValue placeholder="Pilih jenis font" />
										</SelectTrigger>
									</FormControl>
									<SelectContent>
										{fontPrimaryLists.map((font) => (
											<SelectItem
												key={font.id}
												value={font.id}
												onMouseEnter={() =>
													handleFontHover(font.id, "utama", form)
												}
												onMouseLeave={() =>
													handleFontHoverEnd(field.value, "utama", form)
												}
												className="cursor-pointer transition-colors hover:bg-accent"
											>
												{font.font}
											</SelectItem>
										))}
									</SelectContent>
								</Select>
								<FormMessage />
							</FormItem>
						)}
					/>

					<FormField
						control={form.control}
						name="fontUtama.warna"
						render={({ field }) => (
							<FormItem className="mt-3">
								<FormLabel>Warna Font</FormLabel>
								<FormControl>
									<div className="flex items-center gap-3">
										<Input
											type="color"
											className="w-16 cursor-pointer border-2"
											{...field}
										/>
										<Input
											type="text"
											value={field.value}
											onChange={field.onChange}
											className="flex-1 font-mono text-sm"
											placeholder="#000000"
										/>
									</div>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>

					<FormField
						control={form.control}
						name="fontSekunder.font"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Secondary Font</FormLabel>
								<Select
									onValueChange={field.onChange}
									defaultValue={field.value}
								>
									<FormControl>
										<SelectTrigger className="w-full">
											<SelectValue placeholder="Pilih jenis font" />
										</SelectTrigger>
									</FormControl>
									<SelectContent>
										{fontSecondaryLists.map((font) => (
											<SelectItem
												key={font.id}
												value={font.id}
												onMouseEnter={() =>
													handleFontHover(font.id, "sekunder", form)
												}
												onMouseLeave={() =>
													handleFontHoverEnd(field.value, "sekunder", form)
												}
												className="cursor-pointer transition-colors hover:bg-accent"
											>
												{font.font}
											</SelectItem>
										))}
									</SelectContent>
								</Select>
								<FormMessage />
							</FormItem>
						)}
					/>

					<FormField
						control={form.control}
						name="fontSekunder.warna"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Warna Font</FormLabel>
								<FormControl>
									<div className="flex items-center gap-3">
										<Input
											type="color"
											className="w-16 cursor-pointer border-2"
											{...field}
										/>
										<Input
											type="text"
											value={field.value}
											onChange={field.onChange}
											className="flex-1 font-mono text-sm"
											placeholder="#000000"
										/>
									</div>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>
				</div>
				{/* Information Notice */}
				<div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-3">
					<div className="flex items-start gap-3">
						<FileWarning className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
						<div className="space-y-1">
							<p className="text-sm font-medium text-blue-800">Nota</p>
							<p className="text-sm text-blue-700">
								Maklumat penuh majlis boleh diisi selepas pembayaran dibuat
							</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

export default CardCreation;
