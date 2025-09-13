import { type Request, type Response } from "express";
import {
  UserDeleteSchema,
  UserPasswordUpdateSchema,
  UserRegisterSchema,
  type UserDeleteType,
  type UserPasswordUpdateType,
  type UserRegisterType,
} from "../schemas/users";
import { safeParse } from "valibot";
import type { CustomResponse } from "../schemas/internal";
import {
  deleteUserService,
  registerUserService,
  updatePasswordService,
} from "../services/users";

export async function registerUser(
  req: Request<{}, {}, UserRegisterType>,
  res: Response<CustomResponse>
) {
  if (safeParse(UserRegisterSchema, req.body)) {
    const status = await registerUserService(req.body);
    if (status.status === "OK") {
      res.json({ status: "OK", message: "User created", data: status.data });
    } else {
      throw new Error("DB error");
    }
  } else {
    throw new Error("Invalid request body");
  }
}

export async function updateUserPassword(
  req: Request<{}, {}, UserPasswordUpdateType>,
  res: Response<CustomResponse>
) {
  if (safeParse(UserPasswordUpdateSchema, req.body)) {
    const status = await updatePasswordService(req.body);
    if (status === "OK") {
      res.json({ status: "OK", message: "Password Updated" });
    } else {
      throw new Error("Update password failed");
    }
  } else {
    throw new Error("Invalid request body");
  }
}

export async function deleteUser(
  req: Request<{}, {}, UserDeleteType>,
  res: Response<CustomResponse>
) {
  if (safeParse(UserDeleteSchema, req.body)) {
    const status = await deleteUserService(req.body);
    if (status === "OK") {
      res.json({ status: "OK", message: "User deleted" });
    } else {
      throw new Error("Delete error");
    }
  } else {
    throw new Error("Invalid request body");
  }
}
