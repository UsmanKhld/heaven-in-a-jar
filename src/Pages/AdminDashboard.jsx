import { useState, useEffect } from "react";
import { auth, database, ref, onValue } from "../firebase";
import { set, update } from "firebase/database";
import { useNavigate } from "react-router-dom";

// Sizes sort by number ("8oz" before "16oz")
const sizeOrder = (a, b) => parseFloat(a) - parseFloat(b);

// Accepts "7.69", "7.6" or "$7.69"; returns a number, or null if it is not a valid price
const parsePrice = (value) => {
	const cleaned = String(value).trim().replace(/^\$/, "");
	if (!/^\d+(\.\d{1,2})?$/.test(cleaned)) return null;
	const num = Number(cleaned);
	return num > 0 ? num : null;
};

const formatPrice = (num) => Number(num).toFixed(2);

// Edit one item's prices
function PriceEditor({ category, itemId, prices }) {
	const sizes = Object.keys(prices).sort(sizeOrder);
	const [draft, setDraft] = useState(() =>
		Object.fromEntries(sizes.map((s) => [s, formatPrice(prices[s])]))
	);
	const [status, setStatus] = useState("");

	const changed = sizes.some((s) => parsePrice(draft[s]) !== Number(prices[s]));
	const invalid = sizes.some((s) => parsePrice(draft[s]) === null);

	const save = async () => {
		if (invalid) return;
		const updates = {};
		sizes.forEach((s) => {
			updates[`menuItems/${category}/${itemId}/prices/${s}`] = parsePrice(draft[s]);
		});
		setStatus("Saving...");
		try {
			await update(ref(database), updates);
			setStatus("Saved");
		} catch (error) {
			console.error("Error saving prices:", error);
			setStatus("Could not save, please try again");
		}
	};

	return (
		<div className="price-editor">
			{sizes.map((s) => (
				<label key={s} className="price-field">
					<span>{s}</span>
					<span className="price-input">
						$
						<input
							type="text"
							inputMode="decimal"
							value={draft[s]}
							aria-invalid={parsePrice(draft[s]) === null}
							onChange={(e) => {
								setDraft({ ...draft, [s]: e.target.value });
								setStatus("");
							}}
						/>
					</span>
				</label>
			))}
			<button
				type="button"
				className="price-save"
				onClick={save}
				disabled={!changed || invalid}
			>
				Save prices
			</button>
			{invalid && <p className="price-msg price-msg--error">Enter prices like 7.69</p>}
			{status && !invalid && <p className="price-msg">{status}</p>}
		</div>
	);
}

// Change every item in a category that has one price to a new price
function BulkPriceChange({ category, items }) {
	const sizes = [
		...new Set(
			Object.values(items).flatMap((item) =>
				item && item.prices ? Object.keys(item.prices) : []
			)
		),
	].sort(sizeOrder);
	const [size, setSize] = useState(sizes[0] || "");
	const [from, setFrom] = useState("");
	const [to, setTo] = useState("");
	const [status, setStatus] = useState("");

	if (!sizes.length) return null;

	const fromNum = parsePrice(from);
	const toNum = parsePrice(to);
	const matches = Object.entries(items).filter(
		([, item]) =>
			item && item.prices && fromNum !== null && Number(item.prices[size]) === fromNum
	);

	const apply = async () => {
		if (!matches.length || toNum === null) return;
		const names = matches.map(([, item]) => item.name).join(", ");
		if (
			!window.confirm(
				`Change the ${size} price from $${formatPrice(fromNum)} to $${formatPrice(toNum)} for ${matches.length} item(s)?\n\n${names}`
			)
		)
			return;
		const updates = {};
		matches.forEach(([itemId]) => {
			updates[`menuItems/${category}/${itemId}/prices/${size}`] = toNum;
		});
		setStatus("Saving...");
		try {
			await update(ref(database), updates);
			setStatus(`Updated ${matches.length} item(s)`);
			setFrom("");
			setTo("");
		} catch (error) {
			console.error("Error updating prices:", error);
			setStatus("Could not save, please try again");
		}
	};

	return (
		<div className="bulk-price">
			<strong>Change prices for this whole category</strong>
			<div className="bulk-price-row">
				<label>
					Size{" "}
					<select value={size} onChange={(e) => setSize(e.target.value)}>
						{sizes.map((s) => (
							<option key={s} value={s}>
								{s}
							</option>
						))}
					</select>
				</label>
				<label>
					Every item at ${" "}
					<input
						type="text"
						inputMode="decimal"
						placeholder="7.49"
						value={from}
						onChange={(e) => {
							setFrom(e.target.value);
							setStatus("");
						}}
					/>
				</label>
				<label>
					becomes ${" "}
					<input
						type="text"
						inputMode="decimal"
						placeholder="7.69"
						value={to}
						onChange={(e) => {
							setTo(e.target.value);
							setStatus("");
						}}
					/>
				</label>
				<button
					type="button"
					onClick={apply}
					disabled={!matches.length || toNum === null}
				>
					Apply
				</button>
			</div>
			<p className="price-msg">
				{status ||
					(fromNum === null
						? "Enter the current price to see which items will change."
						: `${matches.length} item(s) currently at $${formatPrice(fromNum)} for ${size}.`)}
			</p>
		</div>
	);
}

function AdminDashboard() {
	const [menuCategories, setMenuCategories] = useState({});
	const [loading, setLoading] = useState(true);
	const navigate = useNavigate();

	useEffect(() => {
		// Check if user is logged in
		const unsubscribe = auth.onAuthStateChanged((user) => {
			if (!user) {
				navigate("/admin");
				return;
			}

			// Check if user is admin using UID
			const adminUID = import.meta.env.VITE_ADMIN_UID;
			if (user.uid !== adminUID) {
				auth.signOut();
				navigate("/admin");
				return;
			}

			// Load menu items
			const menuRef = ref(database, "menuItems");
			onValue(menuRef, (snapshot) => {
				const data = snapshot.val() || {};
				setMenuCategories(data);
				setLoading(false);
			});
		});

		return () => unsubscribe();
	}, [navigate]);

	const toggleItemAvailability = async (category, itemId, currentStatus) => {
		try {
			await set(
				ref(database, `menuItems/${category}/${itemId}/isAvailable`),
				!currentStatus
			);
		} catch (error) {
			console.error("Error updating item:", error);
		}
	};

	const handleLogout = () => {
		auth.signOut();
		navigate("/admin");
	};

	if (loading) {
		return <div>Loading...</div>;
	}

	// Safety check for menuCategories
	if (!menuCategories || typeof menuCategories !== "object") {
		return <div>No menu data available</div>;
	}

	const renderItem = (category, itemId, item) => {
		if (!item || typeof item !== "object") return null;

		return (
			<div key={itemId} className="item-card">
				<h3>{item.name}</h3>
				<p>Description: {item.description}</p>
				{item.prices && (
					<PriceEditor
						key={JSON.stringify(item.prices)}
						category={category}
						itemId={itemId}
						prices={item.prices}
					/>
				)}
				<p>Status: {item.isAvailable ? "Available" : "Unavailable"}</p>
				<button
					onClick={() =>
						toggleItemAvailability(category, itemId, item.isAvailable)
					}
				>
					Toggle Availability
				</button>
			</div>
		);
	};

	const renderCategory = (category, items) => {
		if (!items || typeof items !== "object") return null;

		return (
			<div key={category} className="category-section">
				<h2>{category.charAt(0).toUpperCase() + category.slice(1)}</h2>
				<BulkPriceChange category={category} items={items} />
				<div className="items-list">
					{Object.entries(items).map(([itemId, item]) =>
						renderItem(category, itemId, item)
					)}
				</div>
			</div>
		);
	};

	return (
		<div className="admin-dashboard">
			<div className="admin-header">
				<h1>Admin Dashboard</h1>
				<button onClick={handleLogout}>Logout</button>
			</div>
			<div className="menu-categories">
				{Object.entries(menuCategories).map(([category, items]) =>
					renderCategory(category, items)
				)}
			</div>
		</div>
	);
}

export default AdminDashboard;
