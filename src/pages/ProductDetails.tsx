import React, { useState } from "react";
import { useParams } from "react-router-dom";
import products from "../data/products";

type ProductDetailsProps = {
  cart: number[];
  setCart: React.Dispatch<React.SetStateAction<number[]>>;
};

const ProductDetails: React.FC<ProductDetailsProps> = ({ cart, setCart }) => {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));
  const [added, setAdded] = useState(false);

  if (!product) return <p className="text-white">Product not found</p>;

  const handleAddToCart = () => {
    setCart(prev => [...prev, product.id]);
    setAdded(true);
  };

  return (
    <div className="w-screen min-h-screen bg-gray-900 p-6 flex justify-center items-start">
      <div className="max-w-md w-full bg-white p-6 rounded shadow flex flex-col items-center">
        <img src={product.image} alt={product.name} className="w-full h-64 object-cover mb-4 rounded" />
        <h2 className="text-xl font-bold mb-2">{product.name}</h2>
        <p className="text-gray-500 mb-2">{product.specs}</p>
        <p className="text-blue-600 font-bold mb-4">${product.price.toFixed(2)}</p>
        <button
          onClick={handleAddToCart}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-500 transition mb-2"
        >
          Add to Cart
        </button>
        {added && <p className="text-green-600 font-semibold">Added to Cart!</p>}
      </div>
    </div>
  );
};

export default ProductDetails;
