import "server-only";
import Stripe from "stripe";

let stripeInstance: Stripe | undefined;
export async function getStripeInstance() {
	if (!stripeInstance) {
		stripeInstance = new Stripe(process.env.STRIPE_SECRET_KEY || "");
	}
	return stripeInstance;
}
