import { asyncHandler } from "../utils/asyncHandler.js";
import { apiError } from "../utils/apiError.js";
import { apiResponse } from "../utils/apiResponse.js";
import { db } from "../config/db.js";

const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  if (!name?.trim() || !email?.trim() || !password?.trim()) {
    throw new apiError(400, "All details are required");
  }

  const existingUser =  await db.user.findUnique
});

const login = asyncHandler(async (req, res) => {});

const logout = asyncHandler(async (req, res) => {});

const getProfile = asyncHandler(async (req, res) => {});

export { register, login, logout, getProfile };
