"use client";
import React, {useEffect, useState} from "react";
import {useParams} from "next/navigation";
import useAxiosSecure from "@/hooks/useAxiosSecure";

const ItemDetails = () => {
	const {id} = useParams();
	const axiosSecure = useAxiosSecure();
	const [item, setItem] = useState(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const fetchSingleItem = async () => {
			try {
				const response = await axiosSecure.get(`/item/${id}`);
				setItem(response.data);
				setLoading(false);
			} catch (error) {
				console.error("Error fetching details:", error);
				setLoading(false);
			}
		};
		if (id) fetchSingleItem();
	}, [id, axiosSecure]);

	if (loading) return <p className="text-center py-20">Loading details...</p>;
	if (!item) return <p className="text-center py-20">Item not found!</p>;

	return (
		<div className="max-w-4xl mx-auto p-10">
			<div className="grid grid-cols-1 md:grid-cols-2 gap-10">
				<img
					src={item.productImage}
					alt={item.productName}
					className="rounded-2xl w-full"
				/>
				<div>
					<h1 className="text-3xl font-bold uppercase">{item.productName}</h1>
					<p className="text-zinc-500 mt-2">{item.productCategory}</p>
					<p className="mt-6 text-xl font-black">{item.productPrice} BDT</p>
					<p className="mt-4 text-zinc-600 leading-relaxed">
						{item.productDescription}
					</p>
					<button className="mt-8 bg-black text-white px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest">
						Add to Cart
					</button>
				</div>
			</div>
		</div>
	);
};

export default ItemDetails;
