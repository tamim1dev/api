import { type Request } from "express";

export interface CustomResponse {
  status: "OK" | "FAILED";
  message?: string;
  data?: any;
}

export interface JwtPayload {
  userId: string;
  email: string;
  iat?: number;
  exp?: number;
}

export interface AuthRequest extends Request {
  user?: JwtPayload;
}
