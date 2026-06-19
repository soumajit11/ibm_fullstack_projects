import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "./CartSlice";
import CartItem from "./CartItem";
import "./App.css";

function ProductList() {
	const dispatch = useDispatch();
	const cartItems = useSelector((state) => state.cart.items);
	const [showCart, setShowCart] = useState(false);

	const totalCartItems = cartItems.reduce(
		(total, item) => total + item.quantity,
		0,
	);

	const plantsArray = [
		{
			category: "Air Purifying",
			plants: [
				{
					name: "Snake Plant",
					image: "https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg",
					cost: "$15",
				},
				{
					name: "Spider Plant",
					image: "https://cdn.pixabay.com/photo/2018/07/11/06/47/chlorophytum-3530413_1280.jpg",
					cost: "$12",
				},
				{
					name: "Peace Lily",
					image: "https://cdn.pixabay.com/photo/2019/06/12/14/14/peace-lilies-4269365_1280.jpg",
					cost: "$18",
				},
				{
					name: "Boston Fern",
					image: "https://cdn.pixabay.com/photo/2020/04/30/19/52/boston-fern-5114414_1280.jpg",
					cost: "$14",
				},
				{
					name: "Rubber Plant",
					image: "https://cdn.pixabay.com/photo/2020/02/15/11/49/flower-4850729_1280.jpg",
					cost: "$20",
				},
				{
					name: "Aloe Vera",
					image: "https://cdn.pixabay.com/photo/2018/04/02/07/42/leaf-3283175_1280.jpg",
					cost: "$10",
				},
			],
		},
		{
			category: "Aromatic",
			plants: [
				{
					name: "Lavender",
					image: "https://cdn.pixabay.com/photo/2015/10/24/07/41/lavender-1004113_1280.jpg",
					cost: "$16",
				},
				{
					name: "Jasmine",
					image: "https://cdn.pixabay.com/photo/2014/12/11/02/55/cerastium-tomentosum-563914_1280.jpg",
					cost: "$18",
				},
				{
					name: "Rosemary",
					image: "https://cdn.pixabay.com/photo/2019/08/29/18/43/rosemary-4439713_1280.jpg",
					cost: "$12",
				},
				{
					name: "Mint",
					image: "https://cdn.pixabay.com/photo/2016/01/02/01/59/mints-1117622_1280.jpg",
					cost: "$8",
				},
				{
					name: "Lemon Balm",
					image: "https://cdn.pixabay.com/photo/2019/09/16/07/41/balm-4480134_1280.jpg",
					cost: "$10",
				},
				{
					name: "Eucalyptus",
					image: "https://cdn.pixabay.com/photo/2020/11/04/15/29/eucalyptus-5712781_1280.jpg",
					cost: "$22",
				},
			],
		},
		{
			category: "Succulents",
			plants: [
				{
					name: "Jade Plant",
					image: "https://cdn.pixabay.com/photo/2014/08/04/21/28/jade-plant-409899_1280.jpg",
					cost: "$14",
				},
				{
					name: "Echeveria",
					image: "https://cdn.pixabay.com/photo/2016/11/21/16/05/cacti-1846147_1280.jpg",
					cost: "$10",
				},
				{
					name: "Zebra Haworthia",
					image: "https://cdn.pixabay.com/photo/2017/08/21/14/00/haworthia-fasciata-2665476_1280.jpg",
					cost: "$12",
				},
				{
					name: "Burro's Tail",
					image: "https://cdn.pixabay.com/photo/2020/07/11/06/48/sedum-morganianum-5392881_1280.jpg",
					cost: "$16",
				},
				{
					name: "String of Pearls",
					image: "https://cdn.pixabay.com/photo/2021/01/24/09/28/string-of-pearls-5944760_1280.jpg",
					cost: "$18",
				},
				{
					name: "Panda Plant",
					image: "https://cdn.pixabay.com/photo/2018/10/25/00/40/kalanchoe-tomentosa-3771343_1280.jpg",
					cost: "$15",
				},
			],
		},
	];

	return (
		<div>
			<nav className="navbar">
				<div className="nav-title">Paradise Nursery</div>
				<div className="nav-links">
					<div onClick={() => window.location.reload()}>Home</div>
					<div onClick={() => setShowCart(false)}>Plants</div>
					<div onClick={() => setShowCart(true)}>
						Cart 🛒{" "}
						<span className="cart-count">({totalCartItems})</span>
					</div>
				</div>
			</nav>

			{!showCart ? (
				<div className="product-catalog">
					{plantsArray.map((category, index) => (
						<div key={index}>
							<h2
								style={{
									textAlign: "center",
									marginTop: "30px",
								}}
							>
								{category.category}
							</h2>
							<div className="product-grid">
								{category.plants.map((plant, plantIndex) => {
									const inCart = cartItems.some(
										(item) => item.name === plant.name,
									);
									return (
										<div
											className="product-card"
											key={plantIndex}
										>
											<img
												src={plant.image}
												alt={plant.name}
												className="product-image"
											/>
											<h3>{plant.name}</h3>
											<p>{plant.cost}</p>
											<button
												className="add-to-cart-btn"
												onClick={() =>
													dispatch(addItem(plant))
												}
												disabled={inCart}
											>
												{inCart
													? "Added to Cart"
													: "Add to Cart"}
											</button>
										</div>
									);
								})}
							</div>
						</div>
					))}
				</div>
			) : (
				<CartItem onContinueShopping={() => setShowCart(false)} />
			)}
		</div>
	);
}

export default ProductList;
