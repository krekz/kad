import { Music, Palette } from "lucide-react";
import Link from "next/link";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";

export default function AdminDashboardPage() {
	const dashboardItems = [
		{
			title: "Card Designs",
			description: "Manage wedding card designs and templates",
			href: "/admin/card-design",
			icon: Palette,
			color: "text-purple-600",
			bgColor: "bg-purple-50 hover:bg-purple-100",
		},
		{
			title: "Songs",
			description: "Add and manage background music",
			href: "/admin/songs",
			icon: Music,
			color: "text-blue-600",
			bgColor: "bg-blue-50 hover:bg-blue-100",
		},
	];

	return (
		<div className="container mx-auto px-4 py-8">
			<div className="mb-8">
				<h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
				<p className="text-muted-foreground mt-2">
					Manage your wedding card platform
				</p>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
				{dashboardItems.map((item) => {
					const Icon = item.icon;
					return (
						<Link key={item.href} href={item.href}>
							<Card
								className={`h-full transition-all duration-200 hover:shadow-lg cursor-pointer border-2 hover:border-primary ${item.bgColor}`}
							>
								<CardHeader className="space-y-4">
									<div
										className={`w-14 h-14 rounded-lg bg-white flex items-center justify-center shadow-sm`}
									>
										<Icon className={`w-7 h-7 ${item.color}`} />
									</div>
									<div>
										<CardTitle className="text-xl">{item.title}</CardTitle>
										<CardDescription className="mt-2">
											{item.description}
										</CardDescription>
									</div>
								</CardHeader>
								<CardContent>
									<div className="text-sm font-medium text-primary">
										Manage →
									</div>
								</CardContent>
							</Card>
						</Link>
					);
				})}
			</div>
		</div>
	);
}
