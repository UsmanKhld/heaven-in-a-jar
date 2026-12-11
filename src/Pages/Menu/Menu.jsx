import Navbar from "../../Components/Navbar/Navbar";
import Footer from "../../Components/Footer/Footer";
import { useEffect, useState } from "react";
import { HiX, HiPlus } from "react-icons/hi";
import { database, ref, onValue } from "../../firebase";
import bundledMenu from "../../data/menuFallback.json";
import {
	JAR_PHOTOS,
	FLAVOR_STYLE,
	DEFAULT_STYLE,
	POPULAR_ORDER,
} from "../../Components/FlavorStage/flavors";
import "./Menu.css";

// Menu sections in display order, with their headings.
const CATEGORIES = [
	["featured", "Featured"],
	["desserts", "Desserts"],
	["shakes", "Shakes"],
	["iced coffee", "Iced coffee"],
	["strawberry cups", "Strawberry cups"],
	["acai in a jar", "Açaí in a jar"],
	["overnight oats", "Overnight oats"],
];

const JAR_CATEGORIES = ["featured", "desserts"];

const slug = (category) => category.replace(/\s+/g, "-");
const sizeLabel = (size) => size.replace(/(\d+)\s*oz/i, "$1 oz");
const money = (n) => `$${Number(n).toFixed(2)}`;

// Sizes that are on sale for this item, smallest first.
const sizesFor = (item) =>
	Object.keys(item?.prices || {})
		.filter((size) => {
			if (size === "8oz") return item.isSmallAvailable !== false;
			if (size === "16oz" && item.isLargeAvailable === false) return false;
			return true;
		})
		.sort((a, b) => parseFloat(a) - parseFloat(b));

// Desserts show their cut-out jar on the flavour's colour; everything else shows its photo.
const visualFor = (key, category, item) => {
	const photo = JAR_CATEGORIES.includes(category) ? JAR_PHOTOS[key] : null;
	const style = FLAVOR_STYLE[key] || DEFAULT_STYLE;
	return { photo, image: item?.imageUrl, tone: style.bg };
};

const Media = ({ visual, name, className = "" }) => (
	<div
		className={`m-media ${visual.photo ? "m-media--jar" : ""} ${className}`}
		style={visual.photo ? { "--tone": visual.tone } : undefined}
	>
		{visual.photo ? (
			<img src={visual.photo} alt={`${name} in a jar`} loading="lazy" />
		) : visual.image ? (
			<img src={visual.image} alt={name} loading="lazy" />
		) : null}
	</div>
);

const PriceLine = ({ item }) => (
	<span className="m-prices">
		{sizesFor(item).map((size) => (
			<span key={size}>
				{sizeLabel(size)} <b>{money(item.prices[size])}</b>
			</span>
		))}
	</span>
);

const Menu = () => {
	// Start from the menu bundled with the site so the page fills instantly, then follow Firebase.
	const [menuData, setMenuData] = useState(bundledMenu?.menuItems || {});
	const [cart, setCart] = useState([]);
	const [toast, setToast] = useState({ show: false, message: "", id: 0 });

	// Item details dialog
	const [selected, setSelected] = useState(null); // { item, category, key }
	const [selectedSize, setSelectedSize] = useState("");

	useEffect(() => {
		const menuRef = ref(database, "menuItems");
		const unsubscribe = onValue(menuRef, (snapshot) => {
			const data = snapshot.val();
			if (data) setMenuData(data);
		});

		// Load cart from localStorage when the page opens
		try {
			const savedCart = localStorage.getItem("cart");
			if (savedCart) setCart(JSON.parse(savedCart));
		} catch {
			// a broken saved cart just starts empty
		}
		return () => unsubscribe();
	}, []);

	// Close the dialog with Escape
	useEffect(() => {
		if (!selected) return;
		const onKey = (e) => {
			if (e.key === "Escape") setSelected(null);
		};
		document.addEventListener("keydown", onKey);
		return () => document.removeEventListener("keydown", onKey);
	}, [selected]);

	// Hide the toast after 3 seconds
	useEffect(() => {
		if (!toast.show) return;
		const timer = setTimeout(
			() => setToast((prev) => ({ ...prev, show: false })),
			3000
		);
		return () => clearTimeout(timer);
	}, [toast.id, toast.show]);

	const addToCart = (item, category, size) => {
		const cartItem = {
			id: `${category}-${item.name}-${size}`,
			name: item.name,
			category,
			size,
			price: item.prices[size],
			imageUrl: item.imageUrl,
		};
		const updatedCart = [...cart, cartItem];
		setCart(updatedCart);
		localStorage.setItem("cart", JSON.stringify(updatedCart));
		setToast({
			show: true,
			message: `Added ${item.name} (${sizeLabel(size)}) to your cart`,
			id: Date.now(),
		});
	};

	const openItem = (item, category, key) => {
		setSelected({ item, category, key });
		setSelectedSize(sizesFor(item)[0] || "");
	};

	const closeItem = () => setSelected(null);

	// Available items per category, in menu order
	const sections = CATEGORIES.map(([category, title]) => {
		const items = Object.entries(menuData[category] || {}).filter(
			([, item]) => item && item.isAvailable
		);
		// Desserts follow the same most-popular-first order as the home page
		if (category === "desserts") {
			const rank = (key) => {
				const i = POPULAR_ORDER.indexOf(key);
				return i === -1 ? POPULAR_ORDER.length : i;
			};
			items.sort(([a], [b]) => rank(a) - rank(b));
		}
		return { category, title, items };
	}).filter((s) => s.items.length);

	const featured = sections.find((s) => s.category === "featured");
	const listed = sections.filter((s) => s.category !== "featured");

	return (
		<div className="page menu-page">
			<Navbar />

			<header className="page-hero">
				<h1>Menu</h1>
				<p>
					Layered desserts, shakes, iced coffee and more, made fresh in Sugar
					Land. All ingredients are halal.
				</p>
				<p className="notice">
					Online ordering is currently unavailable, sorry for the
					inconvenience.
				</p>
			</header>

			{sections.length > 0 && (
				<nav className="menu-cats" aria-label="Menu sections">
					<div className="menu-cats-inner">
						{sections.map(({ category, title }) => (
							<a key={category} href={`#${slug(category)}`}>
								{title}
							</a>
						))}
					</div>
				</nav>
			)}

			<main className="wrap menu-main">
				{sections.length === 0 && (
					<p className="menu-loading">Loading the menu…</p>
				)}

				{featured &&
					featured.items.map(([key, item]) => {
						const visual = visualFor(key, "featured", item);
						return (
							<section
								key={key}
								id={slug("featured")}
								className="m-featured"
								style={{ "--tone": visual.tone }}
							>
								<Media visual={visual} name={item.name} />
								<div className="m-featured-body">
									<span className="m-featured-tag">Featured</span>
									<h2>{item.name}</h2>
									<p>{item.description}</p>
									<PriceLine item={item} />
									<button
										type="button"
										className="btn"
										onClick={() => openItem(item, "featured", key)}
									>
										See details
									</button>
								</div>
							</section>
						);
					})}

				{listed.map(({ category, title, items }) => (
					<section key={category} id={slug(category)} className="m-section">
						<h2 className="section-title">{title}</h2>
						<div className="m-grid">
							{items.map(([key, item]) => (
								<button
									key={key}
									type="button"
									className="m-card"
									onClick={() => openItem(item, category, key)}
									aria-label={`${item.name}, see details`}
								>
									<Media
										visual={visualFor(key, category, item)}
										name={item.name}
									/>
									<span className="m-card-body">
										<span className="m-card-name">{item.name}</span>
										{item.description && (
											<span className="m-card-desc">{item.description}</span>
										)}
										<span className="m-card-foot">
											<PriceLine item={item} />
											<span className="m-card-plus" aria-hidden="true">
												<HiPlus />
											</span>
										</span>
									</span>
								</button>
							))}
						</div>
					</section>
				))}
			</main>

			{toast.show && (
				<div className="m-toast" key={toast.id} role="status">
					{toast.message}
				</div>
			)}

			{selected && (
				<div className="dialog-overlay" onClick={closeItem}>
					<div
						className="dialog m-dialog"
						role="dialog"
						aria-modal="true"
						aria-labelledby="m-dialog-title"
						onClick={(e) => e.stopPropagation()}
					>
						<button
							type="button"
							className="dialog-close"
							onClick={closeItem}
							aria-label="Close"
						>
							<HiX />
						</button>
						<Media
							visual={visualFor(selected.key, selected.category, selected.item)}
							name={selected.item.name}
							className="m-dialog-media"
						/>
						<div className="m-dialog-body">
							<h2 id="m-dialog-title">{selected.item.name}</h2>
							{selected.item.description && (
								<p className="m-dialog-desc">{selected.item.description}</p>
							)}

							{(selected.item.ingredients || selected.item.allergens) && (
								<dl className="m-dialog-facts">
									{selected.item.ingredients &&
										String(selected.item.ingredients).trim() && (
											<div>
												<dt>Ingredients</dt>
												<dd>{selected.item.ingredients}</dd>
											</div>
										)}
									{selected.item.allergens &&
										String(selected.item.allergens).trim() && (
											<div>
												<dt>Allergens</dt>
												<dd>{selected.item.allergens}</dd>
											</div>
										)}
								</dl>
							)}

							{sizesFor(selected.item).length > 0 && (
								<>
									<p className="m-dialog-label">Size</p>
									<div className="m-sizes" role="group" aria-label="Size">
										{sizesFor(selected.item).map((size) => (
											<button
												key={size}
												type="button"
												className={`m-size ${selectedSize === size ? "is-on" : ""}`}
												aria-pressed={selectedSize === size}
												onClick={() => setSelectedSize(size)}
											>
												<span>{sizeLabel(size)}</span>
												<b>{money(selected.item.prices[size])}</b>
											</button>
										))}
									</div>

									<button
										type="button"
										className="btn btn--block"
										onClick={() => {
											addToCart(selected.item, selected.category, selectedSize);
											closeItem();
										}}
										disabled={!selectedSize}
									>
										Add to cart
										{selectedSize &&
											` · ${money(selected.item.prices[selectedSize])}`}
									</button>
								</>
							)}
						</div>
					</div>
				</div>
			)}

			<Footer />
		</div>
	);
};

export default Menu;
