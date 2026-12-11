import { useEffect, useState } from "react";
import { HiX } from "react-icons/hi";
import Navbar from "../../Components/Navbar/Navbar";
import Footer from "../../Components/Footer/Footer";
import "./Catering.css";

import cups2oz from "../../assets/catering/2oz-cups.jpg";
import cups3oz from "../../assets/catering/3oz-cups.png";
import foilTray from "../../assets/catering/foiltray.jpg";

const OPTIONS = [
	{
		name: "3 oz dessert cups",
		image: cups3oz,
		price: "$3.79",
		unit: "each",
		detail: "Minimum order 24",
		description:
			"A more generous portion that still lets guests try several flavors. Perfect for weddings and larger events.",
	},
	{
		name: "2 oz dessert cups",
		image: cups2oz,
		price: "$2.50",
		unit: "each",
		detail: "Minimum order 24",
		description:
			"Made for sampling. Ideal for cocktail parties and events where guests want a little bit of everything.",
	},
	{
		name: "Signature foil tray",
		image: foilTray,
		price: "$55",
		unit: "per tray",
		detail: "110 oz, serves 25 to 30",
		description:
			"A selection of our most popular desserts, ready to set out at any gathering.",
	},
];

const Catering = () => {
	const [showContact, setShowContact] = useState(false);

	useEffect(() => {
		if (!showContact) return;
		const onKey = (e) => {
			if (e.key === "Escape") setShowContact(false);
		};
		document.addEventListener("keydown", onKey);
		return () => document.removeEventListener("keydown", onKey);
	}, [showContact]);

	return (
		<div className="page catering-page">
			<Navbar />
			<header className="page-hero">
				<h1>Catering</h1>
				<p>
					Dessert cups, trays and big jars, perfect for events, parties and
					special occasions.
				</p>
			</header>

			<main className="wrap catering-main">
				<div className="cat-grid">
					{OPTIONS.map((o) => (
						<article key={o.name} className="cat-card">
							<div className="cat-media">
								<img src={o.image} alt={o.name} loading="lazy" />
							</div>
							<div className="cat-body">
								<h2>{o.name}</h2>
								<p>{o.description}</p>
								<div className="cat-foot">
									<span className="cat-price">
										<b>{o.price}</b> {o.unit}
									</span>
									<span className="cat-detail">{o.detail}</span>
								</div>
							</div>
						</article>
					))}
				</div>

				<section className="cat-contact">
					<div>
						<h2>Planning an event?</h2>
						<p>
							Tell us about your event and we will put together a custom
							quote and the perfect dessert spread.
						</p>
					</div>
					<button
						type="button"
						className="btn"
						onClick={() => setShowContact(true)}
					>
						Get in touch
					</button>
				</section>
			</main>

			{showContact && (
				<div className="dialog-overlay" onClick={() => setShowContact(false)}>
					<div
						className="dialog cat-dialog"
						role="dialog"
						aria-modal="true"
						aria-labelledby="cat-dialog-title"
						onClick={(e) => e.stopPropagation()}
					>
						<button
							type="button"
							className="dialog-close"
							onClick={() => setShowContact(false)}
							aria-label="Close"
						>
							<HiX />
						</button>
						<h2 id="cat-dialog-title">Contact us</h2>
						<p>Reach out and we will get back to you about your event.</p>
						<dl>
							<div>
								<dt>Email</dt>
								<dd>
									<a href="mailto:heaveninajardesserts@gmail.com">
										heaveninajardesserts@gmail.com
									</a>
								</dd>
							</div>
							<div>
								<dt>Phone</dt>
								<dd>
									<a href="tel:+18325327149">(832) 532-7149</a>
								</dd>
							</div>
						</dl>
					</div>
				</div>
			)}

			<Footer />
		</div>
	);
};

export default Catering;
