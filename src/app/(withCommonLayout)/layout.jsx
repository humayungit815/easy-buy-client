import Footer from "@/components/shared/Footer";
import Navbar from "@/components/shared/Navbar";
import React from "react";
import {ToastContainer} from "react-toastify";

const layout = ({children}) => {
	return (
		<div className="pt-20">
			<Navbar></Navbar>
			<div className="min-h-[90vh]">
				{children}
				<ToastContainer></ToastContainer>
			</div>
			<Footer></Footer>
		</div>
	);
};

export default layout;
