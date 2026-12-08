import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AuthorizationCodeProperties = {
  /** The authorization code of a connection. */
  authorizationCode?: string;
  /** The redirect URI of a connection. */
  redirectUri?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authorizationCodePropertiesSchema: Schema<AuthorizationCodeProperties> =
  s.object<AuthorizationCodeProperties>(
    {
      authorizationCode: s.optional(s.string()),
      redirectUri: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
