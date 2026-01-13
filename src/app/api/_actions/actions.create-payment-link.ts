"use server";
import { getServerSession } from "@/lib/utils/server-only/server-auth";
import { getStripeInstance } from "@/lib/utils/server-only/stripe";
import {
	type CardCreationSchema,
	cardCreationSchema,
} from "@/lib/zod/card-creation";

export interface SubmitCardResult {
	success: boolean;
	paymentLink?: string;
	error?: string;
}

export async function SubmitCard(
	formData: CardCreationSchema,
): Promise<SubmitCardResult> {
	try {
		const user = await getServerSession(true);

		if (!user?.user.id) throw new Error("User not found");

		const validatedData = cardCreationSchema
			.omit({
				hubungi: true,
				aturCara: true,
			})
			.safeParse(formData);

		if (!validatedData.success) {
			console.error("Validation errors:", validatedData.error);
			throw new Error("Validation failed");
		}

		const planType = validatedData.data.pakej;
		if (!["basic", "premium"].includes(planType)) {
			throw new Error("Invalid plan type.");
		}

		const pricing = {
			basic: {
				amount: 1999,
				label: "Basic",
			},
			premium: {
				amount: 3999,
				label: "Premium",
			},
		};

		const selectedPlan = pricing[planType as keyof typeof pricing];
		const stripe = await getStripeInstance();
		const stripeSession = await stripe.checkout.sessions.create({
			mode: "payment",
			allow_promotion_codes: true,
			line_items: [
				{
					price_data: {
						currency: "myr",
						product_data: {
							name: `${validatedData.data.namaComboPasangan}`,
							description: `(${selectedPlan.label} Plan)`,
						},
						unit_amount: selectedPlan.amount,
					},
					quantity: 1,
					adjustable_quantity: {
						enabled: false,
					},
				},
			],
			success_url: `${process.env.BETTER_AUTH_URL}/user/cards`,
			cancel_url: `${process.env.BETTER_AUTH_URL}/browse`,
			metadata: {
				userId: user.user.id,
				pakej: validatedData.data.pakej,
				...(validatedData.data.cardDesignId
					? { cardDesignId: validatedData.data.cardDesignId }
					: {}),
				namaComboPasangan: validatedData.data.namaComboPasangan,
				tarikh: validatedData.data.tarikh.toISOString(),
				lokasi: validatedData.data.lokasi,
				masa: validatedData.data.masa,
				fontUtama: validatedData.data.fontUtama.font,
				fontUtamaWarna: validatedData.data.fontUtama.warna,
				fontSekunder: validatedData.data.fontSekunder.font,
				fontSekunderWarna: validatedData.data.fontSekunder.warna,
			},
		});

		return {
			success: true,
			paymentLink: stripeSession.url || "",
		};
	} catch (error) {
		console.error("Error creating card:", error);
		return {
			success: false,
			error: error instanceof Error ? error.message : "Failed to create card",
		};
	}
}
