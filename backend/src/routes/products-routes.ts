import { Router } from "express";
import { deleteProduct, getAllProducts } from "../controllers/products-controller.js";

const router = Router();

router.get("/", getAllProducts);

router.delete("/:id", deleteProduct);

export default router;