import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectionCredentials = {
  /** The access key ID of a connection. */
  accessKeyId?: string;
  /** The secret access key of a connection. */
  secretAccessKey?: string;
  /** The session token of a connection credentials. */
  sessionToken?: string;
  /** The expiration of the connection credentials. */
  expiration?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionCredentialsSchema: Schema<ConnectionCredentials> = s.object<ConnectionCredentials>(
  {
    accessKeyId: s.optional(s.string()),
    secretAccessKey: s.optional(s.string()),
    sessionToken: s.optional(s.string()),
    expiration: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
