import { useEffect, useState } from "react";

export default function CountdownTimer({ targetDate }: { targetDate: Date }) {
	const [timeLeft, setTimeLeft] = useState({
		days: 0,
		hours: 0,
		minutes: 0,
		seconds: 0,
	});

	useEffect(() => {
		const calculateTimeLeft = () => {
			const difference = targetDate.getTime() - Date.now();

			if (difference > 0) {
				setTimeLeft({
					days: Math.floor(difference / (1000 * 60 * 60 * 24)),
					hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
					minutes: Math.floor((difference / 1000 / 60) % 60),
					seconds: Math.floor((difference / 1000) % 60),
				});
			}
		};

		calculateTimeLeft();
		const timer = setInterval(calculateTimeLeft, 1000);

		return () => clearInterval(timer);
	}, [targetDate]);

	return (
		<div className="flex justify-center gap-8">
			<TimeUnit value={timeLeft.days} label="Hari" />
			<TimeUnit value={timeLeft.hours} label="Jam" />
			<TimeUnit value={timeLeft.minutes} label="Minit" />
			<TimeUnit value={timeLeft.seconds} label="Saat" />
		</div>
	);
}

function TimeUnit({ value, label }: { value: number; label: string }) {
	return (
		<div className="text-center">
			<div className="relative">
				<span className="text-4xl font-bold block mb-1">
					{value.toString().padStart(2, "0")}
				</span>
				<div className="w-8 h-0.5 bg-current mx-auto mb-2 opacity-30" />
				<p className="text-xs uppercase tracking-widest font-medium opacity-70">
					{label}
				</p>
			</div>
		</div>
	);
}
