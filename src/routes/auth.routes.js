import { Router } from "express";
import {
  register,
  login,
  logout,
  getProfile,
} from "../controllers/auth.controller.js";
import { verifyJwt } from "../middleware/auth.middleware.js";
const router = Router();

router.post("/register", register);

router.post("/login", login);

router.use(verifyJwt);

router.post("/logout", logout);

router.get("/me", getProfile);

export default router;
