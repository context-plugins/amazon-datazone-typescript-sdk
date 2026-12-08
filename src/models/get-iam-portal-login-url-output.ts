import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetIamPortalLoginUrlOutput = {
  /** The data portal URL of the specified Amazon DataZone domain. */
  authCodeUrl?: string;
  /** The ID of the user profile. */
  userProfileId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIamPortalLoginUrlOutputSchema: Schema<GetIamPortalLoginUrlOutput> =
  s.object<GetIamPortalLoginUrlOutput>(
    {
      authCodeUrl: s.optional(s.string()),
      userProfileId: s.string(),
    },
    { additionalProperties: s.json() },
  );
