import { asyncHandler } from '../utils/asyncHandler.js';
import { apiError } from '../utils/apiError.js';
import { apiResponse } from '../utils/apiResponse.js';
import { db } from '../config/db.js';

const getAllSubmission = asyncHandler(async (req, res) => {
  const userId = req.user.id;

  const submissions = await db.submission.findMany({ where: { userId } });

  if (!submissions || submissions.length === 0) {
    throw new apiError(404, 'No submissions found');
  }

  return res.status(200).json(new apiResponse(200, submissions, 'success'));
});
const getSubmissionsForProblem = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const { problemId } = req.params;

  const submission = await db.submission.findMany({ where: { userId, problemId } });

  if (!submission) {
    throw new apiError(404, 'found nothing');
  }

  return res.status(200).json(new apiResponse(200, submission, 'success'));
});
const getAllTheSubmissionsForProblem = asyncHandler(async (req, res) => {
  const { problemId } = req.params;

  const submission = await db.submission.findMany({ where: { problemId } });

  if (!submission) {
    throw new apiError(404, 'found nothing');
  }

  return res.status(200).json(new apiResponse(200, submission, 'success'));
});

export { getAllSubmission, getSubmissionsForProblem, getAllTheSubmissionsForProblem };
