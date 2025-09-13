import express, {
  type NextFunction,
  type Request,
  type Response,
} from "express";
import cors from "cors";
import config, { initConfig } from "./utils/config";
import connectDb from "./utils/db";
import rootRouter from "./routes/root";
import type { CustomResponse } from "./schemas/internal";

const app = express();

// global middlewares
app.use(cors());
app.use(express.json());

// subscribe root router
app.use("/", rootRouter);

// global error catcher
app.use(
  (
    err: Error,
    req: Request,
    res: Response<CustomResponse>,
    next: NextFunction
  ) => {
    console.error(err.message);

    res.status(500).json({
      status: "FAILED",
      message: err.message || "Internal Server Error",
    });
  }
);

// boot application
async function boot() {
  try {
    initConfig();
    await connectDb();
  } catch (e: any) {
    throw new Error(e.message);
  }
}

// start
boot()
  .then(() => {
    app.listen(config.port);
  })
  .catch((e: any) => {
    console.error(e.message);
    process.exit(-1);
  });
