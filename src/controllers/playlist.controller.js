import { asyncHandler } from "../utils/asyncHandler.js";
import { apiError } from "../utils/apiError.js";
import { apiResponse } from "../utils/apiResponse.js";
import { db } from "../config/db.js";

const getPlayAllListDetails = asyncHandler(async (req, res) => {});
const getPlayListDetails = asyncHandler(async (req, res) => {});
const createPlayList = asyncHandler(async (req, res) => {});
const deletePlayList = asyncHandler(async (req, res) => {});
const addProblemToPlaylist = asyncHandler(async (req, res) => {});
const removeProblemFromPlaylist = asyncHandler(async (req, res) => {});

export {
  getPlayAllListDetails,
  getPlayListDetails,
  createPlayList,
  addProblemToPlaylist,
  deletePlayList,
  removeProblemFromPlaylist,
};
