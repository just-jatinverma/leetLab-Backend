import { asyncHandler } from "../utils/asyncHandler.js";
import { apiError } from "../utils/apiError.js";
import { apiResponse } from "../utils/apiResponse.js";
import { db } from "../config/db.js";
import bcrypt from "bcryptjs";
import { UserRole } from "../generated/prisma/index.js";
import jwt from "jsonwebtoken";
import { constants } from "../config/constants.js";

const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  if (!name?.trim() || !email?.trim() || !password?.trim()) {
    throw new apiError(400, "All details are required");
  }

  const existingUser = await db.user.findUnique({ where: { email } });

  if (existingUser) {
    throw new apiError(400, "User already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await db.user.create({
    data: {
      name: name.trim(),
      email: email.trim(),
      password: hashedPassword,
      role: UserRole.USER,
      refreshToken: "",
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
    },
  });

  return res.status(201).json(new apiResponse(201, user, "success"));
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email?.trim() || !password?.trim()) {
    throw new apiError(400, "Email and password are required");
  }

  const user = await db.user.findUnique({
    where: { email },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      password: true,
      image: true,
    },
  });

  if (!user) {
    throw new apiError(404, "User not found");
  }

  const isPasswordCorrect = await bcrypt.compare(password, user.password);

  if (!isPasswordCorrect) {
    throw new apiError(401, "Invalid credentials");
  }

  const accessToken = jwt.sign(
    {
      id: user.id,
      email: user.email,
    },
    constants.accessTokenSecret,
    {
      expiresIn: "15m",
    }
  );

  const refreshToken = jwt.sign(
    {
      id: user.id,
    },
    constants.refreshTokenSecret,
    {
      expiresIn: "1d",
    }
  );

  await db.user.update({ where: { id: user.id }, data: { refreshToken } });

  const { password: _, ...cleanUser } = user;

  const options = {
    httpOnly: true,
    secure: constants.nodeEnv !== "development",
  };

  return res
    .status(200)
    .cookie("accessToken", accessToken, options)
    .cookie("refreshToken", refreshToken, options)
    .json(new apiResponse(200, cleanUser, "User Logged in successfully"));
});

const logout = asyncHandler(async (req, res) => {
  const userId = req.user.id;

  await db.user.update({ where: { id: userId }, data: { refreshToken: "" } });

  const options = {
    httpOnly: true,
    secure: constants.nodeEnv !== "development",
  };

  return res
    .status(200)
    .clearCookie("accessToken", options)
    .clearCookie("refreshToken", options)
    .json(new apiResponse(200, {}, "User successfully logged out"));
});

const getProfile = asyncHandler(async (req, res) => {
  return res
    .status(200)
    .json(new apiResponse(200, req.user, "User authenticated successfully"));
});

export { register, login, logout, getProfile };
