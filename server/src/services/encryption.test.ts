import { afterEach, describe, expect, it } from "vitest";
import { decrypt, decryptIfEncrypted, encrypt, isEncrypted } from "./encryption.js";

describe("OAuth token encryption", () => {
  const previousKey = process.env.TOKEN_ENCRYPTION_KEY;

  afterEach(() => {
    if (previousKey === undefined) delete process.env.TOKEN_ENCRYPTION_KEY;
    else process.env.TOKEN_ENCRYPTION_KEY = previousKey;
  });

  it("encrypts and decrypts a token using AES-256-GCM", () => {
    process.env.TOKEN_ENCRYPTION_KEY = Buffer.alloc(32, 7).toString("base64");
    const token = "test-oauth-access-token";
    const encrypted = encrypt(token);
    expect(isEncrypted(encrypted)).toBe(true);
    expect(encrypted).not.toContain(token);
    expect(decrypt(encrypted)).toBe(token);
    expect(decryptIfEncrypted(encrypted)).toBe(token);
  });

  it("does not double-encrypt an existing encrypted value", () => {
    process.env.TOKEN_ENCRYPTION_KEY = Buffer.alloc(32, 8).toString("base64");
    const encrypted = encrypt("test-refresh-token");
    expect(encrypt(encrypted)).toBe(encrypted);
  });

  it("preserves legacy plaintext values during migration compatibility", () => {
    expect(isEncrypted("legacy-plaintext-token")).toBe(false);
    expect(decryptIfEncrypted("legacy-plaintext-token")).toBe("legacy-plaintext-token");
  });

  it("rejects tampered ciphertext", () => {
    process.env.TOKEN_ENCRYPTION_KEY = Buffer.alloc(32, 9).toString("base64");
    const encrypted = encrypt("tamper-check");
    const parts = encrypted.split(":");
    parts[2] = (parts[2].startsWith("A") ? "B" : "A") + parts[2].slice(1);
    const changed = parts.join(":");
    expect(() => decrypt(changed)).toThrow("Failed to decrypt value.");
  });
});
