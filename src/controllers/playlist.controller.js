import { asyncHandler } from '../utils/asyncHandler.js';
import { apiError } from '../utils/apiError.js';
import { apiResponse } from '../utils/apiResponse.js';
import { db } from '../config/db.js';

/**
 * Create a new playlist for the logged-in user.
 */
const createPlayList = asyncHandler(async (req, res) => {
  const { name, description } = req.body;

  if (!name?.trim() || !description?.trim()) {
    throw new apiError(400, 'Playlist name and description are required.');
  }

  const playlist = await db.playlist.create({
    data: {
      name: name.trim(),
      description: description.trim(),
      user: { connect: { id: req.user.id } },
    },
  });

  return res.status(201).json(new apiResponse(201, playlist, 'Playlist created successfully.'));
});

/**
 * Get details of all playlists for the logged-in user.
 */
const getPlayAllListDetails = asyncHandler(async (req, res) => {
  const playlists = await db.playlist.findMany({
    where: { userId: req.user.id },
    include: {
      problems: {
        include: { problem: true },
      },
    },
  });

  if (!playlists.length) {
    throw new apiError(404, 'No playlists found for this user.');
  }

  return res.status(200).json(new apiResponse(200, playlists, 'Playlists fetched successfully.'));
});

/**
 * Get details for a specific playlist for the logged-in user.
 */
const getPlayListDetails = asyncHandler(async (req, res) => {
  const { playlistId } = req.params;

  const playlist = await db.playlist.findFirst({
    where: { id: playlistId, userId: req.user.id },
    include: {
      problems: {
        include: { problem: true },
      },
    },
  });

  if (!playlist) {
    throw new apiError(404, 'Playlist not found or access unauthorized.');
  }

  return res
    .status(200)
    .json(new apiResponse(200, playlist, 'Playlist details fetched successfully.'));
});

/**
 * Delete a playlist belonging to the logged-in user.
 */
const deletePlayList = asyncHandler(async (req, res) => {
  const { playlistId } = req.params;

  const result = await db.playlist.deleteMany({
    where: { id: playlistId, userId: req.user.id },
  });

  if (!result.count) {
    throw new apiError(404, 'Playlist not found or access unauthorized.');
  }

  return res.status(200).json(new apiResponse(200, null, 'Playlist deleted successfully.'));
});

const addProblemToPlaylist = asyncHandler(async (req, res) => {
  const { playlistId } = req.params;
  const { problemIds } = req.body;

  if (!Array.isArray(problemIds) || !problemIds.length) {
    throw new apiError(400, 'Invalid or missing problemIds.');
  }

  const playlist = await db.playlist.findFirst({
    where: { id: playlistId, userId: req.user.id },
  });

  if (!playlist) {
    throw new apiError(404, 'Playlist not found or access unauthorized.');
  }

  const result = await db.problemInPlaylist.createMany({
    data: problemIds.map((problemId) => ({
      playlistId: playlistId,
      problemId,
    })),
    skipDuplicates: true,
  });

  return res
    .status(200)
    .json(new apiResponse(200, result, 'Problems added to playlist successfully.'));
});

/**
 * Remove problems from a playlist.
 */
const removeProblemFromPlaylist = asyncHandler(async (req, res) => {
  const { playlistId } = req.params;
  const { problemIds } = req.body;

  if (!Array.isArray(problemIds) || !problemIds.length) {
    throw new apiError(400, 'Invalid or missing problemIds.');
  }

  const playlist = await db.playlist.findFirst({
    where: { id: playlistId, userId: req.user.id },
  });

  if (!playlist) {
    throw new apiError(404, 'Playlist not found or access unauthorized.');
  }

  const result = await db.problemInPlaylist.deleteMany({
    where: {
      playlistId: playlistId,
      problemId: { in: problemIds },
    },
  });

  return res
    .status(200)
    .json(new apiResponse(200, result, 'Problems removed from playlist successfully.'));
});

// Export all handlers
export {
  createPlayList,
  getPlayAllListDetails,
  getPlayListDetails,
  deletePlayList,
  addProblemToPlaylist,
  removeProblemFromPlaylist,
};
