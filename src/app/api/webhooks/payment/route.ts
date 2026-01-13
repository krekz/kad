import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { cardCreationConstants } from "@/lib/constants/global";
import { prisma } from "@/lib/prisma";
import { getStripeInstance } from "@/lib/utils/server-only/stripe";

export async function POST(request: NextRequest) {
	try {
		const stripe = await getStripeInstance();
		const sig = request.headers.get("stripe-signature");
		const payload = await request.text();

		const event = stripe.webhooks.constructEvent(
			payload,
			sig!,
			process.env.STRIPE_WEBHOOK_SECRET!,
		);

		switch (event.type) {
			case "checkout.session.completed": {
				const checkoutSession = event.data.object as Stripe.Checkout.Session;

				// Check if this is an upgrade payment
				if (checkoutSession.metadata?.upgradeType === "basic-to-premium") {
					const cardId = checkoutSession.metadata.cardId;
					const userId = checkoutSession.metadata.userId;

					// Update card to premium plan
					const upgradedCard = await prisma.card.update({
						where: {
							id: cardId,
							userId: userId,
						},
						data: {
							pakej: "premium",
						},
					});

					console.log("Card upgraded to premium:", upgradedCard.id);
					return NextResponse.json({ success: true, upgraded: true });
				}

				// Regular card creation
				const createCard = await prisma.card.create({
					data: {
						// the type can be refer to @/src/app/(main)/browse/ID/actions.ts line 16(metadata)
						...cardCreationConstants,
						pakej: checkoutSession.metadata?.pakej!,
						userId: checkoutSession.metadata?.userId!,
						cardDesignId: checkoutSession.metadata?.cardDesignId!,
						namaComboPasangan: checkoutSession.metadata?.namaComboPasangan!,
						tarikh: new Date(checkoutSession.metadata?.tarikh!),
						lokasi: checkoutSession.metadata?.lokasi!,
						masa: checkoutSession.metadata?.masa!,
						fontUtama: checkoutSession.metadata?.fontUtama!,
						warnaFontUtama: checkoutSession.metadata?.fontUtamaWarna!,
						fontSekunder: checkoutSession.metadata?.fontSekunder!,
						warnaFontSekunder: checkoutSession.metadata?.fontSekunderWarna!,
						aturCara: {
							createMany: {
								data: cardCreationConstants.aturCara.map((item) => ({
									masa: item.masa,
									acara: item.acara,
								})),
							},
						},
						hubungi: {
							createMany: {
								data: cardCreationConstants.hubungi.map((item) => ({
									nama: item.nama,
									nombor: item.nombor,
								})),
							},
						},
					},
				});
				console.log("createCard", createCard);
				return NextResponse.json({ success: true });
			}
			// other cases can go here
			default:
				break;
		}
	} catch (error) {
		console.log(error);
		return NextResponse.json({ success: false });
	}
}
