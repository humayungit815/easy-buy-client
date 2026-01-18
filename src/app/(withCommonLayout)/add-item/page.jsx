"use client";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import React from "react";
import {useForm} from "react-hook-form";
import {toast} from "react-toastify";

const AddItem = () => {
	const {
		register,
		handleSubmit,
		reset,
		formState: {errors},
	} = useForm();

	const axiosSecure = useAxiosSecure();

	const onSubmit = async data => {
		try {
			const response = await axiosSecure.post("/add-item", data);
			if (response.data.insertedId || response.status === 200) {
				toast.success("Product Added Successfully");
				reset();
			}
		} catch (error) {
			toast.error("Failed to add product");
		}
	};
	const inputClass =
		"w-full border bg-white border-zinc-200 px-4 py-3 text-xs tracking-widest focus:border-gray-400 rounded-xl shadow-xs outline-none transition-all placeholder:text-zinc-200 placeholder:text-zinc-300";
	return (
		<div className="min-h-screen bg-white flex items-center justify-center py-20 px-6">
			<div className="w-full max-w-2xl bg-slate-50 border border-zinc-100 p-8 md:p-16 shadow-[0_20px_50px_rgba(0,0,0,0.02)]">
				{/* Form Header */}
				<div className="text-center mb-12">
					<h1 className="text-3xl font-black uppercase tracking-tighter text-black mb-2">
						New Inventory
					</h1>
					<p className="text-[10px] text-zinc-400 font-bold uppercase tracking-[0.3em]">
						Add product details below
					</p>
				</div>

				<form className="space-y-8" onSubmit={handleSubmit(onSubmit)}>
					{/* Row 1: Name and Price */}
					<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
						<div className="flex flex-col gap-2">
							<label className="text-[10px] font-black uppercase tracking-widest text-zinc-500">
								Product Name
							</label>
							<input
								type="text"
								{...register("productName", {required: true})}
								placeholder="E.G. MINIMALIST CHAIR"
								className={inputClass}
							/>
							{errors.productName && (
								<span className="text-xs text-red-500 font-medium">
									Product Name is Required
								</span>
							)}
						</div>
						<div className="flex flex-col gap-2">
							<label className="text-[10px] font-black uppercase tracking-widest text-zinc-500">
								Price (BDT)
							</label>
							<input
								type="number"
								{...register("productPrice", {required: true})}
								placeholder="00.00"
								className={inputClass}
							/>
							{errors.productPrice && (
								<span className="text-xs text-red-500 font-medium">
									Product Price is Required
								</span>
							)}
						</div>
					</div>

					{/* Row 2: Category */}
					<div className="flex flex-col gap-2">
						<label className="text-[10px] font-black uppercase tracking-widest text-zinc-500">
							Category
						</label>
						<select
							className={inputClass}
							{...register("productCategory", {required: true})}
						>
							<option value="">Select Category</option>
							<option value="Furniture">Furniture</option>
							<option value="Electronics">Electronics</option>
							<option value="Accessories">Accessories</option>
						</select>
						{errors.productCategory && (
							<span className="text-xs text-red-500 font-medium">
								Select an Category
							</span>
						)}
					</div>

					{/* Row 3: Image URL */}
					<div className="flex flex-col gap-2">
						<label className="text-[10px] font-black uppercase tracking-widest text-zinc-500">
							Image Link (URL)
						</label>
						<input
							type="url"
							{...register("productImage", {required: true})}
							placeholder="HTTPS://IMAGES.UNSPLASH.COM/..."
							className={inputClass}
						/>
						{errors.productImage && (
							<span className="text-xs text-red-500 font-medium">
								Product Image is required
							</span>
						)}
					</div>

					{/* Row 4: Description */}
					<div className="flex flex-col gap-2">
						<label className="text-[10px] font-black uppercase tracking-widest text-zinc-500">
							Product Description
						</label>
						<textarea
							rows="4"
							{...register("productDescription", {required: true})}
							placeholder="ENTER PRODUCT STORY..."
							className={inputClass}
						/>
						{errors.productDescription && (
							<span className="text-xs text-red-500 font-medium">
								Product Description is required
							</span>
						)}
					</div>

					{/* Action Button */}
					<div className="pt-4">
						<button
							type="submit"
							className="w-full bg-black text-white py-5 text-[10px] font-black uppercase tracking-[0.4em] hover:bg-zinc-800 transition-all duration-300 shadow-xl rounded-xl"
						>
							Confirm and Publish
						</button>
					</div>
				</form>
			</div>
		</div>
	);
};

export default AddItem;
