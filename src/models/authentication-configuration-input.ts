import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authenticationTypeSchema, type AuthenticationType } from "./authentication-type.js";
import {
  basicAuthenticationCredentialsSchema,
  type BasicAuthenticationCredentials,
} from "./basic-authentication-credentials.js";
import { oAuth2PropertiesSchema, type OAuth2Properties } from "./oauth2-properties.js";

export type AuthenticationConfigurationInput = {
  /** The authentication type of a connection. */
  authenticationType?: AuthenticationType;
  oAuth2Properties?: OAuth2Properties;
  /** The secret ARN of a connection. */
  secretArn?: string;
  /** The KMS key ARN of a connection. */
  kmsKeyArn?: string;
  basicAuthenticationCredentials?: BasicAuthenticationCredentials;
  /** The custom authentication credentials of a connection. */
  customAuthenticationCredentials?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authenticationConfigurationInputSchema: Schema<AuthenticationConfigurationInput> =
  s.object<AuthenticationConfigurationInput>(
    {
      authenticationType: s.optional(s.lazy(() => authenticationTypeSchema)),
      oAuth2Properties: s.optional(s.lazy(() => oAuth2PropertiesSchema)),
      secretArn: s.optional(s.string()),
      kmsKeyArn: s.optional(s.string()),
      basicAuthenticationCredentials: s.optional(s.lazy(() => basicAuthenticationCredentialsSchema)),
      customAuthenticationCredentials: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
