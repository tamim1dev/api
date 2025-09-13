import { type Request, type Response } from "express";
import type { LoginType } from "../schemas/auth";
import type { CustomResponse } from "../schemas/internal";
import { getUserInfo } from "../services/users";
import argon2 from "argon2";
import { generateToken } from "../utils/jwt";

export async function login(
  req: Request<{}, {}, LoginType>,
  res: Response<CustomResponse>
) {
  try {
    const { email, password } = req.body;

    // Input validation
    if (!email || !password) {
      res.status(400).json({
        status: "FAILED",
        message: "Email and password are required",
      });
      return;
    }

    // Find user
    const user = await getUserInfo(email);
    if (!user) {
      throw new Error("No user found");
    }

    // Verify password
    const isPasswordValid = await argon2.verify(user.password, password);
    if (!isPasswordValid) {
      throw new Error("Invalid password");
    }

    // Generate token
    const token = generateToken({
      userId: user.id,
      email: user.email,
    });

    // Return response
    res.status(200).json({
      status: "OK",
      message: "Login successful",
      data: {
        token,
        user: {
          id: user.id,
          email: user.email,
        },
      },
    });
  } catch (err: any) {
    throw new Error(err.message);
  }
}
