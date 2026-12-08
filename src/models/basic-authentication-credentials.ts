import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BasicAuthenticationCredentials = {
  /** The user name for the connecion. */
  userName?: string;
  /** The password for a connection. */
  password?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const basicAuthenticationCredentialsSchema: Schema<BasicAuthenticationCredentials> =
  s.object<BasicAuthenticationCredentials>(
    {
      userName: s.optional(s.string()),
      password: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
