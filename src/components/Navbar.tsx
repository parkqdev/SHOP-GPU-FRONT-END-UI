import React from "react";
import { Link } from "react-router-dom";

type NavbarProps = {
  cartCount: number;
};

const Navbar: React.FC<NavbarProps> = ({ cartCount }) => {
  return (
    <nav className="bg-black shadow-md p-6 flex justify-between items-center">
      <Link to="/" className="text-5xl font-bold text-blue-700 mask-b-from-0.5 font-mono font-extrabold">JIPIEYOU</Link>
      <div className="space-x-8 pr-10 ">
        <Link to="/products" className="hover:text-blue-500 font-mono">Products</Link>
        <Link to="/cart" className="hover:text-blue-500 font-mono"> Cart 
        <span className="bg-blue-600 text-white px-2 py-1 rounded-full">{cartCount}</span>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
