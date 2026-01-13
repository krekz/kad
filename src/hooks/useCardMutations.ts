import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { useEffect, useRef } from "react";
import {
	type FieldValues,
	type Resolver,
	type UseFormReturn,
	useForm,
} from "react-hook-form";
import { toast } from "sonner";
import {
	SubmitCard,
	type SubmitCardResult,
} from "@/app/api/_actions/actions.create-payment-link";
import {
	UpdateCard,
	type UpdateCardResult,
} from "@/app/api/_actions/actions.edit-card";
import { cardCreationConstants } from "@/lib/constants/global";
import { existingCardStore } from "@/lib/store/existingCardStore";
import {
	type CardCreationSchema,
	type CardUpdateSchema,
	cardCreationSchema,
	cardUpdateSchema,
} from "@/lib/zod/card-creation";

/**
 * Custom hooks for managing card creation and update mutations
 * Split into two to avoid union resolver/type issues with react-hook-form.
 */

// Shared toast options
const TOP_CENTER = { position: "top-center" } as const;

// Reusable validation toast hook
function useValidationToast<T extends FieldValues>(form: UseFormReturn<T>) {
	useEffect(() => {
		if (
			form.formState.submitCount > 0 &&
			Object.keys(form.formState.errors).length
		) {
			toast.error("You are missing something. Please check the form.", {
				...TOP_CENTER,
				richColors: true,
			});
		}
	}, [form.formState.submitCount, form.formState.errors]);
}

export function useCreateCardMutations() {
	const { designId } = useParams();
	const form = useForm<CardCreationSchema>({
		resolver: zodResolver(cardCreationSchema) as Resolver<CardCreationSchema>,
		defaultValues: {
			...cardCreationConstants,
			fontUtama: {
				font: "lovers_quarrel",
				warna: "#000000",
			},
			fontSekunder: {
				font: "playfair_display_sc",
				warna: "#000000",
			},
			cardDesignId: String(designId),
		},
	});

	// Validation toast
	useValidationToast(form);

	const createCardMutation = useMutation<
		SubmitCardResult,
		Error,
		Parameters<typeof SubmitCard>[0]
	>({
		mutationFn: async (payload) => {
			const result = await SubmitCard(
				payload as Parameters<typeof SubmitCard>[0],
			);
			if (!result.success) {
				throw new Error(result.error || "Failed to create card");
			}
			return result;
		},
		onSuccess: (result: SubmitCardResult) => {
			form.reset();
			window.location.href = result.paymentLink || "";
		},
		onError: (error: Error) => {
			console.error("Error creating card:", error);
			toast.error(error.message || "Failed to create card", TOP_CENTER);
		},
	});

	const isLoading = createCardMutation.isPending;

	return { form, createCardMutation, isLoading };
}

export function useEditCardMutations({
	existingCard,
}: {
	existingCard: CardUpdateSchema & { id: string };
}) {
	const { setLockStatus } = existingCardStore();

	const form = useForm<CardUpdateSchema>({
		resolver: zodResolver(cardUpdateSchema) as Resolver<CardUpdateSchema>,
		defaultValues: (() => {
			return {
				...existingCard,
				// ensure arrays exist
				hubungi: Array.isArray(existingCard.hubungi)
					? existingCard.hubungi
					: [{ nama: "", nombor: "" }],
				aturCara: Array.isArray(existingCard.aturCara)
					? existingCard.aturCara
					: [{ masa: "", acara: "" }],
			} as CardUpdateSchema;
		})(),
	});

	// Validation toast
	useValidationToast(form);

	// Toast id holder for loading state
	const loadingToastId = useRef<string | number | undefined>(undefined);

	const updateCardMutation = useMutation<
		UpdateCardResult,
		Error,
		{ cardId: string; formData: CardUpdateSchema }
	>({
		onMutate: () => {
			// show loading toast while updating
			loadingToastId.current = toast.loading("Updating card...", TOP_CENTER);
		},
		mutationFn: async ({ cardId, formData }) => {
			const result = await UpdateCard(cardId, formData);
			if (!result.success) {
				throw new Error(result.error || "Failed to update card");
			}
			return result;
		},
		onSuccess: async (result) => {
			toast.success("Card updated successfully", {
				id: loadingToastId.current,
				...TOP_CENTER,
			});

			// Update lock status from the returned result
			if (result.lockStatus) {
				setLockStatus(result.lockStatus);
			}
		},
		onError: (error: Error) => {
			console.error("Error updating card:", error);
			toast.error(error.message || "Failed to update card", {
				id: loadingToastId.current,
				...TOP_CENTER,
			});
		},
		onSettled: () => {
			loadingToastId.current = undefined;
		},
	});

	const isLoading = updateCardMutation.isPending;

	return { form, updateCardMutation, isLoading };
}
