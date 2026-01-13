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
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { fontPrimaryLists, fontSecondaryLists } from "@/lib/constants/fonts";
import { handleFontHover, handleFontHoverEnd } from "@/lib/utils/global-util";
import type { CardCreationSchema } from "@/lib/zod/card-creation";

function OthersField() {
	const form = useFormContext<CardCreationSchema>();

	return (
		<div className="bg-base-100">
			<div className="space-y-6">
				{/* Ucapan Aluan */}
				<FormField
					control={form.control}
					name="ucapanAluan"
					render={({ field }) => (
						<FormItem>
							<FormLabel className="text-sm font-medium">
								Ucapan Aluan <span className="text-red-500">*</span>
							</FormLabel>
							<FormControl>
								<Textarea
									placeholder="Masukkan ucapan aluan pilihan anda..."
									className="min-h-[100px]"
									{...field}
								/>
							</FormControl>
							<FormMessage />
						</FormItem>
					)}
				/>
				{/* Doa */}
				<FormField
					control={form.control}
					name="doa"
					render={({ field }) => (
						<FormItem>
							<FormLabel className="text-sm font-medium">
								Doa <span className="text-red-500">*</span>
							</FormLabel>
							<FormControl>
								<Textarea
									placeholder="Masukkan doa pilihan anda..."
									className="min-h-[100px]"
									{...field}
								/>
							</FormControl>
							<FormMessage />
						</FormItem>
					)}
				/>

				{/* Font Utama */}
				<div className="space-y-4">
					<FormLabel className="text-sm font-medium block">Main Font</FormLabel>
					<div className="flex gap-2">
						<FormField
							control={form.control}
							name="fontUtama.font"
							render={({ field }) => (
								<FormItem>
									<Select
										onValueChange={field.onChange}
										defaultValue={field.value}
									>
										<FormControl>
											<SelectTrigger>
												<SelectValue placeholder="Pilih font" />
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
												>
													{font.font}
												</SelectItem>
											))}
										</SelectContent>
									</Select>
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name="fontUtama.warna"
							render={({ field }) => (
								<FormItem className="w-full md:w-1/4">
									<FormControl>
										<Input type="color" className="h-10 w-full" {...field} />
									</FormControl>
								</FormItem>
							)}
						/>
					</div>
					{form.formState.errors.fontUtama && (
						<FormMessage>
							{form.formState.errors.fontUtama.message as string}
						</FormMessage>
					)}
				</div>
				{/* Font Sekunder */}
				<div className="space-y-4">
					<FormLabel className="text-sm font-medium block">
						Secondary Font
					</FormLabel>
					<div className="flex gap-2">
						<FormField
							control={form.control}
							name="fontSekunder.font"
							render={({ field }) => (
								<FormItem>
									<Select
										onValueChange={field.onChange}
										defaultValue={field.value}
									>
										<FormControl>
											<SelectTrigger>
												<SelectValue placeholder="Pilih font" />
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
												>
													{font.font}
												</SelectItem>
											))}
										</SelectContent>
									</Select>
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name="fontSekunder.warna"
							render={({ field }) => (
								<FormItem className="w-full md:w-1/4">
									<FormControl>
										<Input type="color" className="h-10 w-full" {...field} />
									</FormControl>
								</FormItem>
							)}
						/>
					</div>
					{form.formState.errors.fontSekunder && (
						<FormMessage>
							{form.formState.errors.fontSekunder.message as string}
						</FormMessage>
					)}
				</div>
				<FormField
					control={form.control}
					name="warnaCountdown"
					render={({ field }) => (
						<FormItem className="w-full md:w-1/4">
							<FormControl>
								<Input type="color" className="h-10 w-full" {...field} />
							</FormControl>
						</FormItem>
					)}
				/>
			</div>
		</div>
	);
}

export default OthersField;
