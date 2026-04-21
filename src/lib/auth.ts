import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
//S9t5NBWOCuamM768
const client = new MongoClient(
  "mongodb+srv://better-auth:S9t5NBWOCuamM768@cluster0.l9ikg.mongodb.net/better-auth?appName=Cluster0",
);
const db = client.db();

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client,
  }),
  emailAndPassword: {
    enabled: true,
  },
});
