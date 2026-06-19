import React, { useState } from "react";
import AboutUs from "./AboutUs";
import ProductList from "./ProductList";
import "./App.css";

function App() {
	const [showProducts, setShowProducts] = useState(false);

	const handleGetStarted = () => {
		setShowProducts(true);
	};

	return (
		<div className="app-container">
			{!showProducts ? (
				<div className="landing-page">
					<h1>Paradise Nursery</h1>
					<p>Where Green Meets Serenity</p>
					<button
						className="get-started-btn"
						onClick={handleGetStarted}
					>
						Get Started
					</button>
					<AboutUs />
				</div>
			) : (
				<ProductList />
			)}
		</div>
	);
}

export default App;
