"use client";

import { useEffect } from "react";
import { existingCardStore } from "@/lib/store/existingCardStore";
import type { CardCreationSchema } from "@/lib/zod/card-creation";

interface ExistingCardProviderProps {
	children: React.ReactNode;
	existingCard: CardCreationSchema & { id: string };
	lockStatus: {
		locked: boolean;
		remainingDateChanges: number;
		freezeWindow?: boolean;
		allowedToChangeDateToday?: boolean;
	};
}

export function ExistingCardProvider({
	children,
	existingCard,
	lockStatus,
}: ExistingCardProviderProps) {
	const { setExistingCard, setLockStatus, reset } = existingCardStore();

	useEffect(() => {
		// Initialize store with server data
		setExistingCard(existingCard);
		setLockStatus(lockStatus);

		// Cleanup on unmount
		return () => {
			reset();
		};
	}, [existingCard, lockStatus, setExistingCard, setLockStatus, reset]);

	return <>{children}</>;
}
