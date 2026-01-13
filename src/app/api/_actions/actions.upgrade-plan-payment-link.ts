"use server";

import { prisma } from "@/lib/prisma";
import { getServerSession } from "@/lib/utils/server-only/server-auth";
import { getStripeInstance } from "@/lib/utils/server-only/stripe";

export interface UpgradePlanResult {
	success: boolean;
	paymentLink?: string;
	error?: string;
}

export async function CreateUpgradePaymentLink(
	cardId: string,
): Promise<UpgradePlanResult> {
	try {
		const user = await getServerSession(true);

		if (!user?.user.id) {
			throw new Error("User not found");
		}

		// Verify card ownership and current plan
		const card = await prisma.card.findFirst({
			where: {
				id: cardId,
				userId: user.user.id,
			},
			select: {
				id: true,
				pakej: true,
				namaComboPasangan: true,
			},
		});

		if (!card) {
			throw new Error("Card not found");
		}

		if (card.pakej !== "basic") {
			throw new Error("Card is already on Premium plan");
		}

		// Create Stripe checkout session for upgrade
		const stripe = await getStripeInstance();
		const stripeSession = await stripe.checkout.sessions.create({
			mode: "payment",
			allow_promotion_codes: true,
			line_items: [
				{
					price_data: {
						currency: "myr",
						product_data: {
							name: `Upgrade to Premium - ${card.namaComboPasangan}`,
							description: "Upgrade from Basic to Premium Plan",
						},
						unit_amount: 2500, // RM25.00
					},
					quantity: 1,
					adjustable_quantity: {
						enabled: false,
					},
				},
			],
			success_url: `${process.env.BETTER_AUTH_URL}/user/cards?upgraded=true`,
			cancel_url: `${process.env.BETTER_AUTH_URL}/user/cards`,
			metadata: {
				userId: user.user.id,
				cardId: card.id,
				upgradeType: "basic-to-premium",
				originalPlan: "basic",
				newPlan: "premium",
			},
		});

		return {
			success: true,
			paymentLink: stripeSession.url || "",
		};
	} catch (error) {
		console.error("Error creating upgrade payment link:", error);
		return {
			success: false,
			error:
				error instanceof Error
					? error.message
					: "Failed to create payment link",
		};
	}
}
