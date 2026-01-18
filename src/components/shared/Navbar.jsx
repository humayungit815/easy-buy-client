"use client";

import {useState, useEffect} from "react";
import Link from "next/link";

const Navbar = () => {
	const [isScrolled, setIsScrolled] = useState(false);
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	// স্ক্রল করলে শ্যাডো বা বর্ডার দেওয়ার জন্য
	useEffect(() => {
		const handleScroll = () => {
			setIsScrolled(window.scrollY > 20);
		};
		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	const navLinks = [
		{name: "Home", href: "/"},
		{name: "Items", href: "/items"},
		{name: "Add Item", href: "/add-item"},
	];

	return (
		<nav
			className={`fixed top-0 w-full z-50 transition-all duration-300 ${
				isScrolled
					? "bg-white/80 backdrop-blur-md border-b border-zinc-200 py-3"
					: "bg-white py-5 border-b border-zinc-200"
			}`}
		>
			<div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
				{/* লোগো: বোল্ড এবং মিনিমাল */}
				<Link
					href="/"
					className="text-2xl font-black tracking-tighter uppercase"
				>
					EASY<span className="text-zinc-400">BUY.</span>
				</Link>

				{/* ডেস্কটপ মেনু */}
				<div className="hidden md:flex items-center space-x-10">
					{navLinks.map(link => (
						<Link
							key={link.name}
							href={link.href}
							className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-600 hover:text-black transition-colors"
						>
							{link.name}
						</Link>
					))}

					{/* লগইন বাটন: ব্ল্যাক থিম */}
					<Link
						href="/login"
						className="bg-black text-white px-6 py-2.5 text-xs font-bold uppercase tracking-widest hover:bg-zinc-800 transition-all active:scale-95"
					>
						Login
					</Link>
				</div>

				{/* মোবাইল মেনু বাটন */}
				<button
					className="md:hidden text-black"
					onClick={() => setIsMenuOpen(!isMenuOpen)}
				>
					<svg
						className="w-6 h-6"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
					>
						{isMenuOpen ? (
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth={2}
								d="M6 18L18 6M6 6l12 12"
							/>
						) : (
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth={2}
								d="M4 6h16M12 12h8m-8 6h8"
							/>
						)}
					</svg>
				</button>
			</div>

			{/* মোবাইল ড্রপডাউন মেনু */}
			<div
				className={`md:hidden absolute w-full bg-white border-b border-zinc-200 transition-all duration-300 overflow-hidden ${
					isMenuOpen ? "max-h-64 opacity-100 py-6" : "max-h-0 opacity-0 py-0"
				}`}
			>
				<div className="flex flex-col space-y-4 px-6">
					{navLinks.map(link => (
						<Link
							key={link.name}
							href={link.href}
							onClick={() => setIsMenuOpen(false)}
							className="text-xs font-bold uppercase tracking-widest text-zinc-600"
						>
							{link.name}
						</Link>
					))}
					<Link
						href="/login"
						onClick={() => setIsMenuOpen(false)}
						className="bg-black text-white text-center py-3 text-xs font-bold uppercase tracking-widest"
					>
						Login
					</Link>
				</div>
			</div>
		</nav>
	);
};

export default Navbar;
