// src/pages/Home.tsx
import React from "react";
import { Link } from "react-router-dom";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

const Home: React.FC = () => {
  const featured = products.slice(0, 3); // first 3 GPUs

  return (
    <div className="w-screen min-h-screen bg-gray-900 p-6 flex flex-col items-center">
      <h1 className="text-4xl font-bold text-white mb-6">Welcome to JIPIEYOU-STORE</h1>
      <p className="text-gray-300 mb-6 text-center max-w-xl">
        Browse our exclusive selection of top-of-the-line GPUs.
        
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-6">
        {featured.map((p) => (
          <ProductCard
            key={p.id}
            id={p.id}
            name={p.name}
            price={p.price}
            image={p.image}
            specs={p.specs}
          />
        ))}
      </div>

      <Link
        to="/products"
        className="bg-black text-white border-2 border-white px-6 py-3 rounded hover:bg-blue-500 hover:border-blue-500 transition"

      >
        View All Products
      </Link>
    </div>
  );
};

export default Home;
