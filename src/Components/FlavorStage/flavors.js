// Home page flavour stage: display order, colours and jar photos.
// Keys match the dessert keys under menuItems/desserts in Firebase (and src/data/menuFallback.json).

import tresLeches from "../../assets/desserts/stage/tresLeches.png";
import oreoCheesecake from "../../assets/desserts/stage/oreoCheesecake.png";
import strawberryCheesecake from "../../assets/desserts/stage/strawberryCheesecake.png";
import brownieDelight from "../../assets/desserts/stage/brownieDelight.png";
import tiramisu from "../../assets/desserts/stage/tiramisu.png";
import keylimePie from "../../assets/desserts/stage/keylimePie.png";
import biscuitCake from "../../assets/desserts/stage/biscuitCake.png";
import espressoCheesecake from "../../assets/desserts/stage/espressoCheesecake.png";
import bananaPudding from "../../assets/desserts/stage/bananaPudding.png";
import smores from "../../assets/desserts/stage/smores.png";
import redVelvet from "../../assets/desserts/stage/redVelvet.png";
import tresLechesChocolate from "../../assets/desserts/stage/tresLechesChocolate.png";
import snickerCheesecake from "../../assets/desserts/stage/snickerCheesecake.png";
import cookiesnreeses from "../../assets/desserts/stage/cookiesnreeses.png";
import dubaiChocDelight from "../../assets/desserts/stage/dubaiChocDelight.png";

// Small copies for the thumbnail strip.
import tresLechesThumb from "../../assets/desserts/stage/thumbs/tresLeches.png";
import oreoCheesecakeThumb from "../../assets/desserts/stage/thumbs/oreoCheesecake.png";
import strawberryCheesecakeThumb from "../../assets/desserts/stage/thumbs/strawberryCheesecake.png";
import brownieDelightThumb from "../../assets/desserts/stage/thumbs/brownieDelight.png";
import tiramisuThumb from "../../assets/desserts/stage/thumbs/tiramisu.png";
import keylimePieThumb from "../../assets/desserts/stage/thumbs/keylimePie.png";
import biscuitCakeThumb from "../../assets/desserts/stage/thumbs/biscuitCake.png";
import espressoCheesecakeThumb from "../../assets/desserts/stage/thumbs/espressoCheesecake.png";
import bananaPuddingThumb from "../../assets/desserts/stage/thumbs/bananaPudding.png";
import smoresThumb from "../../assets/desserts/stage/thumbs/smores.png";
import redVelvetThumb from "../../assets/desserts/stage/thumbs/redVelvet.png";
import tresLechesChocolateThumb from "../../assets/desserts/stage/thumbs/tresLechesChocolate.png";
import snickerCheesecakeThumb from "../../assets/desserts/stage/thumbs/snickerCheesecake.png";
import cookiesnreesesThumb from "../../assets/desserts/stage/thumbs/cookiesnreeses.png";
import dubaiChocDelightThumb from "../../assets/desserts/stage/thumbs/dubaiChocDelight.png";

// Most popular first. Anything not listed here follows, in menu order.
export const POPULAR_ORDER = [
	"tresLeches",
	"oreoCheesecake",
	"strawberryCheesecake",
	"brownieDelight",
	"tiramisu",
];

// Cut-out jar photos (transparent background). Desserts without one fall back
// to their menu image from Firebase, shown in a framed card.
export const JAR_PHOTOS = {
	tresLeches,
	oreoCheesecake,
	strawberryCheesecake,
	brownieDelight,
	tiramisu,
	keylimePie,
	biscuitCake,
	espressoCheesecake,
	bananaPudding,
	smores,
	redVelvet,
	tresLechesChocolate,
	snickerCheesecake,
	cookiesnreeses,
	dubaiChocDelight,
};

export const JAR_THUMBS = {
	tresLeches: tresLechesThumb,
	oreoCheesecake: oreoCheesecakeThumb,
	strawberryCheesecake: strawberryCheesecakeThumb,
	brownieDelight: brownieDelightThumb,
	tiramisu: tiramisuThumb,
	keylimePie: keylimePieThumb,
	biscuitCake: biscuitCakeThumb,
	espressoCheesecake: espressoCheesecakeThumb,
	bananaPudding: bananaPuddingThumb,
	smores: smoresThumb,
	redVelvet: redVelvetThumb,
	tresLechesChocolate: tresLechesChocolateThumb,
	snickerCheesecake: snickerCheesecakeThumb,
	cookiesnreeses: cookiesnreesesThumb,
	dubaiChocDelight: dubaiChocDelightThumb,
};

// bg: the deep tone the page takes on; accent: name, price and button colour;
// word: the large name set behind the jar.
export const FLAVOR_STYLE = {
	tresLeches: { bg: "#2e1c0c", accent: "#f0c98a", word: "Tres Leches" },
	oreoCheesecake: { bg: "#131313", accent: "#ece5d8", word: "Oreo" },
	strawberryCheesecake: { bg: "#2e0d16", accent: "#f29aa8", word: "Strawberry" },
	brownieDelight: { bg: "#23130d", accent: "#d39a6a", word: "Brownie" },
	tiramisu: { bg: "#2a1a12", accent: "#d9b48c", word: "Tiramisu" },
	cookiesnreeses: { bg: "#261509", accent: "#f0a35a", word: "Reese's" },
	keylimePie: { bg: "#1d2513", accent: "#cfdc8e", word: "Key Lime" },
	kinderKreme: { bg: "#24170f", accent: "#f1e3c8", word: "Kinder" },
	biscuitCake: { bg: "#1f150f", accent: "#ddb47c", word: "Biscuit" },
	espressoCheesecake: { bg: "#1a120d", accent: "#c9a27a", word: "Espresso" },
	bananaPudding: { bg: "#2d1e0b", accent: "#f0c75e", word: "Banana" },
	smores: { bg: "#221610", accent: "#e8c8a0", word: "S'mores" },
	redVelvet: { bg: "#2a0b0e", accent: "#e3808a", word: "Red Velvet" },
	tresLechesChocolate: { bg: "#1e120c", accent: "#d7a981", word: "Chocolate" },
	snickerCheesecake: { bg: "#221509", accent: "#e0b06a", word: "Snickers" },
	dubaiChocDelight: { bg: "#1c1f10", accent: "#b7c97a", word: "Dubai" },
};

export const DEFAULT_STYLE = { bg: "#1a120d", accent: "#d9a35b" };

// Turns the desserts object from the menu into the ordered list for the stage.
export const orderDesserts = (desserts = {}) => {
	const keys = Object.keys(desserts).filter(
		(k) => desserts[k] && desserts[k].isAvailable !== false
	);
	const first = POPULAR_ORDER.filter((k) => keys.includes(k));
	const rest = keys.filter((k) => !POPULAR_ORDER.includes(k));
	return [...first, ...rest].map((key) => {
		const item = desserts[key];
		const style = FLAVOR_STYLE[key] || {
			...DEFAULT_STYLE,
			word: (item.name || "").split(" ")[0],
		};
		return {
			key,
			...item,
			...style,
			photo: JAR_PHOTOS[key] || null,
			thumb: JAR_THUMBS[key] || JAR_PHOTOS[key] || item.imageUrl,
		};
	});
};
