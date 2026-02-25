import { Router } from "express";
import {
  createSingleProduct,
  deleteSingleProduct,
  getSingleProduct,
  listProducts,
  updateSingleProduct
} from "../controllers/productController";

const productRouter = Router();

productRouter.get("/", listProducts);
productRouter.get("/:id", getSingleProduct);
productRouter.post("/", createSingleProduct);
productRouter.put("/:id", updateSingleProduct);
productRouter.delete("/:id", deleteSingleProduct);

export default productRouter;
