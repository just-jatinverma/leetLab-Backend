import { asyncHandler } from "../utils/asyncHandler.js";
import { apiError } from "../utils/apiError.js";
import jwt from "jsonwebtoken";
import { db } from "../config/db.js";
import { constants } from "../config/constants.js";

export const verifyJwt = asyncHandler(async (req, res, next) => {
  const token =
    req.cookies?.accessToken ||
    req.header("Authorization")?.replace("Bearer ", "");

  if (!token) {
    throw new apiError(401, "Unauthorized - No token provided");
  }

  let decoded;

  try {
    decoded = jwt.verify(token, constants.accessTokenSecret);
  } catch (error) {
    throw new apiError(401, "Unauthorized - Invalid token");
  }

  const user = await db.user.findUnique({
    where: {
      id: decoded.id,
    },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      image: true,
    },
  });

  if (!user) {
    throw new apiError(404, "Unauthorized - User not found");
  }

  req.user = user;

  next();
});

export const checkAdmin = asyncHandler(async (req, res, next) => {
  const userId = req.user.id;

  const user = await db.user.findUnique({
    where: {
      id: userId,
    },
    select: {
      role: true,
    },
  });

  if (!user || user.role !== "ADMIN") {
    throw new apiError(403, "Access denied - Admins only");
  }

  next();
});
