import React from "react";
import ProductCard from "../components/ProductCard";
import productsData from "../data/products";

type ProductsProps = {
  cart: number[];
  setCart: React.Dispatch<React.SetStateAction<number[]>>;
};

const Products: React.FC<ProductsProps> = ({ cart, setCart }) => {
  const handleAddToCart = (id: number) => {
    setCart([...cart, id]);
    alert("Product added to cart!");
  };

  return (
    <div className="w-screen min-h-screen bg-gray-900 flex items-center justify-center p-6">
      <div className="max-w-6xl w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {productsData.map((product) => (
          <ProductCard key={product.id} {...product} onAddToCart={handleAddToCart} />
        ))}
      </div>
    </div>
  );
};

export default Products;
