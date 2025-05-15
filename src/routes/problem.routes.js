import { Router } from "express";

import {
  createProblem,
  deleteProblem,
  getAllProblems,
  getAllProblemsSolvedByUser,
  getProblemById,
  updateProblem,
} from "../controllers/problem.controller.js";

import { verifyJwt, checkAdmin } from "../middleware/auth.middleware.js";

const router = Router();

router.use(verifyJwt);

router.post("/create-problem", checkAdmin, createProblem);

router.get("/get-all-problems", getAllProblems);

router.get("/get-problem/:id", getProblemById);

router.put("/update-problem/:id", checkAdmin, updateProblem);

router.delete("/delete-problem/:id", checkAdmin, deleteProblem);

router.get("/get-solved-problems", getAllProblemsSolvedByUser);

export default router;
