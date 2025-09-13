import type {
  UserDeleteType,
  UserPasswordUpdateType,
  UserRegisterType,
} from "../schemas/users";
import { client } from "../utils/db";
import argon2 from "argon2";
import { ObjectId } from "mongodb";

const usersCollection = client.db("thoughts").collection("users");

export async function registerUserService(data: UserRegisterType) {
  const hash = await argon2.hash(data.password);
  const newData = { ...data, password: hash };
  const res = await usersCollection.insertOne(newData);
  if (res.acknowledged) {
    return { status: "OK", data: res.insertedId };
  } else {
    return { status: "FAILED", data: null };
  }
}

export async function updatePasswordService(data: UserPasswordUpdateType) {
  const hash = await argon2.hash(data.password);
  const res = await usersCollection.updateOne(
    { _id: new ObjectId(data.id) },
    { password: hash }
  );
  if (res.acknowledged) {
    return "OK";
  } else {
    return "FAILED";
  }
}

export async function deleteUserService(data: UserDeleteType) {
  const res = await usersCollection.deleteOne({ _id: new ObjectId(data.id) });
  if (res.acknowledged) {
    return "OK";
  } else {
    return "FAILED";
  }
}

export async function getUserInfo(email: string) {
  const user = await usersCollection.findOne({ email });
  return user;
}
