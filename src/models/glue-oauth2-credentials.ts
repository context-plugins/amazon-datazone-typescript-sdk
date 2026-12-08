import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GlueOAuth2Credentials = {
  /** The user managed client application client secret of the connection. */
  userManagedClientApplicationClientSecret?: string;
  /** The access token of a connection. */
  accessToken?: string;
  /** The refresh token of the connection. */
  refreshToken?: string;
  /** The jwt token of the connection. */
  jwtToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const glueOAuth2CredentialsSchema: Schema<GlueOAuth2Credentials> = s.object<GlueOAuth2Credentials>(
  {
    userManagedClientApplicationClientSecret: s.optional(s.string()),
    accessToken: s.optional(s.string()),
    refreshToken: s.optional(s.string()),
    jwtToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
