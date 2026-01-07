export type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  specs: string;
};

const products: Product[] = [
  {
    id: 1,
    name: "NVIDIA RTX 4090",
    price: 1599.99,
    image: "/images/gpus/rtx4090.jpg",
    specs: "24GB GDDR6X, PCIe 4.0",
  },
  {
    id: 2,
    name: "NVIDIA RTX 4080",
    price: 1199.99,
    image: "/images/gpus/rtx4080.jpg",
    specs: "16GB GDDR6X, PCIe 4.0",
  },
  {
    id: 3,
    name: "AMD RX 7900 XTX",
    price: 999.99,
    image: "/images/gpus/rx7900xtx.jpg",
    specs: "24GB GDDR6, PCIe 4.0",
  },
  {
    id: 4,
    name: "AMD RX 7800 XT",
    price: 499.99,
    image: "/images/gpus/rx7800xt.jpg",
    specs: "16GB GDDR6, PCIe 4.0",
  },
  {
    id: 5,
    name: "NVIDIA RTX 4070",
    price: 599.99,
    image: "/images/gpus/rtx4070.jpg",
    specs: "12GB GDDR6X, PCIe 4.0",
  },
  {
    id: 6,
    name: "NVIDIA RTX 4060",
    price: 299.99,
    image: "/images/gpus/rtx4060.jpg",
    specs: "8GB GDDR6, PCIe 4.0",
  },
  {
    id: 7,
    name: "AMD RX 7700 XT",
    price: 449.99,
    image: "/images/gpus/rx7700xt.jpg",
    specs: "12GB GDDR6, PCIe 4.0",
  },
  {
    id: 8,
    name: "NVIDIA RTX 3050",
    price: 249.99,
    image: "/images/gpus/rtx3050.jpg",
    specs: "8GB GDDR6, PCIe 4.0",
  },
  {
    id: 5,
    name: "NVIDIA BUDGET PACK",
    price: 2,
    image: "/images/gpus/budget.png",
    specs: "Nvidia GeForce GT 1030 DDR4 ",
  },
];

export default products;
