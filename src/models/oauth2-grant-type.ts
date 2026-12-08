import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The OAuth2 grant type of the OAuth2 properties. */
export const OAuth2GrantType = {
  AuthorizationCode: "AUTHORIZATION_CODE",
  ClientCredentials: "CLIENT_CREDENTIALS",
  JwtBearer: "JWT_BEARER",
} as const;
export type OAuth2GrantType = (typeof OAuth2GrantType)[keyof typeof OAuth2GrantType] | (string & {});

export const oAuth2GrantTypeSchema: EnumSchema<OAuth2GrantType> = s.enumOf<OAuth2GrantType>(OAuth2GrantType);
