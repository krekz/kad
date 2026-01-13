import { CreditCard, User } from "lucide-react";
import Link from "next/link";
import LogOut from "@/components/logout-button";
import { getServerSession } from "@/lib/utils/server-only/server-auth";

async function UserSidebar() {
	const sessionData = await getServerSession();
	return (
		<div className="hidden md:flex w-36 flex-shrink-0 py-3 flex-col">
			<nav className="space-y-1 flex-1" aria-label="User navigation">
				<Link
					href="/user/cards"
					className="flex items-center p-3 rounded-md text-sm font-medium bg-muted hover:bg-muted/80 transition-colors"
				>
					<CreditCard className="mr-3" size={16} />
					<span>Cards</span>
				</Link>
				{sessionData?.user.role === "admin" && (
					<Link
						href="/admin/dashboard"
						className="flex items-center p-3 rounded-md text-sm font-medium hover:bg-muted transition-colors"
					>
						<User className="mr-3" size={16} />
						<span>Admin</span>
					</Link>
				)}
				<LogOut className="w-full p-3 rounded-md text-sm font-medium hover:bg-muted transition-colors" />
			</nav>
		</div>
	);
}

export default UserSidebar;
