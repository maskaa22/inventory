import { Router } from "express";
import { deleteOrder, getAllOrders, getOrderProducts } from "../controllers/orders-controller.js";

const router = Router();

router.get("/", getAllOrders);

router.get("/:orderId/products", getOrderProducts);

router.delete("/:orderId", deleteOrder);

export default router;