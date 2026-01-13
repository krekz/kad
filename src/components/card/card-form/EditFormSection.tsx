"use client";

import { Crown, ExternalLink, Eye, Loader2, RefreshCcw } from "lucide-react";
import Link from "next/link";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { CreateUpgradePaymentLink } from "@/app/api/_actions/actions.upgrade-plan-payment-link";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { useEditCardMutations } from "@/hooks/useCardMutations";
import { existingCardStore } from "@/lib/store/existingCardStore";
import type { CardUpdateSchema } from "@/lib/zod/card-creation";
import EditCard from "./EditCard";
import { DesktopPreview, FormShell, MobilePreviewDrawer } from "./FormLayout";

function EditFormSection() {
	const [showFrontCard, setShowFrontCard] = useState(true);
	const [isDrawerOpen, setIsDrawerOpen] = useState(false);
	const [isPending, startTransition] = useTransition();
	const { existingCard, lockStatus } = existingCardStore();

	const { form, updateCardMutation, isLoading } = useEditCardMutations({
		existingCard: existingCard!,
	});

	const onSubmit = (data: CardUpdateSchema) => {
		if (existingCard) {
			updateCardMutation.mutate({ cardId: existingCard.id, formData: data });
		}
	};

	const handleUpgradeClick = () => {
		if (!existingCard?.id) {
			toast.error("Card not found");
			return;
		}

		startTransition(async () => {
			const result = await CreateUpgradePaymentLink(existingCard.id);

			if (result.success && result.paymentLink) {
				window.location.href = result.paymentLink;
			} else {
				toast.error(result.error || "Failed to create payment link");
			}
		});
	};

	const isBasicPlan = existingCard?.pakej === "basic";

	return (
		<Form {...form}>
			<FormShell
				left={
					<div className="bg-card w-full md:w-3/5">
						<form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
							<EditCard />
							<Button
								type="submit"
								size="lg"
								className="w-full"
								disabled={isLoading || lockStatus?.locked}
							>
								{isLoading ? "Processing..." : "Simpan"}
							</Button>
						</form>
					</div>
				}
				right={
					<DesktopPreview
						showFrontCard={showFrontCard}
						overlay={
							<div className="flex items-center gap-2">
								<Button
									size="icon"
									variant="secondary"
									className="rounded-full shadow-sm hover:shadow ring-1 ring-border/50"
									onClick={() => setShowFrontCard((v) => !v)}
									aria-label="Flip card preview"
								>
									<RefreshCcw className="w-4 h-4" />
								</Button>
								<Button
									size="icon"
									variant="default"
									className="rounded-full shadow-sm hover:shadow ring-1 ring-border/50"
								>
									<Link
										href={`/preview/${existingCard?.id}`}
										target="_blank"
										rel="noopener noreferrer"
									>
										<Eye className="w-4 h-4" />
									</Link>
								</Button>
							</div>
						}
					>
						{isBasicPlan && (
							<Button
								onClick={handleUpgradeClick}
								className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium"
								size="sm"
								type="button"
								disabled={isPending}
							>
								{isPending ? (
									<>
										<Loader2 className="w-4 h-4 mr-2 animate-spin" />
										Processing...
									</>
								) : (
									<>
										<Crown className="w-4 h-4 mr-2 text-yellow-300" />
										Naik Taraf ke Premium (RM25)
										<ExternalLink className="w-3 h-3 ml-2" />
									</>
								)}
							</Button>
						)}
					</DesktopPreview>
				}
			/>

			<MobilePreviewDrawer
				isOpen={isDrawerOpen}
				onOpenChange={setIsDrawerOpen}
				triggerIcon={<Eye className="w-6 h-6" />}
				showFrontCard={showFrontCard}
				overlay={
					<div className="flex items-center gap-2">
						<Button
							size="icon"
							variant="secondary"
							className="rounded-full shadow-sm hover:shadow ring-1 ring-border/50"
							onClick={() => setShowFrontCard((v) => !v)}
							aria-label="Flip card preview"
						>
							<RefreshCcw className="w-4 h-4" />
						</Button>
						<Button
							size="icon"
							variant="default"
							className="rounded-full shadow-sm hover:shadow ring-1 ring-border/50"
						>
							<Link
								href={`/preview/${existingCard?.id}`}
								target="_blank"
								rel="noopener noreferrer"
							>
								<Eye className="w-4 h-4" />
							</Link>
						</Button>
					</div>
				}
			>
				<div className="w-full max-w-sm space-y-3 mt-4">
					{isBasicPlan && (
						<Button
							onClick={handleUpgradeClick}
							className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium"
							size="sm"
							type="button"
							disabled={isPending}
						>
							{isPending ? (
								<>
									<Loader2 className="w-4 h-4 mr-2 animate-spin" />
									Processing...
								</>
							) : (
								<>
									<Crown className="w-4 h-4 mr-2 text-yellow-300" />
									Naik Taraf ke Premium (RM25)
									<ExternalLink className="w-3 h-3 ml-2" />
								</>
							)}
						</Button>
					)}
				</div>
			</MobilePreviewDrawer>
		</Form>
	);
}

export default EditFormSection;
