"use client";

// import { Edit3, Home, Plus } from "lucide-react";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import {
// 	Breadcrumb,
// 	BreadcrumbItem,
// 	BreadcrumbLink,
// 	BreadcrumbList,
// 	BreadcrumbPage,
// 	BreadcrumbSeparator,
// } from "@/components/ui/breadcrumb";
import { useCardDesigns } from "@/hooks/useCardDesigns";
import { existingCardStore } from "@/lib/store/existingCardStore";
import CreateFormSection from "./CreateFormSection";
import EditFormSection from "./EditFormSection";

function CardForm() {
	// const pathname = usePathname();
	// const isCreatePage = pathname.includes("/create");
	// const isEditPage = pathname.includes("/edit");
	useCardDesigns();

	const { existingCard } = existingCardStore();

	return (
		<section className="min-h-screen bg-background">
			{/* Header with Breadcrumbs */}
			<div className="mx-auto py-3">
				{/* Breadcrumb Navigation */}
				{/* <Breadcrumb className="mb-3">
						<BreadcrumbList>
							<BreadcrumbItem>
								<BreadcrumbLink asChild>
									<Link href="/" className="flex items-center gap-2">
										<Home className="w-4 h-4" />
										Beranda
									</Link>
								</BreadcrumbLink>
							</BreadcrumbItem>
							<BreadcrumbSeparator />
							<BreadcrumbItem>
								<BreadcrumbLink asChild>
									{isCreatePage ? (
										<Link href="/browse">Browse</Link>
									) : (
										<Link href="/user/cards">Kad Jemputan</Link>
									)}
								</BreadcrumbLink>
							</BreadcrumbItem>
							<BreadcrumbSeparator />
							{isCreatePage && (
								<BreadcrumbItem>
									<BreadcrumbPage className="flex items-center gap-2">
										<Plus className="w-4 h-4" />
										Cipta Kad
									</BreadcrumbPage>
								</BreadcrumbItem>
							)}
							{isEditPage && (
								<BreadcrumbItem>
									<BreadcrumbPage className="flex items-center gap-2">
										<Edit3 className="w-4 h-4" />
										Sunting Kad
									</BreadcrumbPage>
								</BreadcrumbItem>
							)}
						</BreadcrumbList>
					</Breadcrumb> */}

				{existingCard ? <EditFormSection /> : <CreateFormSection />}
			</div>
		</section>
	);
}

export default CardForm;
