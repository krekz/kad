"use client";

import { Plus, Trash2 } from "lucide-react";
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
import type { Program } from "@/lib/zod/card-creation";

type AturCaraValues = {
	aturCara: Program[];
};

function AturCara() {
	const form = useFormContext<AturCaraValues>();
	const { fields, append, remove } = useFieldArray({
		control: form.control,
		name: "aturCara",
	});

	return (
		<div className="bg-base-100">
			<div className="space-y-3">
				{fields.map((field, index) => (
					<div
						key={field.id}
						className="grid grid-cols-[1fr_1fr_auto] gap-2 rounded-lg bg-base-200/50 items-end"
					>
						{/* Masa */}
						<FormField
							control={form.control}
							name={`aturCara.${index}.masa`}
							render={({ field }) => (
								<FormItem className="w-full">
									<FormLabel className="text-sm font-medium">
										Masa <span className="text-red-500">*</span>
									</FormLabel>
									<FormControl>
										<Input type="time" {...field} className="w-full" />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>

						{/* Acara */}
						<FormField
							control={form.control}
							name={`aturCara.${index}.acara`}
							render={({ field }) => (
								<FormItem className="w-full">
									<FormLabel className="text-sm font-medium">
										Acara <span className="text-red-500">*</span>
									</FormLabel>
									<FormControl>
										<div className="flex items-center gap-2">
											<Input
												type="text"
												placeholder="cth: Ketibaan Tetamu"
												{...field}
												onChange={(e) =>
													field.onChange(capitalizeEverySpace(e.target.value))
												}
												className="flex-1"
											/>
											{fields.length < 7 && index === fields.length - 1 && (
												<Button
													type="button"
													variant="default"
													size="icon"
													className="h-9 w-9 shrink-0"
													onClick={() => append({ masa: "", acara: "" })}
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
				))}
			</div>
		</div>
	);
}

export default AturCara;
