import { Product } from "../types/product";

let nextProductId = 3;

const products: Product[] = [
  { id: 1, name: "Keyboard", price: 49.99 },
  { id: 2, name: "Mouse", price: 24.99 }
];

export const getProducts = (): Product[] => products;

export const getProductById = (id: number): Product | undefined =>
  products.find((item) => item.id === id);

export const createProduct = (name: string, price: number): Product => {
  const newProduct: Product = {
    id: nextProductId++,
    name,
    price
  };

  products.push(newProduct);
  return newProduct;
};

export const updateProduct = (
  product: Product,
  updates: { name?: string; price?: number }
): Product => {
  if (updates.name !== undefined) {
    product.name = updates.name;
  }

  if (updates.price !== undefined) {
    product.price = updates.price;
  }

  return product;
};

export const deleteProductById = (id: number): Product | undefined => {
  const index = products.findIndex((item) => item.id === id);
  if (index === -1) {
    return undefined;
  }

  return products.splice(index, 1)[0];
};
