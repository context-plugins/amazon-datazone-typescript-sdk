import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authenticationTypeSchema, type AuthenticationType } from "./authentication-type.js";
import { oAuth2PropertiesSchema, type OAuth2Properties } from "./oauth2-properties.js";

export type AuthenticationConfiguration = {
  /** The authentication type of a connection. */
  authenticationType?: AuthenticationType;
  /** The secret ARN of a connection. */
  secretArn?: string;
  oAuth2Properties?: OAuth2Properties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authenticationConfigurationSchema: Schema<AuthenticationConfiguration> =
  s.object<AuthenticationConfiguration>(
    {
      authenticationType: s.optional(s.lazy(() => authenticationTypeSchema)),
      secretArn: s.optional(s.string()),
      oAuth2Properties: s.optional(s.lazy(() => oAuth2PropertiesSchema)),
    },
    { additionalProperties: s.json() },
  );
