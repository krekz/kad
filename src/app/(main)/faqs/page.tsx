import {
	Calendar,
	CheckCircle,
	CreditCard,
	Crown,
	HelpCircle,
	Settings,
	Shield,
	Smartphone,
	Users,
	XCircle,
} from "lucide-react";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";

const faqs = [
	{
		id: "pricing",
		question: "What are the pricing plans for invitation cards?",
		answer: (
			<div className="space-y-3">
				<p>
					We offer two plans, both are{" "}
					<strong>one-time payments per card</strong> (not monthly
					subscriptions):
				</p>
				<div className="grid gap-3 md:grid-cols-2">
					<div className="border rounded-lg p-4">
						<div className="flex items-center gap-2 mb-2">
							<Badge variant="secondary">Standard</Badge>
							<span className="font-semibold">RM 29.99</span>
						</div>
						<ul className="text-sm space-y-1">
							<li className="flex items-center gap-2">
								<CheckCircle className="w-4 h-4 text-green-500" /> Card link
								sharing
							</li>
							<li className="flex items-center gap-2">
								<CheckCircle className="w-4 h-4 text-green-500" /> Calendar
								integration
							</li>
							<li className="flex items-center gap-2">
								<CheckCircle className="w-4 h-4 text-green-500" /> Maps
								integration
							</li>
							<li className="flex items-center gap-2">
								<CheckCircle className="w-4 h-4 text-green-500" /> Countdown
								timer
							</li>
							<li className="flex items-center gap-2">
								<CheckCircle className="w-4 h-4 text-green-500" /> Gift registry
							</li>
							<li className="flex items-center gap-2">
								<CheckCircle className="w-4 h-4 text-green-500" /> Limited fonts
								& songs
							</li>
						</ul>
					</div>
					<div className="border rounded-lg p-4 border-yellow-300 bg-yellow-50">
						<div className="flex items-center gap-2 mb-2">
							<Badge className="bg-yellow-500">
								<Crown className="w-3 h-3 mr-1" />
								Premium
							</Badge>
							<span className="font-semibold">RM 49.99</span>
						</div>
						<ul className="text-sm space-y-1">
							<li className="flex items-center gap-2">
								<CheckCircle className="w-4 h-4 text-green-500" /> All Standard
								features
							</li>
							<li className="flex items-center gap-2">
								<CheckCircle className="w-4 h-4 text-green-500" /> RSVP
								management
							</li>
							<li className="flex items-center gap-2">
								<CheckCircle className="w-4 h-4 text-green-500" /> Photo gallery
							</li>
							<li className="flex items-center gap-2">
								<CheckCircle className="w-4 h-4 text-green-500" /> YouTube music
							</li>
							<li className="flex items-center gap-2">
								<CheckCircle className="w-4 h-4 text-green-500" /> Extended
								fonts
							</li>
							<li className="flex items-center gap-2">
								<CheckCircle className="w-4 h-4 text-green-500" /> PDF export
							</li>
						</ul>
					</div>
				</div>
			</div>
		),
		icon: <CreditCard className="w-5 h-5" />,
	},
	{
		id: "card-expiration",
		question: "When does my invitation card expire?",
		answer: (
			<div className="space-y-2">
				<p>
					Your invitation card will automatically be{" "}
					<strong>disabled when your event date starts</strong>. This means:
				</p>
				<ul className="list-disc pl-6 space-y-1">
					<li>Guests can access your card until your wedding/event date</li>
					<li>On the event date, the card becomes inactive</li>
					<li>RSVP submissions will be closed</li>
					<li>The card link will show an "event has passed" message</li>
				</ul>
				<p className="text-sm text-muted-foreground mt-3">
					💡 This ensures your guests don't accidentally RSVP after your event
					has already happened.
				</p>
			</div>
		),
		icon: <Calendar className="w-5 h-5" />,
	},
	{
		id: "date-changes",
		question: "Can I change my event date after payment?",
		answer: (
			<div className="space-y-2">
				<p>Yes, but with limitations:</p>
				<div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
					<p className="font-medium text-yellow-800">
						You can change your event date <strong>only ONCE</strong> after
						payment is made.
					</p>
				</div>
				<ul className="list-disc pl-6 space-y-1 mt-3">
					<li>The date change must be made before your original event date</li>
					<li>You can move the date forward or backward</li>
					<li>
						After using your one date change, no further modifications are
						allowed
					</li>
					<li>Contact support if you have special circumstances</li>
				</ul>
			</div>
		),
		icon: <Settings className="w-5 h-5" />,
	},
	{
		id: "plan-upgrades",
		question: "Can I upgrade or downgrade my plan?",
		answer: (
			<div className="space-y-3">
				<div className="grid gap-3 md:grid-cols-2">
					<div className="bg-green-50 border border-green-200 rounded-lg p-4">
						<div className="flex items-center gap-2 mb-2">
							<CheckCircle className="w-5 h-5 text-green-600" />
							<span className="font-medium text-green-800">
								Upgrades Allowed
							</span>
						</div>
						<p className="text-sm text-green-700">
							You can upgrade from Standard to Premium at any time by paying the
							difference (RM 20.00).
						</p>
					</div>
					<div className="bg-red-50 border border-red-200 rounded-lg p-4">
						<div className="flex items-center gap-2 mb-2">
							<XCircle className="w-5 h-5 text-red-600" />
							<span className="font-medium text-red-800">No Downgrades</span>
						</div>
						<p className="text-sm text-red-700">
							Downgrading from Premium to Standard is not allowed. Choose
							carefully!
						</p>
					</div>
				</div>
				<p className="text-sm text-muted-foreground">
					💡 We recommend starting with Standard and upgrading later if you need
					Premium features.
				</p>
			</div>
		),
		icon: <Crown className="w-5 h-5" />,
	},
	{
		id: "rsvp-management",
		question: "How does RSVP management work?",
		answer: (
			<div className="space-y-2">
				<p>
					<strong>Premium plan feature:</strong> RSVP management allows you to:
				</p>
				<ul className="list-disc pl-6 space-y-1">
					<li>Collect guest responses (attending/not attending)</li>
					<li>Track guest count for catering purposes</li>
					<li>Collect phone numbers and special notes</li>
					<li>View all responses in your admin dashboard</li>
					<li>Export RSVP data for planning</li>
				</ul>
				<p className="text-sm text-muted-foreground mt-3">
					Standard plan users will see an upgrade prompt when trying to access
					RSVP features.
				</p>
			</div>
		),
		icon: <Users className="w-5 h-5" />,
	},
	{
		id: "customization",
		question: "What customization options are available?",
		answer: (
			<div className="space-y-3">
				<p>Both plans include extensive customization:</p>
				<ul className="list-disc pl-6 space-y-1">
					<li>
						<strong>Design templates:</strong> Choose from multiple beautiful
						designs
					</li>
					<li>
						<strong>Colors & fonts:</strong> Standard has limited options,
						Premium has extended choices
					</li>
					<li>
						<strong>Content:</strong> Add your story, event details, venue
						information
					</li>
					<li>
						<strong>Media:</strong> Upload photos (Premium gets gallery feature)
					</li>
					<li>
						<strong>Music:</strong> Background music (Premium includes YouTube
						integration)
					</li>
					<li>
						<strong>Interactive elements:</strong> Maps, calendar, countdown
						timer
					</li>
				</ul>
				<p className="text-sm text-muted-foreground">
					All changes can be made until your event date starts.
				</p>
			</div>
		),
		icon: <Settings className="w-5 h-5" />,
	},
	{
		id: "mobile-friendly",
		question: "Are the invitation cards mobile-friendly?",
		answer: (
			<div className="space-y-2">
				<p>Yes! Our invitation cards are fully responsive and optimized for:</p>
				<ul className="list-disc pl-6 space-y-1">
					<li>
						<strong>Mobile phones:</strong> Perfect viewing on all screen sizes
					</li>
					<li>
						<strong>Tablets:</strong> Optimized layout for tablet viewing
					</li>
					<li>
						<strong>Desktop:</strong> Beautiful presentation on larger screens
					</li>
					<li>
						<strong>Touch interactions:</strong> Easy navigation and RSVP
						submission
					</li>
					<li>
						<strong>Fast loading:</strong> Optimized images and performance
					</li>
				</ul>
				<p className="text-sm text-muted-foreground">
					Most guests will view your invitation on their phones, so we've made
					sure it looks perfect!
				</p>
			</div>
		),
		icon: <Smartphone className="w-5 h-5" />,
	},
	{
		id: "sharing",
		question: "How do I share my invitation card?",
		answer: (
			<div className="space-y-2">
				<p>Sharing is simple and flexible:</p>
				<ul className="list-disc pl-6 space-y-1">
					<li>
						<strong>Unique link:</strong> Each card gets a custom URL you can
						share anywhere
					</li>
					<li>
						<strong>WhatsApp:</strong> Direct sharing to WhatsApp contacts or
						groups
					</li>
					<li>
						<strong>Social media:</strong> Share on Facebook, Instagram, Twitter
					</li>
					<li>
						<strong>Email:</strong> Send via email to your guest list
					</li>
					<li>
						<strong>QR code:</strong> Generate QR codes for physical invitations
					</li>
					<li>
						<strong>Copy link:</strong> Copy and paste the link anywhere
					</li>
				</ul>
				<p className="text-sm text-muted-foreground">
					No app installation required for guests - they just click and view!
				</p>
			</div>
		),
		icon: <Shield className="w-5 h-5" />,
	},
	{
		id: "payment-security",
		question: "Is my payment information secure?",
		answer: (
			<div className="space-y-2">
				<p>Absolutely! We prioritize your security:</p>
				<ul className="list-disc pl-6 space-y-1">
					<li>
						<strong>Encrypted transactions:</strong> All payments are SSL
						encrypted
					</li>
					<li>
						<strong>Secure payment gateways:</strong> We use trusted payment
						processors
					</li>
					<li>
						<strong>No stored card details:</strong> We don't store your credit
						card information
					</li>
					<li>
						<strong>PCI compliance:</strong> Following industry security
						standards
					</li>
					<li>
						<strong>Instant confirmation:</strong> Immediate email receipt after
						payment
					</li>
				</ul>
				<p className="text-sm text-muted-foreground">
					Your financial information is protected with bank-level security.
				</p>
			</div>
		),
		icon: <Shield className="w-5 h-5" />,
	},
	{
		id: "technical-support",
		question: "What if I need help or have technical issues?",
		answer: (
			<div className="space-y-2">
				<p>We're here to help! Support options include:</p>
				<ul className="list-disc pl-6 space-y-1">
					<li>
						<strong>Email support:</strong> Reach out for any questions or
						issues
					</li>
					<li>
						<strong>FAQ section:</strong> Common questions answered here
					</li>
					<li>
						<strong>Video tutorials:</strong> Step-by-step guides for features
					</li>
					<li>
						<strong>Response time:</strong> We aim to respond within 24 hours
					</li>
					<li>
						<strong>Technical issues:</strong> We'll help resolve any problems
						quickly
					</li>
				</ul>
				<p className="text-sm text-muted-foreground">
					Premium users get priority support for faster assistance.
				</p>
			</div>
		),
		icon: <HelpCircle className="w-5 h-5" />,
	},
	{
		id: "refund-policy",
		question: "What is your refund policy?",
		answer: (
			<div className="space-y-2">
				<p>Our refund policy is designed to be fair:</p>
				<ul className="list-disc pl-6 space-y-1">
					<li>
						<strong>24-hour window:</strong> Full refund available within 24
						hours of purchase
					</li>
					<li>
						<strong>Before customization:</strong> Easier refund process if no
						major changes made
					</li>
					<li>
						<strong>Technical issues:</strong> Full refund if we can't resolve
						technical problems
					</li>
					<li>
						<strong>Event cancellation:</strong> Refunds considered for
						cancelled events
					</li>
					<li>
						<strong>Processing time:</strong> Refunds processed within 5-7
						business days
					</li>
				</ul>
				<p className="text-sm text-muted-foreground">
					Contact support to discuss your specific situation if you need a
					refund.
				</p>
			</div>
		),
		icon: <CreditCard className="w-5 h-5" />,
	},
	{
		id: "data-privacy",
		question: "How is my personal data handled?",
		answer: (
			<div className="space-y-2">
				<p>We take privacy seriously:</p>
				<ul className="list-disc pl-6 space-y-1">
					<li>
						<strong>Data encryption:</strong> All personal information is
						encrypted
					</li>
					<li>
						<strong>Limited access:</strong> Only necessary staff can access
						your data
					</li>
					<li>
						<strong>No selling:</strong> We never sell your information to third
						parties
					</li>
					<li>
						<strong>RSVP data:</strong> Guest information is only visible to you
					</li>
					<li>
						<strong>Data retention:</strong> Information kept only as long as
						necessary
					</li>
					<li>
						<strong>Delete option:</strong> You can request data deletion after
						your event
					</li>
				</ul>
				<p className="text-sm text-muted-foreground">
					Your privacy and your guests' privacy are protected at all times.
				</p>
			</div>
		),
		icon: <Shield className="w-5 h-5" />,
	},
];

export default function FAQPage() {
	return (
		<div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 py-5">
			<div className="mx-auto px-2 lg:px-0">
				{/* Header */}
				<div className="text-center">
					<h1 className="text-4xl font-bold text-gray-900 mb-4">
						Frequently Asked Questions
					</h1>
					<p className="text-xl text-gray-600 max-w-2xl mx-auto">
						Everything you need to know about our wedding invitation cards,
						pricing, and features.
					</p>
				</div>

				{/* FAQ Content */}
				<div className="max-w-4xl mx-auto py-3">
					<Card className="shadow-lg border-0 pt-0">
						<CardHeader className="bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-2xl py-3">
							<CardTitle className="text-2xl">Common Questions</CardTitle>
							<CardDescription className="text-pink-100">
								Find answers to the most frequently asked questions about our
								service.
							</CardDescription>
						</CardHeader>
						<CardContent className="p-0">
							<Accordion type="single" collapsible className="w-full">
								{faqs.map((faq) => (
									<AccordionItem
										key={faq.id}
										value={faq.id}
										className="border-b last:border-b-0"
									>
										<AccordionTrigger className="px-6 py-4 hover:bg-gray-50 text-left">
											<div className="flex items-center gap-3">
												<div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center text-white">
													{faq.icon}
												</div>
												<span className="font-medium">{faq.question}</span>
											</div>
										</AccordionTrigger>
										<AccordionContent className="px-6 pb-6 pt-2">
											<div className="ml-11">{faq.answer}</div>
										</AccordionContent>
									</AccordionItem>
								))}
							</Accordion>
						</CardContent>
					</Card>

					{/* Contact Support */}
					<Card className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
						<CardContent className="p-6 text-center">
							<HelpCircle className="w-12 h-12 text-blue-600 mx-auto mb-4" />
							<h3 className="text-xl font-semibold text-gray-900 mb-2">
								Still have questions?
							</h3>
							<p className="text-gray-600 mb-4">
								Can't find what you're looking for? Our support team is here to
								help.
							</p>
							<div className="flex flex-col sm:flex-row gap-4 justify-center">
								<a
									href="mailto:support@example.com"
									className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
								>
									Contact Support
								</a>
								<a
									href="/browse"
									className="inline-flex items-center justify-center px-6 py-3 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
								>
									Browse Designs
								</a>
							</div>
						</CardContent>
					</Card>
				</div>
			</div>
		</div>
	);
}
