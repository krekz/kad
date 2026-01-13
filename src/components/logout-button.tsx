"use client";
import { LogOutIcon } from "lucide-react";
import { authClient, signOutGoogle } from "@/lib/auth/auth-client";
import { cn } from "@/lib/utils/global-util";

function LogOut({ className }: { className?: string }) {
	const { isPending } = authClient.useSession();
	return (
		<div className="flex items-center gap-2">
			<LogOutIcon className="w-4 h-4" />
			<button
				onClick={signOutGoogle}
				type="button"
				className={cn("btn btn-primary", isPending ? "loading" : "", className)}
				disabled={isPending}
			>
				{isPending ? "Loading..." : "Logout"}
			</button>
		</div>
	);
}

export default LogOut;
