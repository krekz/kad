"use client";
import { Plus, Trash2 } from "lucide-react";
import { useEffect } from "react";
import { useFieldArray, useFormContext } from "react-hook-form";
import { Button } from "@/components/ui/button";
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

function Hubungi() {
	const form = useFormContext<CardCreationSchema>();
	const { fields, append, remove } = useFieldArray({
		control: form.control,
		name: "hubungi",
	});

	// Ensure at least one contact field is present on initial load
	useEffect(() => {
		if (fields.length === 0) {
			append({ nama: "", nombor: "" });
		}
	}, [fields.length, append]);

	return (
		<div className="bg-base-100">
			<div className="space-y-4">
				{fields.map((field, index) => {
					return (
						<div
							key={field.id}
							className="grid grid-cols-[1fr_1fr_auto] gap-2 rounded-lg bg-base-200/50 items-end"
						>
							{/* Nama */}
							<FormField
								control={form.control}
								name={`hubungi.${index}.nama`}
								render={({ field }) => (
									<FormItem>
										<FormLabel className="text-sm font-medium">
											Nama <span className="text-red-500">*</span>
										</FormLabel>
										<FormControl>
											<Input
												id={`hubungi-${index}-nama`}
												placeholder="Contoh: John Doe"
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

							{/* Nombor Telefon */}
							<FormField
								control={form.control}
								name={`hubungi.${index}.nombor`}
								render={({ field }) => (
									<FormItem>
										<FormLabel className="text-sm font-medium">
											Nombor Telefon <span className="text-red-500">*</span>
										</FormLabel>
										<FormControl>
											<div className="flex items-center gap-2">
												<Input
													id={`hubungi-${index}-nombor`}
													placeholder="Contoh: 0123456789"
													{...field}
													className="flex-1"
												/>
												{fields.length < 2 && index === fields.length - 1 && (
													<Button
														type="button"
														variant="default"
														size="icon"
														className="h-9 w-9 shrink-0"
														onClick={() => append({ nama: "", nombor: "" })}
													>
														<Plus size={16} />
													</Button>
												)}
											</div>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>

							{/* Remove Button */}
							<div className="flex items-center justify-center pt-6">
								{fields.length > 1 && (
									<Button
										type="button"
										variant="outline"
										size="icon"
										className="h-9 w-9 border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
										onClick={() => remove(index)}
									>
										<Trash2 size={16} />
									</Button>
								)}
							</div>
						</div>
					);
				})}
			</div>
			{form.formState.errors.hubungi &&
				typeof form.formState.errors.hubungi === "object" &&
				"message" in form.formState.errors.hubungi && (
					<div className="label pt-1">
						<span className="label-text-alt text-error text-xs animate-shake">
							{form.formState.errors.hubungi.message?.toString()}
						</span>
					</div>
				)}
		</div>
	);
}

export default Hubungi;
