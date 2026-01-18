"use client";
import {useRouter} from "next/navigation";
import React, {useState} from "react";
import {toast} from "react-toastify";

const Login = () => {
	const router = useRouter();
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [loading, setLoading] = useState(false);
	const handleLogin = e => {
		e.preventDefault();
		setLoading(true);

		// ১. হার্ডকোডেড চেক (এখানে ইমেইল এবং পাসওয়ার্ড দুইটাই সঠিক হতে হবে)
		if (email === "user@gmail.com" && password === "123456") {
			document.cookie = "auth=true; path=/";
			toast.success("Login Successful!");

			// রিডাইরেক্ট করার আগে সামান্য সময় দিন যেন টোস্ট মেসেজটা দেখা যায়
			setTimeout(() => {
				window.location.href = "/items";
			});
		}
		// ২. যদি ইমেইল অথবা পাসওয়ার্ড যেকোনো একটি ভুল হয় (এখানে else ব্যবহার করা ভালো)
		else {
			toast.error("Invalid Credentials!");
			setLoading(false);
		}
	};
	return (
		<div className="flex items-center justify-center min-h-[80vh] px-6 bg-white">
			<div className="w-full max-w-sm">
				<div className="mb-12 text-center">
					<h2 className="text-3xl font-black uppercase tracking-tighter text-black">
						Welcome Back
					</h2>
					<p className="text-zinc-400 text-[10px] uppercase tracking-[0.3em] mt-3">
						Please enter your details
					</p>
				</div>

				<form className="space-y-8" onSubmit={handleLogin}>
					<div className="space-y-6">
						<div className="group">
							<label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 group-focus-within:text-black transition-colors">
								Email
							</label>
							<input
								type="email"
								required
								value={email}
								onChange={e => setEmail(e.target.value)}
								className="w-full border-b border-zinc-200 py-3 focus:border-black focus:outline-none transition-all text-sm placeholder:text-zinc-300 bg-transparent"
								placeholder="email@example.com"
							/>
						</div>

						<div className="group">
							<label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 group-focus-within:text-black transition-colors">
								Password
							</label>
							<input
								type="password"
								required
								value={password}
								onChange={e => setPassword(e.target.value)}
								className="w-full border-b border-zinc-200 py-3 focus:border-black focus:outline-none transition-all text-sm placeholder:text-zinc-300 bg-transparent"
								placeholder="••••••••"
							/>
						</div>
					</div>

					<button
						type="submit"
						disabled={loading}
						className={`w-full py-4 font-bold uppercase tracking-widest text-[10px] transition-all flex items-center justify-center gap-3 ${
							loading
								? "bg-zinc-400 cursor-not-allowed"
								: "bg-black text-white hover:bg-zinc-800"
						}`}
					>
						{loading ? (
							<>
								<div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
								<span>Processing...</span>
							</>
						) : (
							"Sign In"
						)}
					</button>
				</form>

				{/* নিচের লিঙ্ক */}
				<div className="mt-10 text-center">
					<button className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 hover:text-black transition-colors border-b border-transparent hover:border-black pb-1">
						Forgot Password?
					</button>
				</div>
			</div>
		</div>
	);
};

export default Login;
