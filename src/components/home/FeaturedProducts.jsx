// sections/FeaturedProducts.jsx
import React from "react";
import {Star, ShoppingCart, Heart, ArrowRight} from "lucide-react";
import Link from "next/link";

const FeaturedProducts = () => {
	const products = [
		{
			id: 1,
			name: "Bluetooth Headphones",
			category: "Electronics",
			price: 89.99,
			originalPrice: 129.99,
			rating: 4.5,
			reviews: 1243,
			image:
				"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
			badge: "Best Seller",
		},
		{
			id: 2,
			name: "Premium Leather Jacket",
			category: "Fashion",
			price: 149.99,
			originalPrice: 199.99,
			rating: 4.8,
			reviews: 892,
			image:
				"https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
			badge: "25% Off",
		},
		{
			id: 3,
			name: "Smart Watch Series 5",
			category: "Electronics",
			price: 299.99,
			originalPrice: 399.99,
			rating: 4.7,
			reviews: 2156,
			image:
				"https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
			badge: "New",
		},
		{
			id: 4,
			name: "Organic Skincare Set",
			category: "Beauty",
			price: 59.99,
			originalPrice: 79.99,
			rating: 4.9,
			reviews: 567,
			image:
				"https://images.unsplash.com/photo-1556228578-9c360e1d03d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
			badge: "Limited",
		},
	];

	return (
		<section id="featured" className="py-16 bg-gray-50">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="flex justify-between items-center mb-12">
					<div>
						<h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
							Featured Products
						</h2>
						<p className="text-xl text-gray-600">Trending items this week</p>
					</div>
					<Link
						href="/items"
						className="text-black hover:text-gray-500 font-semibold flex items-center"
					>
						View All Products
						<ArrowRight className="ml-2 h-5 w-5" />
					</Link>
				</div>

				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
					{products.map(product => (
						<div
							key={product.id}
							className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-shadow duration-300 group"
						>
							{/* Product Image */}
							<div className="relative overflow-hidden rounded-t-xl">
								<img
									src={product.image}
									alt={product.name}
									className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
								/>
								{product.badge && (
									<div className="absolute top-3 left-3">
										<span className="bg-black text-white px-3 py-1 rounded-full text-xs font-semibold">
											{product.badge}
										</span>
									</div>
								)}
								<button className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:bg-red-50 hover:text-red-500 transition">
									<Heart className="h-5 w-5" />
								</button>
							</div>

							{/* Product Info */}
							<div className="p-6">
								<p className="text-sm text-gray-500 mb-1">{product.category}</p>
								<h3 className="text-lg font-semibold text-gray-900 mb-2 ">
									{product.name}
								</h3>

								{/* Rating */}
								<div className="flex items-center mb-3">
									<div className="flex">
										{[...Array(5)].map((_, i) => (
											<Star
												key={i}
												className={`h-4 w-4 ${i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-gray-300"}`}
											/>
										))}
									</div>
									<span className="ml-2 text-sm text-gray-600">
										{product.rating} ({product.reviews})
									</span>
								</div>

								{/* Price */}
								<div className="flex items-center justify-between">
									<div>
										<span className="text-2xl font-bold text-gray-900">
											${product.price.toFixed(2)}
										</span>
										{product.originalPrice && (
											<span className="ml-2 text-sm text-gray-500 line-through">
												${product.originalPrice.toFixed(2)}
											</span>
										)}
									</div>
								</div>
								<div className="mt-4">
									<button className="bg-black text-white w-full py-2 rounded-lg">
										View Details
									</button>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

export default FeaturedProducts;
