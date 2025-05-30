import { asyncHandler } from '../utils/asyncHandler.js';
import { apiError } from '../utils/apiError.js';
import { apiResponse } from '../utils/apiResponse.js';
import { db } from '../config/db.js';

const createPlayList = asyncHandler(async (req, res) => {
  const { name, description } = req.body;

  if (!name.trim() || !description.trim()) {
    throw new apiError(400, 'Either name or description is missing');
  }

  const playlist = await db.playlist.create({
    data: {
      name: name.trim(),
      description: description.trim(),
      userid: req.user.id,
    },
  });

  return res.status(200).json(new apiResponse(200, playlist, 'success'));
});

const getPlayAllListDetails = asyncHandler(async (req, res) => {
  const playlist = await db.playlist.findMany({
    where: { userId: req.user.id },
    include: { problems: { include: { problem: true } } },
  });

  if (playlist) {
    throw new apiError(400, 'playlist not found');
  }

  return res.status(200).json(new apiResponse(200, playlist, 'success'));
});

const getPlayListDetails = asyncHandler(async (req, res) => {
  const { playlistId } = req.params;

  const playlist = await db.playlist.findUnique({
    where: { id: playlistId, userId: req.user.id },
    include: { problems: { include: { problem: true } } },
  });

  return res.status(200).json(new apiResponse(200, playlist, 'success'));
});

const deletePlayList = asyncHandler(async (req, res) => {
  const { playlistId } = req.params;

  const playlist = await db.playlist.delete({
    where: { id: playlistId, userId: req.user.id },
  });

  return res.status(200).json(new apiResponse(200, playlist, 'success'));
});

const addProblemToPlaylist = asyncHandler(async (req, res) => {
  const { playlistId } = req.params;
  const { problemIds } = req.body;

  if (!Array.isArray(problemIds) || problemIds.length === 0) {
    throw new apiError(400, 'Invalid or missing problemIds');
  }

  const problemsInPlaylist = await db.problemInPlaylist.createMany({
    data: problemIds.map((problemId) => ({
      playListId: playlistId,
      problemId,
    })),
  });

  return res.status(200).json(new apiResponse(200, problemsInPlaylist, 'success'));
});
const removeProblemFromPlaylist = asyncHandler(async (req, res) => {
  const { playlistId } = req.params;
  const { problemIds } = req.body;

  if (!Array.isArray(problemIds) || problemIds.length === 0) {
    throw new apiError(400, 'Invalid or missing problemIds');
  }

  const deletedProblem = await db.problemInPlaylist.deleteMany({
    where: {
      playlistId,
      problemId: {
        in: problemIds,
      },
    },
  });

  return res.status(200).json(new apiResponse(200, deletedProblem, 'success'));
});

export {
  getPlayAllListDetails,
  getPlayListDetails,
  createPlayList,
  addProblemToPlaylist,
  deletePlayList,
  removeProblemFromPlaylist,
};
