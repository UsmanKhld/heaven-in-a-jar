import React from "react";
import Navbar from "../../Components/Navbar/Navbar";
import FlavorStage from "../../Components/FlavorStage/FlavorStage";
import Spotlight from "../../Components/Spotlight/Spotlight";
import { HomeAbout } from "../../Components/HomeAbout/HomeAbout";
import StoreMap from "../../Components/StoreMap/StoreMap";
import Footer from "../../Components/Footer/Footer";
import "./Home.css";

const Home = () => {
	return (
		<div className="home">
			<Navbar variant="overlay" />
			<main>
				<FlavorStage />
				<Spotlight />
				<HomeAbout />
				<StoreMap />
			</main>
			<Footer />
		</div>
	);
};

export default Home;
