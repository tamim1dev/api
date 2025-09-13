import { MongoClient } from "mongodb";
import config from "./config";

export const client = new MongoClient(config.db_url);

async function connectDb() {
  try {
    await client.connect();
  } catch {
    throw new Error("Db error");
  }
}

export default connectDb;
