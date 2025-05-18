import { config } from "dotenv";

config();

const _constants = {
  port: process.env.PORT,
  accessTokenSecret: process.env.ACCESS_TOKEN_SECRET,
  refreshTokenSecret: process.env.REFRESH_TOKEN_SECRET,
  nodeEnv: process.env.NODE_ENV,
  judge0ApiUrl: process.env.JUDGE0_API_URL,
  rapidApiKey: process.env.RAPIDAPI_KEY,
  rapidApiHost: process.env.RAPIDAPI_HOST,
};

export const constants = Object.freeze(_constants);
