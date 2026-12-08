import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OAuth2ClientApplication = {
  /** The user managed client application client ID in the OAuth2Client application. */
  userManagedClientApplicationClientId?: string;
  /**
   * The Amazon Web Services managed client application reference in the OAuth2Client application.
   */
  aWsManagedClientApplicationReference?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const oAuth2ClientApplicationSchema: Schema<OAuth2ClientApplication> =
  s.object<OAuth2ClientApplication>(
    {
      userManagedClientApplicationClientId: s.optional(s.string()),
      aWsManagedClientApplicationReference: s.optional(s.string()),
      _keysMap: {
        aWsManagedClientApplicationReference: "aWSManagedClientApplicationReference",
      },
    },
    { additionalProperties: s.json() },
  );
