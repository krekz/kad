"use client";

import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

interface ExportButtonProps {
	cardId: string;
	coupleName?: string;
}

export function ExportButton({ cardId, coupleName }: ExportButtonProps) {
	const exportMutation = useMutation({
		mutationFn: async () => {
			const response = await fetch(`/api/card/${cardId}/rsvp/export`);

			if (!response.ok) {
				const errorText = await response.text();
				throw new Error(errorText || "Failed to export CSV");
			}

			return response.blob();
		},
		onSuccess: (blob) => {
			// Create download link
			const url = window.URL.createObjectURL(blob);
			const a = document.createElement("a");
			a.href = url;
			a.download = `rsvp-${coupleName || "export"}.csv`;
			document.body.appendChild(a);
			a.click();
			window.URL.revokeObjectURL(url);
			document.body.removeChild(a);

			toast.success("CSV exported successfully!", {
				position: "top-center",
			});
		},
		onError: (error: Error) => {
			toast.error(error.message || "Failed to export CSV", {
				position: "top-center",
			});
		},
	});

	return (
		<Button
			variant="default"
			onClick={() => exportMutation.mutate()}
			disabled={exportMutation.isPending}
		>
			{exportMutation.isPending ? "Exporting..." : "Export CSV"}
		</Button>
	);
}
