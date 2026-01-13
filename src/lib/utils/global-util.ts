import { type ClassValue, clsx } from "clsx";
import type { UseFormReturn } from "react-hook-form";
import { twMerge } from "tailwind-merge";
import type { CardCreationSchema } from "../zod/card-creation";

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}
/**
 * Returns the day of the week in Malay for a given date
 * @param date - The date to get the day for
 * @returns The day of the week in Malay (e.g., "Ahad", "Isnin", etc.)
 */
export const dateToDay = (date: Date) => {
	const days = ["Ahad", "Isnin", "Selasa", "Rabu", "Khamis", "Jumaat", "Sabtu"];
	const utcDate = new Date(date);
	// Convert to GMT+8
	utcDate.setHours(utcDate.getHours() + 8);
	return days[utcDate.getDay()];
};

/**
 * Formats a date to Malaysian format
 * @param date - The date to format
 * @param mode - Whether to return as an array [day, month, year] or string "day month year"
 * @returns Formatted date in Malaysian format
 */
export const formatDateToMY = (
	date: Date,
	mode: "array" | "string",
): [string, string, string] | string => {
	const utcDate = new Date(date);
	// Convert to GMT+8
	utcDate.setHours(utcDate.getHours() + 8);
	const day = utcDate.getDate().toString();
	const month = utcDate
		.toLocaleString("ms-MY", { month: "long" }) // Keep Malaysian long month name
		.replace(/^\w/, (c) => c.toUpperCase()); // Keep it capital on first letter only
	const year = utcDate.getFullYear().toString();
	return mode === "array" ? [day, month, year] : `${day} ${month} ${year}`; // Return as an array
};

/**
 * Capitalizes the first letter of each word in a string
 * @param str - The string to capitalize
 * @returns The string with the first letter of each word capitalized
 * @example
 * capitalizeEveryWords("nama saya ali abu") // "Nama Saya Ali Abu"
 * capitalizeEveryWords("afiq") // "Afiq"
 */
export const capitalizeEveryWords = (str: string): string => {
	if (!str) return "";

	return str
		.split(" ")
		.map((word) => {
			if (!word) return "";
			return word.toUpperCase();
		})
		.join(" ");
};

// Utility function to format the combo name with proper spacing around '&'
export const formatComboPasangan = (name: string): string => {
	if (!name) return "";
	// Remove extra spaces, then ensure exactly one space before and after '&'
	return name
		.replace(/\s*&\s*/g, " & ")
		.split("&")
		.map((part) => part.trim().charAt(0).toUpperCase() + part.trim().slice(1))
		.join(" & ");
};

export const formatTime = (time: string): string => {
	if (!time) return "";
	// Convert 24-hour format to 12-hour format with AM/PM
	const [hours, minutes] = time.split(":").map((part) => Number(part));
	if (Number.isNaN(hours) || Number.isNaN(minutes)) return time;

	const period = hours >= 12 ? "PM" : "AM";
	const hour12 = hours % 12 || 12; // Convert 0 to 12 for 12 AM
	return `${hour12}:${minutes.toString().padStart(2, "0")} ${period}`;
};

export const capitalizeEverySpace = (str: string): string => {
	return str.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
};

// Temporarily update form values for preview
export const handleFontHover = (
	fontId: string,
	type: "utama" | "sekunder",
	form: UseFormReturn<CardCreationSchema>,
) => {
	if (type === "utama") {
		form.setValue("fontUtama.font", fontId, { shouldValidate: false });
	} else {
		form.setValue("fontSekunder.font", fontId, { shouldValidate: false });
	}
};

// Reset to original value when hover ends
export const handleFontHoverEnd = (
	originalValue: string,
	type: "utama" | "sekunder",
	form: UseFormReturn<CardCreationSchema>,
) => {
	if (type === "utama") {
		form.setValue("fontUtama.font", originalValue, { shouldValidate: false });
	} else {
		form.setValue("fontSekunder.font", originalValue, {
			shouldValidate: false,
		});
	}
};
