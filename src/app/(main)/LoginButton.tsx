"use client";
import { authClient } from "@/lib/auth/auth-client";
import { testPayment } from "./actions-test";

function LoginButton() {
	const handleSignUp = async () => {
		await authClient.signUp.email(
			{
				email: "abc@gmail.com",
				password: "12345678asd@",
				name: "John Doe",
				callbackURL: "/",
			},
			{
				onError: (ctx) => {
					// display the error message
					alert(ctx.error.message);
				},
			},
		);
	};

	return (
		<>
			<button type="button" onClick={handleSignUp} className="btn btn-primary">
				Sign up now
			</button>
			<button type="button" onClick={testPayment} className="btn btn-primary">
				Test Payment api
			</button>
		</>
	);
}

export default LoginButton;
