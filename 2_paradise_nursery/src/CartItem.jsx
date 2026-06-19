import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeItem, updateQuantity } from "./CartSlice";
import "./App.css";

const CartItem = ({ onContinueShopping }) => {
	const cartItems = useSelector((state) => state.cart.items);
	const dispatch = useDispatch();

	const parseCost = (costStr) => parseFloat(costStr.replace("$", ""));

	const calculateTotalAmount = () => {
		return cartItems.reduce(
			(total, item) => total + parseCost(item.cost) * item.quantity,
			0,
		);
	};

	const handleDecrement = (item) => {
		if (item.quantity > 1) {
			dispatch(
				updateQuantity({
					name: item.name,
					quantity: item.quantity - 1,
				}),
			);
		} else {
			dispatch(removeItem(item.name));
		}
	};

	return (
		<div className="cart-container">
			<h2>Shopping Cart</h2>
			<div>
				{cartItems.map((item) => (
					<div className="cart-item" key={item.name}>
						<img
							src={item.image}
							alt={item.name}
							className="cart-item-image"
						/>
						<div className="cart-item-details">
							<h3>{item.name}</h3>
							<p>Unit Price: {item.cost}</p>
							<p>
								Subtotal: $
								{(parseCost(item.cost) * item.quantity).toFixed(
									2,
								)}
							</p>
						</div>
						<div className="cart-actions">
							<button onClick={() => handleDecrement(item)}>
								-
							</button>
							<span>{item.quantity}</span>
							<button
								onClick={() =>
									dispatch(
										updateQuantity({
											name: item.name,
											quantity: item.quantity + 1,
										}),
									)
								}
							>
								+
							</button>
							<button
								onClick={() => dispatch(removeItem(item.name))}
								style={{
									backgroundColor: "red",
									color: "white",
								}}
							>
								Delete
							</button>
						</div>
					</div>
				))}
			</div>

			<div className="cart-summary">
				<h3>Total Cart Amount: ${calculateTotalAmount().toFixed(2)}</h3>
				<button
					onClick={onContinueShopping}
					style={{ marginRight: "10px", padding: "10px" }}
				>
					Continue Shopping
				</button>
				<button
					onClick={() =>
						alert("Checkout functionality is Coming Soon!")
					}
					style={{
						backgroundColor: "green",
						color: "white",
						padding: "10px",
					}}
				>
					Checkout
				</button>
			</div>
		</div>
	);
};

export default CartItem;
