import Link from "next/link";

const Footer = () => {
	return (
		<footer className="bg-white border-t border-zinc-200 pt-16 pb-8">
			<div className="max-w-7xl mx-auto px-6">
				<div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
					{/* ১. ব্র্যান্ড ইনফো */}
					<div className="col-span-1 md:col-span-1">
						<Link
							href="/"
							className="text-xl font-black tracking-tighter uppercase"
						>
							EASY<span className="text-zinc-400">BUy.</span>
						</Link>
						<p className="mt-4 text-zinc-500 text-sm leading-relaxed">
							Delivering the finest essentials for your daily life, right to
							your doorstep. Quality is our primary promise.
						</p>
					</div>

					{/* ২. কুইক লিঙ্কস */}
					<div>
						<h4 className="text-xs font-bold uppercase tracking-[0.2em] mb-6">
							Explore
						</h4>
						<ul className="space-y-4 text-sm text-zinc-500">
							<li>
								<Link href="/" className="hover:text-black transition">
									Home
								</Link>
							</li>
							<li>
								<Link href="/items" className="hover:text-black transition">
									All Items
								</Link>
							</li>
							<li>
								<Link href="/add-item" className="hover:text-black transition">
									Sell an Item
								</Link>
							</li>
							<li>
								<Link href="/login" className="hover:text-black transition">
									My Account
								</Link>
							</li>
						</ul>
					</div>

					{/* ৩. কাস্টমার সাপোর্ট */}
					<div>
						<h4 className="text-xs font-bold uppercase tracking-[0.2em] mb-6">
							Support
						</h4>
						<ul className="space-y-4 text-sm text-zinc-500">
							<li>
								<Link href="#" className="hover:text-black transition">
									Shipping Policy
								</Link>
							</li>
							<li>
								<Link href="#" className="hover:text-black transition">
									Terms & Conditions
								</Link>
							</li>
							<li>
								<Link href="#" className="hover:text-black transition">
									Privacy Policy
								</Link>
							</li>
							<li>
								<Link href="#" className="hover:text-black transition">
									Contact Us
								</Link>
							</li>
						</ul>
					</div>

					{/* ৪. নিউজলেটার */}
					<div>
						<h4 className="text-xs font-bold uppercase tracking-[0.2em] mb-6">
							Newsletter
						</h4>
						<p className="text-sm text-zinc-500 mb-4">
							Stay connected. Subscribe for exclusive offers and new product
							updates.
						</p>
						<div className="flex border-b border-black pb-1">
							<input
								type="email"
								placeholder="EMAIL ADDRESS"
								className="bg-transparent text-xs w-full focus:outline-none uppercase tracking-widest"
							/>
							<button className="text-xs font-bold uppercase hover:text-zinc-500 transition">
								Join
							</button>
						</div>
					</div>
				</div>

				{/* নিচের অংশ: কপিরাইট এবং সোশ্যাল */}
				<div className="border-t border-zinc-100 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
					<p className="text-[10px] text-zinc-400 uppercase tracking-widest">
						© 2026 SwiftCart. Built with Next.js 15.
					</p>

					<div className="flex space-x-6">
						{/* সোশ্যাল আইকন জাস্ট টেক্সট হিসেবে রাখা হয়েছে ক্লিনিটি বজায় রাখতে */}
						<a
							href="#"
							className="text-[10px] font-bold uppercase tracking-widest hover:text-zinc-400"
						>
							Facebook
						</a>
						<a
							href="#"
							className="text-[10px] font-bold uppercase tracking-widest hover:text-zinc-400"
						>
							Instagram
						</a>
						<a
							href="#"
							className="text-[10px] font-bold uppercase tracking-widest hover:text-zinc-400"
						>
							Twitter
						</a>
					</div>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
