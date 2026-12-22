export type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  image_url?: string;
  description?: string;
  [key: string]: any;
};
const products = [
  {
    id: "1",
    name: "Kaos Naraka",
    price: 150000,
    image: "https://picsum.photos/seed/naraka-kaos/600/600",
    image_url: "https://picsum.photos/seed/naraka-kaos/600/600",
    description: "Kaos Naraka adem, enak dinggo nongkrong.",
  },
  {
    id: "2",
    name: "Hoodie Naraka",
    price: 350000,
    image: "https://picsum.photos/seed/naraka-hoodie/600/600",
    image_url: "https://picsum.photos/seed/naraka-hoodie/600/600",
    description: "Hoodie Naraka anget, cocok gawe udan-udan.",
  },
  {
    id: "3",
    name: "Topi Naraka",
    price: 120000,
    image: "https://picsum.photos/seed/naraka-topi/600/600",
    image_url: "https://picsum.photos/seed/naraka-topi/600/600",
    description: "Topi Naraka stylish, anti panas.",
  },
];

export async function getProducts() {
  return products;
}

export async function getProductById(id: string) {
  const all = await getProducts();
  return all.find((p) => p.id === id) ?? null;
}