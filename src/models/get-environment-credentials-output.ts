import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetEnvironmentCredentialsOutput = {
  /** The access key ID of the environment. */
  accessKeyId?: string;
  /** The secret access key of the environment credentials. */
  secretAccessKey?: string;
  /** The session token of the environment credentials. */
  sessionToken?: string;
  /** The expiration timestamp of the environment credentials. */
  expiration?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEnvironmentCredentialsOutputSchema: Schema<GetEnvironmentCredentialsOutput> =
  s.object<GetEnvironmentCredentialsOutput>(
    {
      accessKeyId: s.optional(s.string()),
      secretAccessKey: s.optional(s.string()),
      sessionToken: s.optional(s.string()),
      expiration: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
