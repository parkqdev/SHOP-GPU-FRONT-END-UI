import React from "react";

type CartItemProps = {
  id: number;
  name: string;
  price: number;
  image: string;
  onRemove: () => void;
};

const CartItem: React.FC<CartItemProps> = ({ name, price, image, onRemove }) => {
  return (
    <div className="flex items-center justify-between border-b py-4">
      <div className="flex items-center space-x-4">
        <img src={image} alt={name} className="w-20 h-20 object-cover rounded" />
        <div>
          <h4 className="font-semibold">{name}</h4>
          <p className="text-blue-600 font-bold">${price.toFixed(2)}</p>
        </div>
      </div>
      <button
        onClick={onRemove}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-red-400 transition"
      >
        Remove
      </button>
    </div>
  );
};

export default CartItem;
