import { Router } from "express";
import { isEmailAvailable } from "../middleware/auth-middleware.js";
import { register } from "../controllers/auth-controller.js";

const router = Router();

router.post("/register", isEmailAvailable, register);

export default router;
