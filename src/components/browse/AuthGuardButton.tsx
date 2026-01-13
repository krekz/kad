"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { authClient, signInGoogle } from "@/lib/auth/auth-client";

interface AuthGuardButtonProps {
	href: string;
	children: React.ReactNode;
	className?: string;
	size?: "default" | "sm" | "lg" | "icon";
	variant?:
		| "default"
		| "destructive"
		| "outline"
		| "secondary"
		| "ghost"
		| "link";
}

export function AuthGuardButton({
	href,
	children,
	className,
	size = "default",
	variant = "default",
}: AuthGuardButtonProps) {
	const [showLoginDialog, setShowLoginDialog] = useState(false);
	const { data: session } = authClient.useSession();

	const handleClick = () => {
		if (!session) {
			setShowLoginDialog(true);
		} else {
			// If user is authenticated, navigate to the href
			window.location.href = href;
		}
	};

	return (
		<>
			<Button
				size={size}
				variant={variant}
				className={className}
				onClick={handleClick}
			>
				{children}
			</Button>

			<Dialog open={showLoginDialog} onOpenChange={setShowLoginDialog}>
				<DialogContent className="sm:max-w-md">
					<DialogHeader>
						<DialogTitle>Login Required</DialogTitle>
						<DialogDescription>
							You need to be logged in to purchase designs. Please sign in to
							continue.
						</DialogDescription>
					</DialogHeader>

					<div className="flex flex-col gap-3 mt-4">
						<Button
							onClick={async () => {
								await signInGoogle();
								setShowLoginDialog(false);
							}}
							className="w-full"
						>
							Sign In / Create Account
						</Button>
						<Button
							variant="ghost"
							onClick={() => setShowLoginDialog(false)}
							className="w-full"
						>
							Cancel
						</Button>
					</div>
				</DialogContent>
			</Dialog>
		</>
	);
}
