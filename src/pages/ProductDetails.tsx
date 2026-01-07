import React from "react";
import { useParams } from "react-router-dom";
import products from "../data/products";

type ProductDetailsProps = {
  cart: number[];
  setCart: React.Dispatch<React.SetStateAction<number[]>>;
};

const ProductDetails: React.FC<ProductDetailsProps> = ({ cart, setCart }) => {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === Number(id));

  if (!product) return <p className="text-white text-center mt-10">Product not found.</p>;

  const handleAddToCart = () => {
    setCart([...cart, product.id]);
    alert(`${product.name} added to cart!`);
  };

  
  return (
    <div className="w-screen min-h-screen bg-gray-900 flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white p-6 rounded shadow space-y-4">
        <h2 className="text-2xl font-bold">{product.name}</h2>
        <img src={product.image} alt={product.name} className="w-full h-64 object-cover rounded" />
        <p className="text-blue-600 font-bold">${product.price.toFixed(2)}</p>
        <button
          onClick={handleAddToCart}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-500 transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductDetails;
