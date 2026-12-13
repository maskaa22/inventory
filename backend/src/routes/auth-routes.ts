import { Router } from "express";
import {
  isAuthenticated,
  isEmailAvailable,
  isUserExists,
} from "../middleware/auth-middleware.js";
import {
  getMe,
  login,
  logout,
  refresh,
  register,
} from "../controllers/auth-controller.js";

const router = Router();

router.post("/register", isEmailAvailable, register);

router.post("/login", isUserExists, login);

router.get("/me", isAuthenticated, getMe);

router.post("/logout", logout);

router.post("/refresh", refresh);

export default router;
