import { Router } from "express";
import { getAllOrders, getOrderProducts } from "../controllers/orders-controller.js";

const router = Router();

router.get("/", getAllOrders);

router.get("/:orderId/products", getOrderProducts);

export default router;