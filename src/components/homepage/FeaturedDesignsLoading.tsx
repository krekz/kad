export default function FeaturedDesignsLoading() {
	return (
		<section className="py-10 px-4 bg-gradient-to-br from-rose-50/30 via-white to-pink-50/20">
			<div className="mx-auto max-w-7xl">
				{/* Header Skeleton */}
				<div className="flex items-center justify-between mb-12">
					<div>
						<div className="h-10 w-80 bg-gray-200 rounded-lg animate-pulse mb-4"></div>
						<div className="h-6 w-96 bg-gray-200 rounded-lg animate-pulse"></div>
					</div>
					<div className="hidden md:block h-10 w-40 bg-gray-200 rounded-lg animate-pulse"></div>
				</div>

				{/* Design Cards Skeleton Grid */}
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
					{[1, 2, 3, 4].map((i) => (
						<div
							key={i}
							className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden"
						>
							{/* Image Skeleton */}
							<div className="aspect-[4/3] bg-gray-200 animate-pulse"></div>

							{/* Content Skeleton */}
							<div className="p-6">
								<div className="flex items-center justify-between mb-3">
									<div className="h-6 w-32 bg-gray-200 rounded animate-pulse"></div>
									<div className="h-5 w-16 bg-gray-200 rounded-full animate-pulse"></div>
								</div>

								<div className="flex items-center justify-between">
									<div className="h-4 w-20 bg-gray-200 rounded animate-pulse"></div>
									<div className="h-8 w-16 bg-gray-200 rounded animate-pulse"></div>
								</div>
							</div>
						</div>
					))}
				</div>

				{/* Mobile Button Skeleton */}
				<div className="flex justify-center mt-12 md:hidden">
					<div className="h-12 w-48 bg-gray-200 rounded-lg animate-pulse"></div>
				</div>
			</div>
		</section>
	);
}
