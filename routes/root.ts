import { Router } from "express";
import config from "../utils/config";
import usersRouter from "./users";
import authRouter from "./auth";
import postsRouter from "./posts";

const rootRouter = Router();

// healthcheck
rootRouter.get("/", (req, res) => {
  res.send("OK");
});

// other branches
rootRouter.use(`/api/${config.version}/auth/`, authRouter);
rootRouter.use(`/api/${config.version}/users/`, usersRouter);
rootRouter.use(`/api/${config.version}/posts/`, postsRouter);

export default rootRouter;
