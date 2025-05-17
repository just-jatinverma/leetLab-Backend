import { config } from "dotenv";

config();

const _constants = {
  port: process.env.PORT,
  accessTokenSecret: process.env.ACCESS_TOKEN_SECRET,
  refreshTokenSecret: process.env.REFRESH_TOKEN_SECRET,
  nodeEnv: process.env.NODE_ENV,
  judge0ApiUrl: process.env.JUDGE0_API_URL,
};

export const constants = Object.freeze(_constants);
