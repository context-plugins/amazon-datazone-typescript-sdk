import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  basicAuthenticationCredentialsSchema,
  type BasicAuthenticationCredentials,
} from "./basic-authentication-credentials.js";
import { oAuth2PropertiesPatchSchema, type OAuth2PropertiesPatch } from "./oauth2-properties-patch.js";

export type AuthenticationConfigurationPatch = {
  /** The secret ARN of a connection. */
  secretArn?: string;
  basicAuthenticationCredentials?: BasicAuthenticationCredentials;
  oAuth2Properties?: OAuth2PropertiesPatch;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authenticationConfigurationPatchSchema: Schema<AuthenticationConfigurationPatch> =
  s.object<AuthenticationConfigurationPatch>(
    {
      secretArn: s.optional(s.string()),
      basicAuthenticationCredentials: s.optional(s.lazy(() => basicAuthenticationCredentialsSchema)),
      oAuth2Properties: s.optional(s.lazy(() => oAuth2PropertiesPatchSchema)),
    },
    { additionalProperties: s.json() },
  );
