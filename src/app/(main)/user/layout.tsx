import type React from "react";
import { Suspense } from "react";
import UserSidebar from "./_components/user-sidebar";

function UserLayout({ children }: { children: React.ReactNode }) {
	return (
		<section className="flex flex-col md:flex-row min-h-screen gap-5 max-w-7xl mx-auto">
			<Suspense fallback={<div>Loading...</div>}>
				<UserSidebar />
			</Suspense>
			<div className="flex-1 w-full px-3 md:px-0">{children}</div>
		</section>
	);
}

export default UserLayout;
