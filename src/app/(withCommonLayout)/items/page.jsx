"use client";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import Link from "next/link";
import React, {useEffect, useState} from "react";

const Items = () => {
	const axiosSecure = useAxiosSecure();
	const [items, setItems] = useState([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const fetchItems = async () => {
			try {
				const response = await axiosSecure.get("/items");
				setItems(
					Array.isArray(response.data)
						? response.data
						: response.data.items || [],
				);
				setLoading(false);
			} catch (error) {
				console.error("Error Fetching Items", error);
				setLoading(false);
			}
		};
		fetchItems();
	}, [axiosSecure]);
	if (loading) {
		return <p className="text-center py-10">Loading Inventory...</p>;
	}
	return (
		<div className="max-w-7xl mx-auto p-6">
			<h2 className="text-2xl font-bold mb-6">
				Current Inventory ({items.length})
			</h2>

			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
				{items?.map(item => (
					<div
						key={item._id}
						className="border p-4 rounded-xl shadow-sm bg-slate-50"
					>
						<img
							src={item.productImage}
							alt={item.productName}
							className="w-full h-40 object-cover rounded-lg mb-4"
						/>
						<h3 className="font-bold text-lg uppercase">{item.productName}</h3>
						<p className="text-zinc-500 text-sm mb-2">{item.productCategory}</p>
						<p className="text-zinc-500 text-sm mb-2">
							{item.productDescription}
						</p>
						<div className="flex justify-between items-center">
							<span className="font-black text-black">
								{item.productPrice} BDT
							</span>
							<Link href={`/items/${item._id}`}>
								<button className="text-[10px] bg-black text-white px-3 py-1 rounded uppercase">
									View Details
								</button>
							</Link>
						</div>
					</div>
				))}
			</div>

			{items?.length === 0 && (
				<p className="text-center text-zinc-400">No items found.</p>
			)}
		</div>
	);
};

export default Items;
