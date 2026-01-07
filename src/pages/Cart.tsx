import React, { useState } from "react";
import CartItem from "../components/CartItem";
import productsData from "../data/products";

type CartProps = {
  cart: number[];
  setCart: React.Dispatch<React.SetStateAction<number[]>>;
};

const Cart: React.FC<CartProps> = ({ cart, setCart }) => {
  const [checkoutMessage, setCheckoutMessage] = useState("");

  const removeItem = (id: number) => {
    setCart(cart.filter((item) => item !== id));
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }
  
    const totalPrice = cart.reduce((sum, id) => {
      const product = productsData.find((p) => p.id === id);
      return product ? sum + product.price : sum;
    }, 0);
  
    setCheckoutMessage(
      `Thank you for your purchase! $${totalPrice.toFixed(2)} has been charged to your linked credit card.`
    );
  
    setCart([]);
  };
  

  return (
    <div className="w-screen min-h-screen bg-gray-900 flex flex-col items-center p-6">
      <div className="max-w-md w-full bg-black p-6 rounded shadow space-y-4">
        {cart.length === 0 && <p className="text-center text-gray-500">Your cart is empty.</p>}

        {cart.map((id, index) => {
          const product = productsData.find((p) => p.id === id)!;
          return <CartItem key={index} {...product} onRemove={() => removeItem(id)} />;
        })}

        {cart.length > 0 && (
          <p className="text-right font-bold">
            Total: $
            {cart.reduce((sum, id) => sum + productsData.find((p) => p.id === id)!.price, 0).toFixed(2)}
          </p>
        )}

        {/* Checkout Button */}
        {cart.length > 0 && (
          <button
            onClick={handleCheckout}
            className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-500 transition"
          >
            Checkout
          </button>
        )}

        {/* Checkout Confirmation Message */}
        {checkoutMessage && (
          <p className="text-green-500 font-semibold mt-2 text-center">{checkoutMessage}</p>
        )}
      </div>
    </div>
  );
};

export default Cart;
