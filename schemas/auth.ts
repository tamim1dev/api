import {
  object,
  string,
  pipe,
  minLength,
  email,
  type InferOutput,
} from "valibot";

export const LoginSchema = object({
  email: pipe(string(), email()),
  password: pipe(string(), minLength(7)),
});

export type LoginType = InferOutput<typeof LoginSchema>;
