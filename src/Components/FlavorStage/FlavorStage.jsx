import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";
import { database, ref, onValue } from "../../firebase";
import menuData from "../../data/menuFallback.json";
import { orderDesserts } from "./flavors";
import "./FlavorStage.css";

const SIZE_LABELS = { "8oz": "8 oz", "16oz": "16 oz" };

// Available sizes, smallest first.
const sizesFor = (item) =>
	Object.entries(item.prices || {})
		.filter(([size]) => {
			if (size === "8oz") return item.isSmallAvailable !== false;
			if (size === "16oz") return item.isLargeAvailable !== false;
			return true;
		})
		.sort(([a], [b]) => parseFloat(a) - parseFloat(b));

const FlavorStage = () => {
	// Start from the bundled menu so the stage renders instantly, then follow Firebase.
	const [desserts, setDesserts] = useState(
		menuData?.menuItems?.desserts || {}
	);
	const [index, setIndex] = useState(0);
	const railRef = useRef(null);
	const touchX = useRef(null);

	useEffect(() => {
		const dessertsRef = ref(database, "menuItems/desserts");
		const unsubscribe = onValue(dessertsRef, (snapshot) => {
			const data = snapshot.val();
			if (data) setDesserts(data);
		});
		return () => unsubscribe();
	}, []);

	const items = useMemo(() => orderDesserts(desserts), [desserts]);
	const count = items.length;
	const active = count ? ((index % count) + count) % count : 0;
	const current = items[active];

	// Big jar photos load only once they are shown or next in line, not all at once.
	const [loaded, setLoaded] = useState(() => new Set([0, 1]));
	useEffect(() => {
		if (!count) return;
		setLoaded((prev) => {
			const next = new Set(prev);
			[active - 1, active, active + 1].forEach((j) =>
				next.add((j + count) % count)
			);
			return next.size === prev.size ? prev : next;
		});
	}, [active, count]);

	const go = useCallback(
		(step) => setIndex((i) => (count ? (i + step + count) % count : 0)),
		[count]
	);

	// Keep the active thumbnail centred in the rail without scrolling the page.
	useEffect(() => {
		const rail = railRef.current;
		const thumb = rail?.children[active];
		if (!rail || !thumb) return;
		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		rail.scrollTo({
			left: thumb.offsetLeft - rail.clientWidth / 2 + thumb.offsetWidth / 2,
			behavior: reduce ? "auto" : "smooth",
		});
	}, [active]);

	const onKeyDown = (e) => {
		if (e.key === "ArrowLeft") {
			e.preventDefault();
			go(-1);
		} else if (e.key === "ArrowRight") {
			e.preventDefault();
			go(1);
		}
	};

	const onTouchStart = (e) => {
		touchX.current = e.touches[0].clientX;
	};
	const onTouchEnd = (e) => {
		if (touchX.current === null) return;
		const dx = e.changedTouches[0].clientX - touchX.current;
		if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1);
		touchX.current = null;
	};

	if (!current) return null;

	return (
		<section
			className="fs"
			style={{ "--bg": current.bg, "--acc": current.accent }}
			aria-roledescription="carousel"
			aria-label="Our desserts"
			onKeyDown={onKeyDown}
		>
			<div className="fs-glow" aria-hidden="true" />

			<div
				className="fs-main"
				onTouchStart={onTouchStart}
				onTouchEnd={onTouchEnd}
			>
				{items.map((item, i) => (
					<div
						key={item.key}
						className={`fs-word ${i === active ? "is-on" : ""}`}
						aria-hidden="true"
					>
						{item.word}
					</div>
				))}

				<div className="fs-jars">
					{items.map((item, i) =>
						loaded.has(i) || i === active ? (
							<img
								key={item.key}
								src={item.photo || item.imageUrl}
								alt={i === active ? `${item.name} in a jar` : ""}
								aria-hidden={i !== active}
								className={`fs-jar ${item.photo ? "" : "fs-jar--card"} ${
									i === active ? "is-on" : ""
								}`}
								draggable="false"
							/>
						) : null
					)}
				</div>

				<div className="fs-info" key={`info-${current.key}`}>
					<h2>{current.name}</h2>
					{current.description && <p>{current.description}</p>}
					{current.allergens && (
						<p className="fs-small">Contains: {current.allergens}</p>
					)}
				</div>

				<div className="fs-buy" key={`buy-${current.key}`}>
					<div className="fs-prices">
						{sizesFor(current).map(([size, price]) => (
							<span key={size}>
								{SIZE_LABELS[size] || size} ${Number(price).toFixed(2)}
							</span>
						))}
					</div>
					<a href="/menu" className="fs-btn">
						Order now
					</a>
				</div>

				<button
					type="button"
					className="fs-arrow fs-arrow--prev"
					onClick={() => go(-1)}
					aria-label="Previous dessert"
				>
					<HiChevronLeft />
				</button>
				<button
					type="button"
					className="fs-arrow fs-arrow--next"
					onClick={() => go(1)}
					aria-label="Next dessert"
				>
					<HiChevronRight />
				</button>
			</div>

			<div className="fs-rail" ref={railRef}>
				{items.map((item, i) => (
					<button
						key={item.key}
						type="button"
						className={`fs-thumb ${i === active ? "is-on" : ""} ${
							item.photo ? "" : "fs-thumb--card"
						}`}
						onClick={() => setIndex(i)}
						aria-label={item.name}
						aria-current={i === active ? "true" : undefined}
					>
						<img src={item.thumb} alt="" />
					</button>
				))}
			</div>

			<p className="fs-sr" aria-live="polite">
				{`${active + 1} of ${count}: ${current.name}`}
			</p>
		</section>
	);
};

export default FlavorStage;
