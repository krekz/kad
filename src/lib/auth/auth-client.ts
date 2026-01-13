import { adminClient } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";
import { ac, admin } from "./permission";

export const authClient = createAuthClient({
	baseURL: process.env.BETTER_AUTH_URL,
	plugins: [
		adminClient({
			ac,
			roles: {
				admin,
			},
		}),
	],
});

export const signInGoogle = async (callbackURL = "/") => {
	await authClient.signIn.social({
		provider: "google",
		callbackURL,
	});
};

export const signOutGoogle = async () => {
	await authClient.signOut({
		fetchOptions: {
			onSuccess: () => {
				window.location.href = "/";
			},
		},
	});
};
