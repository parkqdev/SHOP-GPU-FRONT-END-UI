import React, { FC, useState, FormEvent, Dispatch, SetStateAction } from "react";

type CheckoutProps = {
  cart: number[];
  setCart: Dispatch<SetStateAction<number[]>>;
};

const Checkout: FC<CheckoutProps> = ({ cart, setCart }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email) {
      alert("Please fill in all fields!");
      return;
    }
    setSubmitted(true);
  };

  return (
    <div className="w-screen min-h-screen bg-gray-900 flex items-center justify-center p-6">
      <form className="max-w-md w-full bg-white p-6 rounded shadow space-y-4" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-500 transition">
          Checkout
        </button>
        {submitted && <p className="text-green-600 font-semibold mt-2">Thank you! Your order is confirmed.</p>}
      </form>
    </div>
  );
};

export default Checkout;
