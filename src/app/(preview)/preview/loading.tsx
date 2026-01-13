function loading() {
	return (
		<div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
			<div className="flex flex-col items-center space-y-6">
				{/* Custom Elegant Loading Icon */}
				<div className="relative">
					{/* Outer rotating ring */}
					<div className="w-20 h-20 border-2 border-gray-200 rounded-full animate-spin">
						<div className="absolute top-0 left-0 w-4 h-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transform -translate-x-1 -translate-y-1"></div>
					</div>

					{/* Inner pulsing dot */}
					<div className="absolute inset-0 flex items-center justify-center">
						<div className="w-3 h-3 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-pulse"></div>
					</div>

					{/* Decorative rings */}
					<div className="absolute inset-0 w-20 h-20 border border-gray-300 rounded-full opacity-30 animate-ping"></div>
				</div>

				{/* Elegant text */}
				<div className="text-center space-y-2">
					<p className="text-xl font-light text-gray-700 tracking-wide">
						Loading preview
					</p>
					<div className="flex space-x-1 justify-center">
						<div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
						<div
							className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"
							style={{ animationDelay: "0.1s" }}
						></div>
						<div
							className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"
							style={{ animationDelay: "0.2s" }}
						></div>
					</div>
				</div>
			</div>
		</div>
	);
}

export default loading;
