# OAuth token encryption deployment runbook

This runbook applies to the Anna Edition branch only until its changes are deliberately promoted.

## Required secret

Generate a dedicated 32-byte key locally:

```bash
openssl rand -base64 32
```

Add the resulting value to the backend deployment environment as `TOKEN_ENCRYPTION_KEY`. Do not commit it, paste it into GitHub issues, or reuse the JWT secret. Keep a protected offline backup. Loss of this key makes encrypted OAuth credentials unrecoverable; rotation requires a controlled decrypt-and-reencrypt migration.

## Safe rollout

1. Back up the MongoDB database and verify that the backup can be restored.
2. Add `TOKEN_ENCRYPTION_KEY` to the backend environment before deploying the encryption-enabled build.
3. Deploy the Anna backend branch to an isolated/staging service first. Do not point the Anna build at the production database until migration and integration tests have passed.
4. Run from the server directory against the intended database: `npm run migrate:encrypt-connected-account-tokens`.
5. Confirm the migration reports the expected number of scanned accounts and encrypted token fields. Re-run it; a second run should report zero additional encrypted fields.
6. Verify Gmail and Outlook status, refresh, sync, send, and disconnect flows using test accounts. Confirm stored `accessToken` and `refreshToken` values in MongoDB use the `v1:` AES-256-GCM envelope and are not plaintext.
7. Keep the same key across restarts and deployments. Never rotate or replace it without a tested re-encryption plan.
8. Only after these checks should the deployment be considered ready for live mailbox credentials.

## Compatibility

The schema getter can read existing plaintext values during the migration window. The schema setter encrypts new and updated values. This compatibility behavior is temporary: verify the migration completed before accepting production use. Raw MongoDB/lean reads return ciphertext and must not be used to pass token values to providers.

## Important

The migration modifies stored OAuth credentials. Run it only against the intended database after a verified backup. The repository change does not run the migration, configure the hosting secret, or deploy the service automatically.
