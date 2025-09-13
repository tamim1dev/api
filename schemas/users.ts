import {
  object,
  string,
  pipe,
  minLength,
  email,
  type InferOutput,
} from "valibot";

export const UserRegisterSchema = object({
  username: pipe(string(), minLength(5)),
  email: pipe(string(), email()),
  password: pipe(string(), minLength(7)),
});

export const UserPasswordUpdateSchema = object({
  id: string(),
  password: pipe(string(), minLength(7)),
});

export const UserDeleteSchema = object({
  id: string(),
});

export type UserRegisterType = InferOutput<typeof UserRegisterSchema>;
export type UserDeleteType = InferOutput<typeof UserDeleteSchema>;
export type UserPasswordUpdateType = InferOutput<
  typeof UserPasswordUpdateSchema
>;
