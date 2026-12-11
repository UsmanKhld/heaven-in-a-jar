import Navbar from "../../Components/Navbar/Navbar";
import Footer from "../../Components/Footer/Footer";
import "./About.css";
import hiajLogo from "../../assets/hiaj-logo.png";
import store from "../../assets/Store.jpg";
import giftBox from "../../assets/gift-box.jpg";
import giftBag from "../../assets/gift-bag.jpg";

const VALUES = [
	{
		title: "Quality",
		image: giftBox,
		text: "We never compromise on the quality of our ingredients or the care we put into every creation.",
	},
	{
		title: "Creativity",
		image: giftBag,
		text: "We constantly innovate to bring you unique and exciting dessert experiences.",
	},
];

const About = () => {
	return (
		<div className="page about-page">
			<Navbar />

			<header className="page-hero about-hero">
				<div>
					<h1>Our sweet story</h1>
					<p>
						A family-owned dessert shop in Sugar Land, Texas, layering every
						jar by hand.
					</p>
				</div>
				<img src={hiajLogo} alt="Heaven in a Jar logo" className="about-logo" />
			</header>

			<main className="wrap about-main">
				<section className="about-story">
					<img
						src={store}
						alt="Inside the Heaven in a Jar store"
						className="about-photo"
						loading="lazy"
					/>
					<div>
						<h2>Our journey</h2>
						<p>
							Founded in Sugar Land, TX, Heaven in a Jar began when Arshila
							Khalid, the owner, wanted to pursue her passion for making
							desserts. Thus, a family-owned dessert shop was born with a big
							dream. What started as a passion for creating the perfect dessert
							has grown into a beloved destination for sweet treats that bring
							joy to every occasion.
						</p>
					</div>
				</section>

				<section className="about-mission">
					<h2>Our mission</h2>
					<p>
						At Heaven in a Jar, we believe that every dessert should be a
						moment of pure bliss. We&apos;re committed to crafting exceptional
						treats using the finest ingredients, traditional recipes, and a
						touch of modern innovation. Our mission is to create unforgettable
						experiences, one sweet bite at a time.
					</p>
				</section>

				<section>
					<h2 className="section-title">Our values</h2>
					<div className="about-values">
						{VALUES.map((v) => (
							<article key={v.title} className="about-value">
								<img src={v.image} alt="" loading="lazy" />
								<div>
									<h3>{v.title}</h3>
									<p>{v.text}</p>
								</div>
							</article>
						))}
					</div>
				</section>
			</main>
			<Footer />
		</div>
	);
};

export default About;
