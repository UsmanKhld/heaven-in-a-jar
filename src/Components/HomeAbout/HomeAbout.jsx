import React from "react";
import "./homeAbout.css";
import store from "../../assets/Store.jpg";

const MAPS_URL =
	"https://www.google.com/maps/place/Heaven+In+a+Jar,+Desserts/@29.5933171,-95.6065593,20.25z/data=!4m6!3m5!1s0x8640e689a88b50d7:0x8e6660d5b8afacaa!8m2!3d29.5934001!4d-95.6062062!16s%2Fg%2F11f55nl3fn?entry=ttu&g_ep=EgoyMDI1MDMxOS4yIKXMDSoJLDEwMjExNDU1SAFQAw%3D%3D";

export const HomeAbout = () => {
	return (
		<section className="ha" aria-labelledby="ha-title">
			<div className="ha-inner">
				<img
					src={store}
					alt="Inside the Heaven in a Jar store in Sugar Land"
					className="ha-photo"
					loading="lazy"
				/>
				<div className="ha-text">
					<h2 id="ha-title">About us</h2>
					<p className="ha-lead">
						Heaven in a Jar is a local, family-owned dessert cafe in Sugar
						Land, serving sweet cravings since 2018.
					</p>
					<p>
						Every jar is layered by hand, made with love, care and attention
						to detail.
					</p>
					<dl className="ha-facts">
						<div>
							<dt>Visit</dt>
							<dd>
								<a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
									3159 B Hwy 6, Sugar Land, TX
								</a>
							</dd>
						</div>
						<div>
							<dt>Since</dt>
							<dd>2018</dd>
						</div>
					</dl>
					<a href="/about" className="ha-btn">
						Read our story
					</a>
				</div>
			</div>
		</section>
	);
};
