import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { oAuth2ClientApplicationSchema, type OAuth2ClientApplication } from "./oauth2-client-application.js";
import {
  oAuth2GrantTypeOAuth2PropertiesPatchSchema,
  type OAuth2GrantTypeOAuth2PropertiesPatch,
} from "./oauth2-grant-type-oauth2-properties-patch.js";

export type OAuth2PropertiesPatch = {
  /** The OAuth2 grant type of the OAuth2 properties to update. */
  oAuth2GrantType?: OAuth2GrantTypeOAuth2PropertiesPatch;
  oAuth2ClientApplication?: OAuth2ClientApplication;
  /** The OAuth2 token URL of the OAuth2 properties to update. */
  tokenUrl?: string;
  /**
   * The OAuth2 token URL parameter map of the OAuth2 properties to update, for example the scope.
   * If you specify an empty map, the existing parameters are kept.
   */
  tokenUrlParametersMap?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const oAuth2PropertiesPatchSchema: Schema<OAuth2PropertiesPatch> = s.object<OAuth2PropertiesPatch>(
  {
    oAuth2GrantType: s.optional(s.lazy(() => oAuth2GrantTypeOAuth2PropertiesPatchSchema)),
    oAuth2ClientApplication: s.optional(s.lazy(() => oAuth2ClientApplicationSchema)),
    tokenUrl: s.optional(s.string()),
    tokenUrlParametersMap: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
