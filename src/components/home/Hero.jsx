import Link from "next/link";
import React from "react";

const Hero = () => {
	return (
		<div>
			<section className="relative w-full h-[85vh] bg-[#fdfdfd] flex items-center overflow-hidden">
				<div className="container mx-auto px-6 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
					{/* Left Content */}
					<div className="z-10 order-2 lg:order-1">
						<div className="flex items-center gap-3 mb-6">
							<span className="w-8 h-[1px] bg-black"></span>
							<span className="text-[11px] font-bold uppercase tracking-[0.4em] text-zinc-500">
								Season 2026 Collection
							</span>
						</div>
						<h1 className="text-4xl lg:text-5xl font-black uppercase tracking-tighter leading-tight mb-8">
							Define Your <br />
							<span className="text-zinc-400 italic font-light">
								Minimal
							</span>{" "}
							Aesthetic.
						</h1>
						<p className="text-zinc-600 text-sm md:text-base max-w-md leading-relaxed mb-10">
							We believe every product has its own story to tell. Our curated
							collection is designed to make your daily life more refined and
							meaningful.
						</p>
						<div className="flex flex-wrap gap-5">
							<Link href="/items">
								<button className="bg-black text-white px-10 py-4 text-[11px] font-bold uppercase tracking-widest hover:bg-zinc-800 transition-all duration-300 shadow-lg">
									Shop Now
								</button>
							</Link>
							<button className="border border-zinc-200 px-10 py-4 text-[11px] font-bold uppercase tracking-widest hover:border-black transition-all">
								View Lookbook
							</button>
						</div>
					</div>

					{/* Right Image Container */}
					<div className="relative order-1 lg:order-2">
						<div className="relative aspect-[4/5] w-full max-w-[500px] mx-auto overflow-hidden shadow-2xl">
							<img
								src="https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1000"
								alt="Premium Product"
								className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
							/>
						</div>
						{/* Floating Detail Box */}
						<div className="absolute -bottom-6 -left-6 bg-white p-6 shadow-xl hidden md:block border">
							<p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-1">
								New Release
							</p>
							<p className="text-sm font-black uppercase">Urban Series 0.1</p>
						</div>
					</div>
				</div>
			</section>
		</div>
	);
};

export default Hero;
