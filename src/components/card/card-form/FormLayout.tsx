"use client";

import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Drawer, DrawerContent, DrawerTrigger } from "@/components/ui/drawer";
import { useDrawerMaxHeight } from "@/hooks/useDeviceType";
import Preview from "../Preview";

// Shared layout for form + preview columns
export function FormShell({
	left,
	right,
}: {
	left: ReactNode;
	right: ReactNode;
}) {
	return (
		<div className="mx-auto">
			<div className="flex flex-col w-full md:flex-row gap-2">
				{left}
				{right}
			</div>
		</div>
	);
}

// Desktop preview wrapper (sticky, with note). Accepts custom controls below the note.
export function DesktopPreview({
	children,
	overlay,
	showFrontCard,
}: {
	children?: ReactNode;
	overlay?: ReactNode;
	showFrontCard: boolean;
}) {
	return (
		<div className="md:w-2/5 hidden lg:block">
			<div className="sticky top-24 flex flex-col items-center space-y-4">
				<div className="relative">
					{/* Overlay controls at top-right */}
					{overlay ? (
						<div className="absolute top-2 right-2 z-10 flex items-center gap-2">
							{overlay}
						</div>
					) : null}
					<Preview showFrontCard={showFrontCard} />
				</div>
				{children}
			</div>
		</div>
	);
}

// Mobile floating action button + drawer. Accepts custom controls under the preview.
export function MobilePreviewDrawer({
	isOpen,
	onOpenChange,
	triggerIcon,
	showFrontCard,
	overlay,
	children,
}: {
	isOpen: boolean;
	onOpenChange: (open: boolean) => void;
	triggerIcon: ReactNode;
	showFrontCard: boolean;
	overlay?: ReactNode;
	children?: ReactNode;
}) {
	const maxHeight = useDrawerMaxHeight();

	return (
		<div className="md:hidden fixed bottom-6 right-6 z-40">
			<Drawer open={isOpen} onOpenChange={onOpenChange}>
				<DrawerTrigger asChild>
					<Button
						size="icon"
						className="bg-amber-700 rounded-full w-14 h-14 shadow-lg hover:shadow-xl transition-shadow"
					>
						{triggerIcon}
					</Button>
				</DrawerTrigger>
				<DrawerContent
					className="data-[vaul-drawer-direction=bottom]:mt-0"
					style={{
						maxHeight: maxHeight,
					}}
				>
					<div className="flex-1 overflow-y-auto py-4">
						<div className="flex flex-col items-center space-y-4 h-full">
							<div className="relative">
								{overlay ? (
									<div className="absolute top-2 right-2 z-10 flex items-center gap-2">
										{overlay}
									</div>
								) : null}
								<Preview showFrontCard={showFrontCard} />
							</div>
							{children}
						</div>
					</div>
					{/* <DrawerFooter>
						<DrawerClose asChild>
							<Button variant="destructive" className="w-full">
								Close Preview
							</Button>
						</DrawerClose>
					</DrawerFooter> */}
				</DrawerContent>
			</Drawer>
		</div>
	);
}
