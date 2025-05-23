import { Router } from "express";

import { verifyJwt } from "../middleware/auth.middleware.js";

import { executeCode } from "../controllers/executeCode.controller.js";

const router = Router();

router.post("/", verifyJwt, executeCode);

export default router;
