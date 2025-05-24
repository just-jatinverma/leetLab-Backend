import { Router } from "express";

import { verifyJwt } from "../middleware/auth.middleware.js";

import {
  getPlayAllListDetails,
  getPlayListDetails,
  createPlayList,
  addProblemToPlaylist,
  deletePlayList,
  removeProblemFromPlaylist,
} from "../controllers/playlist.controller.js";

const router = Router();

router.use(verifyJwt);

router.get("/", getPlayAllListDetails);

router.get("/:playlistId", getPlayListDetails);

router.post("/create-playlist", createPlayList);

router.post("/:playlistId/add-problem", addProblemToPlaylist);

router.delete("/:playlistId", deletePlayList);

router.delete("/:playlistId/remove-problem", removeProblemFromPlaylist);

export default router;
