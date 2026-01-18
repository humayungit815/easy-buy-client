"use client";

// sections/Newsletter.jsx
import React from "react";
import {Mail, Gift} from "lucide-react";

const Newsletter = () => {
	const [email, setEmail] = React.useState("");

	const handleSubmit = e => {
		e.preventDefault();
		// Handle newsletter subscription
		console.log("Subscribed:", email);
		setEmail("");
	};

	return (
		<section className="py-16 bg-white">
			<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 md:p-12 text-center">
					<div className="inline-flex items-center justify-center p-3 bg-blue-100 rounded-full mb-6">
						<Mail className="h-8 w-8 text-black" />
					</div>
					<h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
						Stay Updated
					</h2>
					<p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
						Subscribe to our newsletter and get 15% off your first order, plus
						exclusive deals and updates.
					</p>

					<form
						onSubmit={handleSubmit}
						className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
					>
						<div className="flex-1">
							<input
								type="email"
								value={email}
								onChange={e => setEmail(e.target.value)}
								placeholder="Enter your email address"
								className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
								required
							/>
						</div>
						<button
							type="submit"
							className="bg-black text-white px-6 py-3 rounded-lg font-semibold transition flex items-center justify-center"
						>
							<Gift className="mr-2 h-5 w-5" />
							Subscribe
						</button>
					</form>

					<p className="text-sm text-gray-500 mt-4">
						By subscribing, you agree to our Privacy Policy
					</p>
				</div>
			</div>
		</section>
	);
};

export default Newsletter;
