import { Router } from "express";
import { getAllOrders } from "../controllers/orders-controller.js";

const router = Router();

router.get("/", getAllOrders);

export default router;