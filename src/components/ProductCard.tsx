// src/components/ProductCard.tsx
import React from "react";

type ProductCardProps = {
  id: number;
  name: string;
  price: number;
  image: string;
  specs: string;
  onAddToCart?: (id: number) => void; // optional
};

const ProductCard: React.FC<ProductCardProps> = ({ id, name, price, image, specs, onAddToCart }) => {
  return (
    <div className="border rounded-lg p-4 shadow hover:shadow-lg transition flex flex-col">
      <img src={image} alt={name} className="w-full h-48 object-cover mb-4 rounded" />
      <h3 className="font-semibold text-lg">{name}</h3>
      <p className="text-gray-500 text-sm mb-2">{specs}</p>
      <p className="text-blue-600 font-bold mb-2">${price.toFixed(2)}</p>
      {onAddToCart && (
        <button
          onClick={() => onAddToCart(id)}
          className="mt-auto w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-500 transition"
        >
          Add to Cart
        </button>
      )}
    </div>
  );
};

export default ProductCard;
