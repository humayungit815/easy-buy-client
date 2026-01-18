// sections/Deals.jsx
import React from "react";
import {Clock, Tag, Zap} from "lucide-react";
import Link from "next/link";

const Deals = () => {
	const deals = [
		{
			title: "Flash Sale",
			description: "Up to 50% off on electronics",
			timeLeft: "12:34:56",
			discount: "50% OFF",
			
		},
		{
			title: "Weekend Special",
			description: "Buy 1 Get 1 Free on fashion",
			timeLeft: "24:00:00",
			discount: "BOGO",
			
		},
		{
			title: "New User Offer",
			description: "20% off on first purchase",
			timeLeft: "48:00:00",
			discount: "20% OFF",
			
		},
	];

	return (
		<section className="py-16 bg-white">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="text-center mb-12">
					<div className="inline-flex items-center justify-center p-2 bg-yellow-100 rounded-full mb-4">
						<Zap className="h-8 w-8 text-yellow-600" />
					</div>
					<h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
						Hot Deals & Offers
					</h2>
					<p className="text-xl text-gray-600 max-w-3xl mx-auto">
						Limited time offers you don&apos;t want to miss
					</p>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
					{deals.map((deal, index) => (
						<div
							key={index}
							className={`${deal.bgColor} rounded-2xl p-8 text-black shadow-xl`}
						>
							<div className="flex justify-between items-start mb-6">
								<div>
									<h3 className="text-2xl font-bold mb-2">{deal.title}</h3>
									<p className="text-white/90">{deal.description}</p>
								</div>
								<div className="bg-white/20 px-3 py-1 rounded-full">
									<Tag className="h-5 w-5" />
								</div>
							</div>

							<div className="mb-6">
								<div className="flex items-center space-x-2 mb-2">
									<Clock className="h-5 w-5" />
									<span className="text-sm">Time Left:</span>
								</div>
								<div className="flex space-x-2">
									{deal.timeLeft.split(":").map((unit, idx) => (
										<div
											key={idx}
											className="bg-black/20 px-3 py-2 rounded-lg text-center"
										>
											<div className="text-2xl font-bold">{unit}</div>
											<div className="text-xs uppercase opacity-80">
												{["HRS", "MIN", "SEC"][idx]}
											</div>
										</div>
									))}
								</div>
							</div>

							<div className="flex justify-between items-center">
								<span className="text-4xl font-bold">{deal.discount}</span>
								<Link
									href="/items"
									className="bg-white text-gray-900 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition"
								>
									Shop Now
								</Link>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

export default Deals;
