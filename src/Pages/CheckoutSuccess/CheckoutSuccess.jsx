import { useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../Components/Navbar/Navbar";
import Footer from "../../Components/Footer/Footer";
import "./CheckoutSuccess.css";

const CheckoutSuccess = () => {
	useEffect(() => {
		// Clear the cart after successful payment
		localStorage.removeItem("cart");
	}, []);

	return (
		<div className="page checkout-page">
			<Navbar />
			<main className="wrap checkout-main">
				<section className="checkout-card">
					<h1>Thank you for your order!</h1>
					<p>Your payment was successful.</p>
					<p>We&apos;ll process your order right away!</p>
					<Link to="/" className="btn">
						Continue shopping
					</Link>
				</section>
			</main>
			<Footer />
		</div>
	);
};

export default CheckoutSuccess;
