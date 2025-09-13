import {
  object,
  string,
  pipe,
  minLength,
  regex,
  type InferOutput,
} from "valibot";

export const msRegex = /^\d+(\.\d+)?[smhdw]|^\d+ms$/;

export const AppConfigSchema = object({
  version: pipe(string(), minLength(1)),
  port: pipe(string(), minLength(1)),
  db_url: pipe(string(), minLength(1)),
  jwt_secret: pipe(string(), minLength(1)),
  jwt_timeout: pipe(string(), minLength(1), regex(msRegex)),
});

export type AppConfigType = InferOutput<typeof AppConfigSchema>;
