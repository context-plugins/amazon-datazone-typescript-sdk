import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  authorizationCodePropertiesSchema,
  type AuthorizationCodeProperties,
} from "./authorization-code-properties.js";
import { glueOAuth2CredentialsSchema, type GlueOAuth2Credentials } from "./glue-oauth2-credentials.js";
import { oAuth2ClientApplicationSchema, type OAuth2ClientApplication } from "./oauth2-client-application.js";
import { oAuth2GrantTypeSchema, type OAuth2GrantType } from "./oauth2-grant-type.js";

export type OAuth2Properties = {
  /** The OAuth2 grant type of the OAuth2 properties. */
  oAuth2GrantType?: OAuth2GrantType;
  oAuth2ClientApplication?: OAuth2ClientApplication;
  /** The OAuth2 token URL of the OAuth2 properties. */
  tokenUrl?: string;
  /** The OAuth2 token URL parameter map of the OAuth2 properties. */
  tokenUrlParametersMap?: Record<string, string>;
  authorizationCodeProperties?: AuthorizationCodeProperties;
  oAuth2Credentials?: GlueOAuth2Credentials;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const oAuth2PropertiesSchema: Schema<OAuth2Properties> = s.object<OAuth2Properties>(
  {
    oAuth2GrantType: s.optional(s.lazy(() => oAuth2GrantTypeSchema)),
    oAuth2ClientApplication: s.optional(s.lazy(() => oAuth2ClientApplicationSchema)),
    tokenUrl: s.optional(s.string()),
    tokenUrlParametersMap: s.optional(s.record(s.string(), s.string())),
    authorizationCodeProperties: s.optional(s.lazy(() => authorizationCodePropertiesSchema)),
    oAuth2Credentials: s.optional(s.lazy(() => glueOAuth2CredentialsSchema)),
  },
  { additionalProperties: s.json() },
);
