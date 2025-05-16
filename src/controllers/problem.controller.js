import { asyncHandler } from "../utils/asyncHandler.js";
import { apiError } from "../utils/apiError.js";
import { apiResponse } from "../utils/apiResponse.js";
import { db } from "../config/db.js";
import {
  getJudge0LanguageId,
  poleBatchResults,
  submitBatch,
} from "../utils/judge0.js";

const createProblem = asyncHandler(async (req, res) => {
  const {
    title,
    description,
    difficulty,
    tags,
    examples,
    constraints,
    testcases,
    codeSnippets,
    referenceSolutions,
  } = req.body;

  for (const [language, solutionCode] of Object.entries(referenceSolutions)) {
    const languageId = getJudge0LanguageId(language);

    if (!languageId) {
      throw new apiError(400, `Language ${language} is not supported`);
    }

    const submissions = testcases.map(({ input, output }) => ({
      source_code: solutionCode,
      language_id: languageId,
      stdin: input,
      expected_output: output,
    }));

    const submissionResult = await submitBatch(submissions);
    const tokens = submissionResult.map((r) => r.token);

    const results = await poleBatchResults(tokens);

    for (let i = 0; i < results.length; i++) {
      const res = results[i];

      if (res.status.id !== 3) {
        throw new apiError(
          400,
          `Reference solution failed for language ${language} on testcase ${
            i + 1
          }: Status - ${res.status.description}`
        );
      }
    }
  }

  const newProblem = await db.create({
    data: {
      title,
      description,
      difficulty,
      tags,
      examples,
      constraints,
      testcases,
      codeSnippets,
      referenceSolutions,
      userId: req.user.id,
    },
  });

  return res
    .status(201)
    .json(new apiResponse(201, newProblem, "Problem Created Successfully"));
});

const deleteProblem = asyncHandler(async (req, res) => {});

const getAllProblems = asyncHandler(async (req, res) => {});

const getAllProblemsSolvedByUser = asyncHandler(async (req, res) => {});

const getProblemById = asyncHandler(async (req, res) => {});

const updateProblem = asyncHandler(async (req, res) => {});

export {
  createProblem,
  deleteProblem,
  getAllProblems,
  getAllProblemsSolvedByUser,
  getProblemById,
  updateProblem,
};
