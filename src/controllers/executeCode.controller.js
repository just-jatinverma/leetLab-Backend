import { asyncHandler } from '../utils/asyncHandler.js';
import { apiError } from '../utils/apiError.js';
import { apiResponse } from '../utils/apiResponse.js';
import { db } from '../config/db.js';
import { pollBatchResults, submitBatch, getLanguageName } from '../utils/judge0.js';

export const executeCode = asyncHandler(async (req, res) => {
  const { source_code, language_id, stdin, expected_outputs, problemId } = req.body;
  const userId = req.user.id;

  // 🔍 Validate input early
  if (
    !Array.isArray(stdin) ||
    stdin.length === 0 ||
    !Array.isArray(expected_outputs) ||
    expected_outputs.length !== stdin.length
  ) {
    throw new apiError(400, 'Invalid or missing test cases');
  }

  // 🧩 Prepare batch submissions
  const submissions = stdin.map((input) => ({
    source_code,
    language_id,
    stdin: input,
  }));

  // 🚀 Submit all code test cases in batch
  const submitResponse = await submitBatch(submissions);
  const tokens = submitResponse.map(({ token }) => token);

  // ⏳ Poll until results are ready
  const results = await pollBatchResults(tokens);

  // 🧮 Process results efficiently
  let allPassed = true;
  const detailedResults = results.map((result, i) => {
    const stdout = result.stdout?.trim() || '';
    const expected = expected_outputs[i]?.trim() || '';
    const passed = stdout === expected;
    if (!passed) allPassed = false;

    return {
      testCase: i + 1,
      passed,
      stdout,
      expected,
      stderr: result.stderr || null,
      compileOutput: result.compile_output || null,
      status: result.status?.description || 'Unknown',
      memory: result.memory ? `${result.memory} KB` : null,
      time: result.time ? `${result.time} s` : null,
    };
  });

  // 🎯 Prepare reusable field extractors
  const extract = (key) => detailedResults.map((r) => r[key]);
  const hasAny = (key) => detailedResults.some((r) => r[key]);

  // 💾 Save submission summary
  const submission = await db.submission.create({
    data: {
      userId,
      problemId,
      sourceCode: source_code,
      language: getLanguageName(language_id),
      stdin: stdin.join('\n'),
      stdout: JSON.stringify(extract('stdout')),
      stderr: hasAny('stderr') ? JSON.stringify(extract('stderr')) : null,
      compileOutput: hasAny('compileOutput') ? JSON.stringify(extract('compileOutput')) : null,
      status: allPassed ? 'Accepted' : 'Wrong Answer',
      memory: hasAny('memory') ? JSON.stringify(extract('memory')) : null,
      time: hasAny('time') ? JSON.stringify(extract('time')) : null,
    },
  });

  // 🏆 Upsert solved problem only if all passed
  if (allPassed) {
    await db.problemSolved.upsert({
      where: { userId_problemId: { userId, problemId } },
      update: {},
      create: { userId, problemId },
    });
  }

  // 🧱 Bulk insert test case results
  await db.testCaseResult.createMany({
    data: detailedResults.map((r) => ({
      submissionId: submission.id,
      ...r,
    })),
  });

  // 🔄 Fetch submission with relations for response
  const submissionWithTestCases = await db.submission.findUnique({
    where: { id: submission.id },
    include: { testCases: true },
  });

  // 📤 Send response
  res.status(200).json(new apiResponse(200, submissionWithTestCases, 'Success'));
});
