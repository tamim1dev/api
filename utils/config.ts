import dotenv from "dotenv";
import { safeParse } from "valibot";
import { AppConfigSchema, type AppConfigType } from "../schemas/config";

dotenv.config();

const config: AppConfigType = {
  version: process.env.VERSION || "",
  port: process.env.PORT || "",
  db_url: process.env.DB_URL || "",
  jwt_secret: process.env.JWT_SECRET || "",
  jwt_timeout: process.env.JWT_TIMEOUT || "",
};

export function initConfig() {
  if (!safeParse(AppConfigSchema, config)) {
    throw new Error("Env error");
  }
}

export default config;
