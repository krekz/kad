import { Toaster } from "@/components/ui/sonner";
import "../globals.css";
import type { Metadata } from "next";
import { Fira_Sans } from "next/font/google";
import Navbar from "@/components/navbar";
import ReactQueryProvider from "@/lib/react-query-provider";

const font = Fira_Sans({
	subsets: ["latin"],
	weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
	// weight: ["400", "700"],
});

export const metadata: Metadata = {
	title: {
		template: "%s | KadJemputan",
		default: "KadJemputan",
	},
	description:
		"Create stunning digital invitation cards online. Choose from 50+ premium templates, customize with your details. Track RSVPs in real-time.",
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html className={font.className} lang="en" data-theme="light">
			<body className="antialiased bg-base-300">
				<ReactQueryProvider>
					<Navbar />
					<main className="bg-background min-h-screen mx-auto">{children}</main>
				</ReactQueryProvider>
				<Toaster />
			</body>
		</html>
	);
}
