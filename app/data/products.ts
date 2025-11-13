// app/data/products.ts
export type Product = {
  id: string;
  title: string;
  category: string;
  price: number;
  description: string;
  imageUrl: string;
};

export const products: Product[] = [
  // Pagar Besi Klasik
  {
    id: "pagar-1",
    title: "Pagar Besi Tempa Klasik Motif Floral",
    category: "Pagar",
    price: 2500000,
    description: "Pagar kokoh dengan motif floral elegan",
    imageUrl: "/images/ornamen-pagar-besi-klasik/1.png",
  },
  {
    id: "pagar-2",
    title: "Pagar Besi Tempa Minimalis",
    category: "Pagar",
    price: 2200000,
    description: "Pagar sederhana dengan desain modern",
    imageUrl: "/images/ornamen-pagar-besi-klasik/2.png",
  },
  {
    id: "pagar-3",
    title: "Pagar Besi Tempa Klasik Mewah",
    category: "Pagar",
    price: 3000000,
    description: "Pagar dengan ornamen mewah untuk rumah elit",
    imageUrl: "/images/ornamen-pagar-besi-klasik/3.png",
  },
  // Tambahkan lebih banyak jika diperlukan (hingga 10.png)

  // Pintu Besi Tempa
  {
    id: "pintu-1",
    title: "Pintu Besi Tempa Klasik",
    category: "Pintu",
    price: 3500000,
    description: "Pintu kokoh dengan desain klasik",
    imageUrl: "/images/ornamen-pintu-besi-tempa/1.png",
  },
  {
    id: "pintu-2",
    title: "Pintu Besi Tempa Modern",
    category: "Pintu",
    price: 3200000,
    description: "Pintu dengan finishing modern dan kuat",
    imageUrl: "/images/ornamen-pintu-besi-tempa/2.png",
  },
  // Tambahkan lebih banyak jika diperlukan (hingga 5.png)

  // Tangga Layang Klasik
  {
    id: "tangga-1",
    title: "Tangga Layang Klasik Elegan",
    category: "Tangga Layang",
    price: 5000000,
    description: "Tangga layang dengan desain klasik",
    imageUrl: "/images/tangga-layang-klasik/1.png",
  },
  {
    id: "tangga-2",
    title: "Tangga Layang Minimalis",
    category: "Tangga Layang",
    price: 4500000,
    description: "Tangga layang dengan estetika modern",
    imageUrl: "/images/tangga-layang-klasik/2.png",
  },
  // Tambahkan lebih banyak jika diperlukan (hingga 12.png)

  // Railing
  {
    id: "railing-1",
    title: "Railing Tangga Klasik",
    category: "Railing",
    price: 1800000,
    description: "Railing dengan motif klasik",
    imageUrl: "/images/railing/1.png",
  },
  {
    id: "railing-2",
    title: "Railing Tangga Modern",
    category: "Railing",
    price: 1600000,
    description: "Railing minimalis dengan finishing hitam",
    imageUrl: "/images/railing/2.png",
  },
  // Tambahkan lebih banyak jika diperlukan (hingga 7.png)
];
