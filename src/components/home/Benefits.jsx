// sections/Benefits.jsx
import React from "react";
import {
	Truck,
	Shield,
	RefreshCw,
	Headphones,
	CreditCard,
	Globe,
	ArrowRight,
} from "lucide-react";
import Link from "next/link";

const Benefits = () => {
	const benefits = [
		{
			icon: <Truck className="h-12 w-12" />,
			title: "Free Shipping",
			description: "Free delivery on orders over $50",
		},
		{
			icon: <Shield className="h-12 w-12" />,
			title: "Secure Payment",
			description: "100% secure and encrypted payments",
		},
		{
			icon: <RefreshCw className="h-12 w-12" />,
			title: "Easy Returns",
			description: "30-day return policy, no questions asked",
		},
		{
			icon: <Headphones className="h-12 w-12" />,
			title: "24/7 Support",
			description: "Round-the-clock customer service",
		},
		{
			icon: <CreditCard className="h-12 w-12" />,
			title: "Flexible Payments",
			description: "Pay with credit card, PayPal, or crypto",
		},
		{
			icon: <Globe className="h-12 w-12" />,
			title: "Global Shipping",
			description: "We ship to over 100 countries",
		},
	];

	return (
		<section className="py-16 bg-gray-50">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="text-center mb-12">
					<h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
						Why Shop With Us
					</h2>
					<p className="text-xl text-gray-600 max-w-3xl mx-auto">
						Experience premium shopping with our exclusive benefits
					</p>
				</div>

				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
					{benefits.map((benefit, index) => (
						<div
							key={index}
							className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow"
						>
							<div className="text-blue-600 mb-6">{benefit.icon}</div>
							<h3 className="text-xl font-semibold text-gray-900 mb-3">
								{benefit.title}
							</h3>
							<p className="text-gray-600">{benefit.description}</p>
						</div>
					))}
				</div>

				<div className="mt-12 rounded-2xl text-black p-8 text-center border border-gray-300 shadow-md">
					<h3 className="text-2xl font-bold text-white mb-4">
						Join Our Loyalty Program
					</h3>
					<p className=" mb-6">
						Earn points on every purchase and redeem for exclusive rewards
					</p>
					<Link
						href="/login"
						className="inline-flex items-center bg-black text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
					>
						Sign Up Free
						<ArrowRight className="ml-2 h-5 w-5" />
					</Link>
				</div>
			</div>
		</section>
	);
};

export default Benefits;
