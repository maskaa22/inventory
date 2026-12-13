import { Router } from "express";
import { isEmailAvailable, isUserExists } from "../middleware/auth-middleware.js";
import { login, register } from "../controllers/auth-controller.js";

const router = Router();

router.post("/register", isEmailAvailable, register);

router.post("/login", isUserExists, login);

export default router;
