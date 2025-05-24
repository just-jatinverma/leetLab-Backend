import { Router } from "express";

import { verifyJwt } from "../middleware/auth.middleware.js";

import {
  getAllSubmission,
  getSubmissionsForProblem,
  getAllTheSubmissionsForProblem,
} from "../controllers/submission.controller.js";

const router = Router();

router.use(verifyJwt);

router.get("/get-all-submissions", getAllSubmission);

router.get("/get-submission/:problemId", getSubmissionsForProblem);

router.get("/get-submissions-count/:problemId", getAllTheSubmissionsForProblem);

export default router;
