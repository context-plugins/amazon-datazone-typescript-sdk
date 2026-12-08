import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The OAuth2 grant type of the OAuth2 properties to update. */
export const OAuth2GrantTypeOAuth2PropertiesPatch = {
  AuthorizationCode: "AUTHORIZATION_CODE",
  ClientCredentials: "CLIENT_CREDENTIALS",
  JwtBearer: "JWT_BEARER",
} as const;
export type OAuth2GrantTypeOAuth2PropertiesPatch =
  | (typeof OAuth2GrantTypeOAuth2PropertiesPatch)[keyof typeof OAuth2GrantTypeOAuth2PropertiesPatch]
  | (string & {});

export const oAuth2GrantTypeOAuth2PropertiesPatchSchema: EnumSchema<OAuth2GrantTypeOAuth2PropertiesPatch> =
  s.enumOf<OAuth2GrantTypeOAuth2PropertiesPatch>(OAuth2GrantTypeOAuth2PropertiesPatch);
