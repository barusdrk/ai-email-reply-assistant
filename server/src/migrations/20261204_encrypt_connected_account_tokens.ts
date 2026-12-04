import "dotenv/config";
import mongoose from "mongoose";
import { encrypt, isEncrypted } from "../services/encryption.js";

async function migrate() {
  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) throw new Error("MONGODB_URI is not configured.");
  if (!process.env.TOKEN_ENCRYPTION_KEY) throw new Error("TOKEN_ENCRYPTION_KEY is not configured.");
  await mongoose.connect(mongoUri);
  const db = mongoose.connection.db;
  if (!db) throw new Error("MongoDB database connection is not available.");
  const accounts = db.collection("connectedaccounts");
  let scanned = 0;
  let encryptedFields = 0;

  try {
    for await (const account of accounts.find({}, { projection: { _id: 1, accessToken: 1, refreshToken: 1 } })) {
      scanned += 1;
      const update: Record<string, string> = {};
      if (typeof account.accessToken === "string" && account.accessToken && !isEncrypted(account.accessToken)) update.accessToken = encrypt(account.accessToken);
      if (typeof account.refreshToken === "string" && account.refreshToken && !isEncrypted(account.refreshToken)) update.refreshToken = encrypt(account.refreshToken);
      if (Object.keys(update).length) {
        await accounts.updateOne({ _id: account._id }, { $set: update });
        encryptedFields += Object.keys(update).length;
      }
    }
    console.log("CONNECTED ACCOUNT TOKEN ENCRYPTION MIGRATION COMPLETE", { scanned, encryptedFields });
  } finally {
    await mongoose.disconnect();
  }
}

migrate().catch(async (error) => {
  console.error("CONNECTED ACCOUNT TOKEN ENCRYPTION MIGRATION FAILED:", error);
  await mongoose.disconnect().catch(() => undefined);
  process.exitCode = 1;
});
