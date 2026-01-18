import Benefits from "@/components/home/Benefits";
import Deals from "@/components/home/Deals";
import Featured from "@/components/home/Featured";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import Hero from "@/components/home/Hero";
import Newsletter from "@/components/home/NewsLetter";
import React from "react";

const Home = () => {
	return (
		<div>
			<Hero></Hero>
			<FeaturedProducts></FeaturedProducts>
			<Featured></Featured>
			<Deals></Deals>
			<Benefits></Benefits>
			<Newsletter></Newsletter>
		</div>
	);
};

export default Home;
