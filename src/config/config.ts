import dotenv from "dotenv";

dotenv.config();

export const config = {
  ups: {
    clientId: process.env.UPS_CLIENT_ID!,
    clientSecret: process.env.UPS_CLIENT_SECRET!,
    baseUrl: process.env.UPS_BASE_URL!,
    authUrl: process.env.UPS_AUTH_URL!,
  },
  http: {
    timeout: Number(process.env.HTTP_TIMEOUT || 5000),
  },
};
