"use client";

import { useState, useTransition } from "react";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";

interface Props {
	cardId: string;
	initialEnabled: boolean;
	initialLocked?: boolean;
}

export function RsvpToggle({ cardId, initialEnabled, initialLocked }: Props) {
	const [enabled, setEnabled] = useState<boolean>(initialEnabled);
	const [isPending, startTransition] = useTransition();
	const locked = Boolean(initialLocked);

	const onToggle = (next: boolean) => {
		if (locked) return;
		// optimistic update
		setEnabled(next);
		startTransition(async () => {
			try {
				const res = await fetch(`/api/card/${cardId}/rsvp`, {
					method: "PATCH",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify({ enabled: next }),
				});
				if (!res.ok) {
					// revert on failure
					setEnabled((prev) => !prev);
				}
			} catch {
				setEnabled((prev) => !prev);
			}
		});
	};

	return (
		<div className="flex items-center gap-3">
			<Badge variant={enabled ? "default" : "secondary"}>
				{locked ? "RSVP Dikunci" : enabled ? "RSVP Aktif" : "RSVP Tidak Aktif"}
			</Badge>
			<Switch
				checked={enabled}
				onCheckedChange={onToggle}
				disabled={isPending || locked}
			/>
		</div>
	);
}
