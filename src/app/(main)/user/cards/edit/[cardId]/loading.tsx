function LoadingCreatePage() {
	return (
		<div className="flex items-center justify-center min-h-screen">
			<div className="flex flex-col items-center space-y-4">
				<div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />
				<p className="text-lg font-medium text-gray-600">
					Loading card creator...
				</p>
			</div>
		</div>
	);
}

export default LoadingCreatePage;
