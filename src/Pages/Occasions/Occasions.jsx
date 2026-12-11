import { useState } from "react";
import Navbar from "../../Components/Navbar/Navbar";
import Footer from "../../Components/Footer/Footer";
import "./Occasions.css";
import giftbox from "../../assets/gift-box.jpg";
import giftbag from "../../assets/gift-bag.jpg";

const OCCASIONS = [
	"Birthday",
	"Anniversary",
	"Congratulations",
	"Thank You",
	"Get Well Soon",
];

const DESSERT_PRICE = 7.69;

// Desserts plus packaging: $1.50 for 1 or 2 desserts, $2.50 for more.
const calculatePrice = (count) =>
	count * DESSERT_PRICE + (count === 1 || count === 2 ? 1.5 : 2.5);

const GIFTS = [
	{
		id: "box",
		title: "Gift box",
		image: giftbox,
		alt: "Heaven in a Jar gift box",
		description:
			"A gift box for the occasion of your choice. Pick up to 5 desserts you would like.",
		counts: [1, 4, 5],
		defaultCount: 4,
	},
	{
		id: "bag",
		title: "Gift bag",
		image: giftbag,
		alt: "Heaven in a Jar gift bag",
		description:
			"A gift bag for the occasion of your choice. Pick the 2 desserts you would like.",
		counts: [2],
		defaultCount: 2,
	},
];

const GiftCard = ({ gift, flip }) => {
	const [count, setCount] = useState(gift.defaultCount);
	const [occasion, setOccasion] = useState(OCCASIONS[0]);

	return (
		<article className={`gift ${flip ? "gift--flip" : ""}`}>
			<div className="gift-media">
				<img src={gift.image} alt={gift.alt} loading="lazy" />
			</div>
			<div className="gift-body">
				<h2>{gift.title}</h2>
				<p className="gift-desc">{gift.description}</p>

				<div className="field">
					<label htmlFor={`${gift.id}-occasion`}>Occasion</label>
					<select
						id={`${gift.id}-occasion`}
						className="input"
						value={occasion}
						onChange={(e) => setOccasion(e.target.value)}
					>
						{OCCASIONS.map((o) => (
							<option key={o}>{o}</option>
						))}
					</select>
				</div>

				<div className="field">
					<label htmlFor={`${gift.id}-count`}>Number of desserts</label>
					<select
						id={`${gift.id}-count`}
						className="input"
						value={count}
						onChange={(e) => setCount(parseInt(e.target.value, 10))}
						disabled={gift.counts.length === 1}
					>
						{gift.counts.map((n) => (
							<option key={n} value={n}>
								{n}
							</option>
						))}
					</select>
				</div>

				<div className="gift-total">
					<span>Total</span>
					<b>${calculatePrice(count).toFixed(2)}</b>
				</div>
				<button type="button" className="btn btn--block">
					Add to cart
				</button>
			</div>
		</article>
	);
};

const Occasions = () => {
	return (
		<div className="page gifts-page">
			<Navbar />
			<header className="page-hero">
				<h1>Gift giving</h1>
				<p>
					Send a little heaven for birthdays, anniversaries, thank yous and
					everything in between. Choose a box or a bag, then pick the
					desserts.
				</p>
				<p className="notice">
					Online ordering is currently unavailable, sorry for the
					inconvenience.
				</p>
			</header>

			<main className="wrap gifts-main">
				{GIFTS.map((gift, i) => (
					<GiftCard key={gift.id} gift={gift} flip={i % 2 === 1} />
				))}
			</main>
			<Footer />
		</div>
	);
};

export default Occasions;
