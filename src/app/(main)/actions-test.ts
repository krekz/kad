"use server";

export const testPayment = async () => {
	try {
		const testFetch = await fetch(
			"https://dev.toyyibpay.com/index.php/api/createBill",
			{
				method: "POST",
				headers: {
					"Content-Type": "application/x-www-form-urlencoded",
				},
				body: new URLSearchParams({
					userSecretKey: "7d0cm1do-4yyt-j4fc-2u9p-he077t62cnkg",
					categoryCode: "p3ntr22t",
					billName: "KadJemputan Premium For Ali",
					billDescription: "KadJemputan Premium For Ali",
					billPriceSetting: "1",
					billPayorInfo: "0",
					billAmount: "1500",
					billReturnUrl: `${process.env.BETTER_AUTH_URL}/return`,
					billCallbackUrl:
						"https://flow-dts-safari-estimate.trycloudflare.com/api/webhooks/payment", //should be changed later
					billExternalReferenceNo: "AFR341DFI",
					billTo: "John Doe",
					billEmail: "jd@gmail.com",
					billPhone: "0194342411",
					billSplitPayment: "0",
					billSplitPaymentArgs: "",
					billPaymentChannel: "2",
					billChargeToCustomer: "1",
				}),
			},
		);
		console.log(await testFetch.json());
	} catch (error) {
		console.error(error);
	}
};
