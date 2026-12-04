import { Schema, model, type InferSchemaType } from "mongoose";
import { decryptIfEncrypted, encrypt } from "../services/encryption.js";

const connectedAccountSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    provider: { type: String, enum: ["gmail", "outlook"], required: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    connected: { type: Boolean, default: true },
    accessToken: {
      type: String,
      default: null,
      set: (value: string | null) => value ? encrypt(value) : value,
      get: (value: string | null) => value ? decryptIfEncrypted(value) : value,
    },
    refreshToken: {
      type: String,
      default: null,
      set: (value: string | null) => value ? encrypt(value) : value,
      get: (value: string | null) => value ? decryptIfEncrypted(value) : value,
    },
    expiresAt: { type: Date },
    lastSyncAt: { type: Date },
    syncStatus: { type: String, enum: ["idle", "syncing", "error"], default: "idle" },
    lastError: { type: String, default: "" },
  },
  { timestamps: true }
);

connectedAccountSchema.index({ userId: 1, provider: 1 });

export type ConnectedAccountDocument = InferSchemaType<typeof connectedAccountSchema>;
const ConnectedAccountModel = model("ConnectedAccount", connectedAccountSchema);
export default ConnectedAccountModel;
export { ConnectedAccountModel };
