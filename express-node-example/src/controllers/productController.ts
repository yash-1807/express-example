import { Request, Response } from "express";
import {
  createProduct,
  deleteProductById,
  getProductById,
  getProducts,
  updateProduct
} from "../data/products";
import { Product } from "../types/product";

export const listProducts = (_req: Request, res: Response): void => {
  res.json(getProducts());
};

export const getSingleProduct = (req: Request, res: Response): void => {
  const id = Number(req.query.id);
  const product = getProductById(id);

  if (!product) {
    res.status(404).json({ message: "Product not found" });
    return;
  }

  res.json(product);
};

export const createSingleProduct = (req: Request, res: Response): void => {
  const { name, price } = req.body as Partial<Product>;

  if (!name || typeof name !== "string") {
    res.status(400).json({ message: "Product name is required" });
    return;
  }

  if (typeof price !== "number" || Number.isNaN(price)) {
    res.status(400).json({ message: "Valid product price is required" });
    return;
  }

  const product = createProduct(name, price);
  res.status(201).json(product);
};

export const updateSingleProduct = (req: Request, res: Response): void => {
  const id = Number(req.params.id);
  const { name, price } = req.body as Partial<Product>;
  const product = getProductById(id);

  if (!product) {
    res.status(404).json({ message: "Product not found" });
    return;
  }

  if (name !== undefined && (typeof name !== "string" || name.trim().length === 0)) {
    res.status(400).json({ message: "Product name must be a non-empty string" });
    return;
  }

  if (price !== undefined && (typeof price !== "number" || Number.isNaN(price))) {
    res.status(400).json({ message: "Product price must be a valid number" });
    return;
  }

  const updated = updateProduct(product, { name, price });
  res.json(updated);
};

export const deleteSingleProduct = (req: Request, res: Response): void => {
  const id = Number(req.params.id);
  const deleted = deleteProductById(id);

  if (!deleted) {
    res.status(404).json({ message: "Product not found" });
    return;
  }

  res.json(deleted);
};
