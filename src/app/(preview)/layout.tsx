import ReactQueryProvider from "@/lib/react-query-provider";
import "../globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
	title: {
		template: "%s | KadJemputan",
		default: "KadJemputan",
	},
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en" data-theme="light">
			<ReactQueryProvider>
				<body className="antialiased bg-base-300">{children}</body>
			</ReactQueryProvider>
		</html>
	);
}
