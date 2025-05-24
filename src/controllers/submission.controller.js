import { asyncHandler } from "../utils/asyncHandler.js";
import { apiError } from "../utils/apiError.js";
import { apiResponse } from "../utils/apiResponse.js";
import { db } from "../config/db.js";

const getAllSubmission = asyncHandler(async (req, res) => {});
const getSubmissionsForProblem = asyncHandler(async (req, res) => {});
const getAllTheSubmissionsForProblem = asyncHandler(async (req, res) => {});

export {
  getAllSubmission,
  getSubmissionsForProblem,
  getAllTheSubmissionsForProblem,
};
