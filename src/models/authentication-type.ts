import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The authentication type of a connection. */
export const AuthenticationType = {
  Basic: "BASIC",
  Oauth2: "OAUTH2",
  Custom: "CUSTOM",
} as const;
export type AuthenticationType = (typeof AuthenticationType)[keyof typeof AuthenticationType] | (string & {});

export const authenticationTypeSchema: EnumSchema<AuthenticationType> =
  s.enumOf<AuthenticationType>(AuthenticationType);
