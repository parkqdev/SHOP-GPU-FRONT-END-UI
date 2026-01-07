// src/pages/Products.tsx
import React from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

type ProductsProps = {
  cart: number[];
  setCart: React.Dispatch<React.SetStateAction<number[]>>;
};

const Products: React.FC<ProductsProps> = ({ cart, setCart }) => {
  const handleAddToCart = (id: number) => {
    setCart(prev => [...prev, id]);
    const product = products.find(p => p.id === id);
    alert(`${product?.name} added to cart!`);
  };

  return (
    <div className="w-screen min-h-screen bg-gray-900 flex justify-center p-6">
      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            id={product.id}
            name={product.name}
            price={product.price}
            image={product.image}
            specs={product.specs}
            onAddToCart={handleAddToCart}
          />
        ))}
      </div>
    </div>
  );
};

export default Products;
