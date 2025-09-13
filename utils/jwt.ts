import jwt from "jsonwebtoken";
import { type JwtPayload } from "../schemas/internal";
import config from "./config";

const JWT_SECRET = config.jwt_secret;
const JWT_EXPIRES_IN = config.jwt_timeout || "1d";

export const generateToken = (
  payload: Omit<JwtPayload, "iat" | "exp">
): string => {
  // @ts-ignore
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
};

export const verifyToken = (token: string): JwtPayload => {
  try {
    return jwt.verify(token, JWT_SECRET) as JwtPayload;
  } catch {
    throw new Error("Invalid or expired token");
  }
};
