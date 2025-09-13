import { Router } from "express";
import {
  deleteUser,
  registerUser,
  updateUserPassword,
} from "../controllers/users";
import { jwtMiddleware } from "../middlewares/jwtMiddleware";

const usersRouter = Router();

usersRouter
  .post("/register", registerUser)
  .patch("/update", jwtMiddleware, updateUserPassword)
  .delete("/delete", jwtMiddleware, deleteUser);

export default usersRouter;
