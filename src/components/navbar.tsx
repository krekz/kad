"use client";
import {
	CreditCard,
	HelpCircle,
	Home,
	Menu,
	ShoppingBag,
	Tag,
	User,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import LogOut from "@/components/logout-button";
import { Button } from "@/components/ui/button";
import {
	Drawer,
	DrawerContent,
	DrawerHeader,
	DrawerTitle,
	DrawerTrigger,
} from "@/components/ui/drawer";
import { authClient, signInGoogle } from "@/lib/auth/auth-client";

function Navbar() {
	const { isPending, data } = authClient.useSession();
	const [isDrawerOpen, setIsDrawerOpen] = useState(false);
	const pathname = usePathname();

	return (
		<>
			<style>{`
				@keyframes dash {
					0% { stroke-dashoffset: 113; }
					50% { stroke-dashoffset: 0; }
					100% { stroke-dashoffset: -113; }
				}
			`}</style>
			<div className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-sm shadow-sm border-b border-border/40 px-2">
				<div className="lg:max-w-7xl mx-auto flex h-14 items-center justify-between">
					{/* Logo - Left Side */}
					<Link href="/">
						<Image
							src="/logo.png"
							className="scale-150"
							alt="Logo"
							width={75}
							height={75}
						/>
					</Link>

					{/* Desktop Navigation - Hidden on Mobile */}
					<div className="hidden lg:flex">
						<nav className="flex items-center space-x-6">
							<Link
								href="/browse"
								className="text-sm font-medium transition-colors hover:text-primary"
							>
								Browse
							</Link>
							<Link
								href="/pricing"
								className="text-sm font-medium transition-colors hover:text-primary"
							>
								Pricing
							</Link>
							<Link
								href="/faqs"
								className="text-sm font-medium transition-colors hover:text-primary"
							>
								FAQs
							</Link>
						</nav>
					</div>

					{/* Right Side - Desktop Auth + Mobile Hamburger */}
					<div className="flex items-center gap-2">
						{/* Desktop Auth Buttons */}
						<div className="hidden lg:flex">
							{!data?.user ? (
								<>
									<Button
										// onClick={async () => {
										// 	await authClient.signIn.email({
										// 		email: "abc@gmail.com",
										// 		password: "12345678asd@",
										// 		callbackURL: pathname,
										// 	});
										// }}
										onClick={async () => {
											await signInGoogle(pathname);
										}}
										variant="default"
										className={isPending ? "opacity-70" : ""}
										disabled={isPending}
									>
										{isPending ? "Loading..." : "G-LOGIN"}
									</Button>
									<Button
										onClick={async () => {
											await authClient.signIn.email({
												email: "abc@gmail.com",
												password: "12345678asd@",
												callbackURL: pathname,
											});
										}}
										variant="default"
										className={isPending ? "opacity-70" : ""}
										disabled={isPending}
									>
										{isPending ? "Loading..." : "ADMIN ACC"}
									</Button>
								</>
							) : (
								<Link
									href="/user/cards"
									className="group relative flex items-center justify-center w-10 h-10 rounded-full border border-black hover:border-primary transition-colors"
								>
									{/* Circulating border on hover */}
									<div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
										<svg
											className="absolute inset-0 w-full h-full -rotate-90"
											viewBox="0 0 40 40"
											aria-hidden="true"
										>
											<circle
												cx="20"
												cy="20"
												r="18"
												fill="none"
												stroke="currentColor"
												strokeWidth="2"
												strokeLinecap="round"
												className="text-primary/20"
											/>
											<circle
												cx="20"
												cy="20"
												r="18"
												fill="none"
												stroke="currentColor"
												strokeWidth="2"
												strokeLinecap="round"
												strokeDasharray="113"
												className="text-primary animate-[dash_2.5s_ease-in-out_infinite]"
												style={{
													strokeDashoffset: "113",
												}}
											/>
										</svg>
									</div>

									{/* User icon */}
									<User className="h-4 text-black w-4 relative z-10 group-hover:text-primary transition-colors" />
								</Link>
							)}
						</div>

						{/* Mobile Hamburger Menu */}
						<div className="lg:hidden">
							<Drawer open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
								<DrawerTrigger asChild>
									<Button variant="ghost" size="icon">
										<Menu className="h-5 w-5" />
									</Button>
								</DrawerTrigger>
								<DrawerContent>
									<DrawerHeader>
										<DrawerTitle>Menu</DrawerTitle>
									</DrawerHeader>
									<div className="p-4 space-y-2">
										{/* Home */}
										<Link
											href="/"
											className="flex items-center p-3 rounded-md text-sm font-medium hover:bg-muted transition-colors"
											onClick={() => setIsDrawerOpen(false)}
										>
											<Home className="mr-3" size={16} />
											<span>Home</span>
										</Link>

										{/* Browse */}
										<Link
											href="/browse"
											className="flex items-center p-3 rounded-md text-sm font-medium hover:bg-muted transition-colors"
											onClick={() => setIsDrawerOpen(false)}
										>
											<ShoppingBag className="mr-3" size={16} />
											<span>Browse</span>
										</Link>

										{/* Pricing */}
										<Link
											href="/pricing"
											className="flex items-center p-3 rounded-md text-sm font-medium hover:bg-muted transition-colors"
											onClick={() => setIsDrawerOpen(false)}
										>
											<Tag className="mr-3" size={16} />
											<span>Pricing</span>
										</Link>
										<Link
											href="/faqs"
											className="flex items-center p-3 rounded-md text-sm font-medium hover:bg-muted transition-colors"
											onClick={() => setIsDrawerOpen(false)}
										>
											<HelpCircle className="mr-3" size={16} />
											<span>FAQs</span>
										</Link>

										{/* Separator */}
										<div className="border-t border-border my-2"></div>

										{/* Account Section Title */}
										<div className="px-3 py-2">
											<h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
												Account
											</h3>
										</div>

										{/* User-specific items - only show when logged in */}
										{data?.user ? (
											<>
												{/* Cards */}
												<Link
													href="/user/cards"
													className="flex items-center p-3 rounded-md text-sm font-medium hover:bg-muted transition-colors"
													onClick={() => setIsDrawerOpen(false)}
												>
													<CreditCard className="mr-3" size={16} />
													<span>Cards</span>
												</Link>

												{/* Account */}
												<Link
													href="/user/account"
													className="flex items-center p-3 rounded-md text-sm font-medium hover:bg-muted transition-colors"
													onClick={() => setIsDrawerOpen(false)}
												>
													<User className="mr-3" size={16} />
													<span>Account</span>
												</Link>

												{/* Logout */}
												<LogOut className="w-full p-3 rounded-md text-sm font-medium hover:bg-destructive/10 text-destructive transition-colors" />
											</>
										) : (
											<>
												{/* Login Button for non-logged in users */}
												<Button
													// onClick={async () => {
													// 	await authClient.signIn.email({
													// 		email: "abc@gmail.com",
													// 		password: "12345678asd@",
													// 		callbackURL: pathname,
													// 	});
													// 	setIsDrawerOpen(false);
													// }}
													onClick={async () => {
														await signInGoogle(pathname);
														setIsDrawerOpen(false);
													}}
													className="w-full p-3 rounded-md text-sm font-medium bg-primary hover:bg-primary/90 text-primary-foreground"
													disabled={isPending}
												>
													{isPending ? "Loading..." : "Login"}
												</Button>
												<Button
													onClick={async () => {
														await authClient.signIn.email({
															email: "abc@gmail.com",
															password: "12345678asd@",
															callbackURL: pathname,
														});
													}}
													variant="default"
													className={isPending ? "opacity-70" : ""}
													disabled={isPending}
												>
													{isPending ? "Loading..." : "ADMIN ACC"}
												</Button>
											</>
										)}
									</div>
								</DrawerContent>
							</Drawer>
						</div>
					</div>
				</div>
			</div>
		</>
	);
}

export default Navbar;
