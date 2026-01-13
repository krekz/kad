function LoadingUserCards() {
	return (
		<div className="lg:max-w-7xl mx-auto min-h-screen flex items-center justify-center px-4">
			<div className="flex flex-col items-center space-y-4">
				<div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />
				<p className="text-lg font-medium">Loading your cards...</p>
			</div>
		</div>
	);
}

export default LoadingUserCards;
