import { asyncHandler } from '../utils/asyncHandler.js';
import { apiError } from '../utils/apiError.js';
import { apiResponse } from '../utils/apiResponse.js';
import { db } from '../config/db.js';
import { getJudge0LanguageId, pollBatchResults, submitBatch } from '../utils/judge0.js';

const checkReferenceSolution = async (referenceSolutions, testcases) => {
  for (const [language, solutionCode] of Object.entries(referenceSolutions)) {
    const languageId = getJudge0LanguageId(language);

    if (!languageId) {
    }

    const submissions = testcases.map(({ input, output }) => {
      return {
        source_code: solutionCode,
        language_id: languageId,
        stdin: input,
        expected_output: output,
      };
    });

    const submissionResults = await submitBatch(submissions);

    const tokens = submissionResults.map((res) => res.token);

    const results = await pollBatchResults(tokens);

    for (let i = 0; i < results.length; i++) {
      const result = results[i];

      if (result.status.id !== 3) {
        throw new apiError(400, `Testcase ${i + 1} failed for language ${language}`);
      }
    }

    return tokens;
  }
};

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

  await checkReferenceSolution(referenceSolutions, testcases);

  const newProblem = await db.problem.create({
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

  return res.status(201).json(new apiResponse(201, newProblem, 'New problem is created'));
});

const deleteProblem = asyncHandler(async (req, res) => {
  const { problemId } = req.params;

  const problem = await db.problem.findUnique({ where: { id: problemId } });

  if (!problem) {
    throw new apiError(404, 'No problem found');
  }

  await db.problem.delete({ where: { id: problemId } });

  return res.status(200).json(new apiResponse(200, {}, 'success '));
});

const getAllProblems = asyncHandler(async (req, res) => {
  const problems = await db.problem.findMany({
    include: {
      solvedBy: {
        where: {
          userId: req.user.id,
        },
      },
    },
  });

  if (!problems) {
    throw new apiError(404, 'No problems found');
  }

  return res.status(200).json(new apiResponse(200, problems, 'success '));
});

const getAllProblemsSolvedByUser = asyncHandler(async (req, res) => {
  const problems = await db.user.findMany({
    where: {
      solvedBy: {
        some: {
          userId: req.user.id,
        },
      },
    },
    include: {
      solvedBy: {
        where: {
          userId: req.user.id,
        },
      },
    },
  });

  return res.status(200).json(new apiResponse(200, problems, 'success'));
});

const getProblemById = asyncHandler(async (req, res) => {
  const { problemId } = req.params;

  const problem = await db.problem.findUnique({ where: { id: problemId } });

  if (!problem) {
    throw new apiError(404, 'No problem found');
  }

  return res.status(200).json(new apiResponse(200, problem, 'success '));
});

const updateProblem = asyncHandler(async (req, res) => {
  const { problemId } = req.params;

  const problem = await db.problem.findUnique({ where: { id: problemId } });

  if (!problem) {
    throw new apiError(404, 'No problem found');
  }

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

  await checkReferenceSolution(referenceSolutions, testcases);

  const newProblem = await db.problem.update({
    where: { id: problemId },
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

  return res.status(201).json(new apiResponse(201, newProblem, 'New problem is updated'));
});

export {
  createProblem,
  deleteProblem,
  getAllProblems,
  getAllProblemsSolvedByUser,
  getProblemById,
  updateProblem,
};
