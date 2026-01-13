import "server-only";
import { addDays, isSameDay, startOfDay as startOfDayFns } from "date-fns";

export interface DateChangeCheck {
	allowed: boolean;
	remaining: number;
	reason?:
		| "LOCKED_PAST"
		| "LIMIT_REACHED"
		| "WITHIN_FREEZE_WINDOW"
		| "INVALID_NEXT_DATE";
	message?: string;
}

function startOfDay(date: Date): Date {
	// Reliably get 12:00 AM for the given date in server local time
	return startOfDayFns(date);
}

export function isEventLocked(eventDate: Date, preview?: boolean): boolean {
	// Locked starting at 12:00 AM on the event date
	return new Date() >= startOfDay(preview ? addDays(eventDate, 1) : eventDate);
}

// Business rules:
// - Max 3 date changes
// - Cannot change date once event date has started (12:00 AM)
// - Freeze window of 3 days before current event date to prevent last-minute repurpose
// - Validate next date must be at least 3 days from now (align with create rules)
export function canChangeDate(
	currentEventDate: Date,
	nextEventDate: Date,
	dateChangeCount: number,
	options: { freezeWindowDays?: number; minDaysFromNow?: number } = {
		freezeWindowDays: 14,
		minDaysFromNow: 3,
	},
): DateChangeCheck {
	const { freezeWindowDays = 14, minDaysFromNow = 3 } = options;

	// Same calendar day -> not a date change; always allowed, no counter increment
	if (isSameDay(currentEventDate, nextEventDate)) {
		return { allowed: true, remaining: Math.max(0, 3 - dateChangeCount) };
	}

	if (isEventLocked(currentEventDate)) {
		return {
			allowed: false,
			remaining: Math.max(0, 3 - dateChangeCount),
			reason: "LOCKED_PAST",
			message:
				"Tarikh acara telah bermula. Kad dikunci dan tidak boleh diubah.",
		};
	}

	// Freeze window before the CURRENT event date to prevent last-minute repurpose
	const freezeStart = startOfDayFns(
		addDays(currentEventDate, -freezeWindowDays),
	);
	if (new Date() >= freezeStart) {
		return {
			allowed: false,
			remaining: Math.max(0, 3 - dateChangeCount),
			reason: "WITHIN_FREEZE_WINDOW",
			message: `Pertukaran tarikh tidak dibenarkan dalam ${freezeWindowDays} hari sebelum acara.`,
		};
	}

	if (dateChangeCount >= 3) {
		return {
			allowed: false,
			remaining: 0,
			reason: "LIMIT_REACHED",
			message: "Had pertukaran tarikh (3 kali) telah dicapai.",
		};
	}

	// Validate next date is sufficiently in the future
	const minNextAllowed = startOfDayFns(addDays(new Date(), minDaysFromNow));
	if (startOfDayFns(nextEventDate) < minNextAllowed) {
		return {
			allowed: false,
			remaining: Math.max(0, 3 - dateChangeCount),
			reason: "INVALID_NEXT_DATE",
			message: `Tarikh baharu mestilah sekurang-kurangnya ${minDaysFromNow} hari dari sekarang.`,
		};
	}

	return { allowed: true, remaining: Math.max(0, 3 - (dateChangeCount + 1)) };
}
