"use client";

import { Eye, RefreshCcw } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { useCreateCardMutations } from "@/hooks/useCardMutations";
import type { CardCreationSchema } from "@/lib/zod/card-creation";
import CardCreation from "./CardCreation";
import { DesktopPreview, FormShell, MobilePreviewDrawer } from "./FormLayout";

function CreateFormSection() {
	const [showFrontCard, setShowFrontCard] = useState(true);
	const [isDrawerOpen, setIsDrawerOpen] = useState(false);
	const { form, createCardMutation, isLoading } = useCreateCardMutations();

	const onSubmit = (data: CardCreationSchema) => {
		createCardMutation.mutate(data);
	};

	return (
		<Form {...form}>
			<FormShell
				left={
					<div className="bg-card w-full md:w-3/5 ">
						<form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
							<CardCreation />
							<Button
								type="submit"
								size="lg"
								className="w-full"
								disabled={isLoading}
							>
								{isLoading ? "Processing..." : "Proceed to payment"}
							</Button>
						</form>
					</div>
				}
				right={
					<DesktopPreview
						showFrontCard={showFrontCard}
						overlay={
							<Button
								size="icon"
								variant="secondary"
								className="rounded-full shadow-sm hover:shadow ring-1 ring-border/50"
								onClick={() => setShowFrontCard((v) => !v)}
								aria-label="Flip card preview"
							>
								<RefreshCcw className="w-4 h-4" />
							</Button>
						}
					>
						{/* additional desktop actions can go here */}
					</DesktopPreview>
				}
			/>

			<MobilePreviewDrawer
				isOpen={isDrawerOpen}
				onOpenChange={setIsDrawerOpen}
				triggerIcon={<Eye className="w-6 h-6" />}
				showFrontCard={showFrontCard}
				overlay={
					<Button
						size="icon"
						variant="secondary"
						className="rounded-full shadow-sm hover:shadow ring-1 ring-border/50"
						onClick={() => setShowFrontCard((v) => !v)}
						aria-label="Flip card preview"
					>
						<RefreshCcw className="w-4 h-4" />
					</Button>
				}
			/>
		</Form>
	);
}

export default CreateFormSection;
