import React from "react";
import ProductCard from "../components/ProductCard";
import products from "../data/products";

const Home: React.FC = () => {
  return (
    <div className="w-screen min-h-screen bg-gray-900 flex items-center justify-center p-6">
  <div className="max-w-6xl w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
    {products.map((product) => (
      <ProductCard key={product.id} {...product} onAddToCart={() => alert("Added!")} />
    ))}
  </div>
</div>

  );
};

export default Home;
