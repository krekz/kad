"use client";

import { useFormContext } from "react-hook-form";
import { Combobox, type ComboboxOption } from "@/components/ui/combobox";
import {
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import { cardDesignStore } from "@/lib/store/cardDesignStore";
import type { CardCreationSchema } from "@/lib/zod/card-creation";

export function CardDesignCombobox() {
	const { designs, isLoading, isError } = cardDesignStore();
	const form = useFormContext<CardCreationSchema>();

	// Transform designs into combobox options
	const options: ComboboxOption[] = designs.map((design) => ({
		value: design.id,
		label: design.name?.trim() || `Design ${design.id.slice(0, 8)}`,
	}));

	// Handle loading and error states
	const getPlaceholder = () => {
		if (isLoading) return "Loading designs...";
		if (isError) return "Failed to load designs";
		if (options.length === 0) return "No designs uploaded yet";
		return "Select uploaded design";
	};

	const getEmptyText = () => {
		if (isLoading) return "Loading designs...";
		if (isError) return "Failed to load designs";
		return "No designs found";
	};

	return (
		<div className="w-full space-y-2">
			<FormLabel className="text-sm font-medium">Card Design</FormLabel>
			<FormField
				control={form.control}
				name="cardDesignId"
				render={({ field }) => (
					<FormItem>
						<FormControl>
							<Combobox
								options={options}
								value={field.value || ""}
								onValueChange={field.onChange}
								placeholder={getPlaceholder()}
								searchPlaceholder="Search designs..."
								emptyText={getEmptyText()}
								disabled={isLoading || isError}
							/>
						</FormControl>
						<FormMessage />
					</FormItem>
				)}
			/>
		</div>
	);
}
