import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IdentityMapping = {
  /** The username attribute used for the identity mapping. */
  usernameAttribute: string;
  /** The prefix used for the identity mapping. */
  prefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identityMappingSchema: Schema<IdentityMapping> = s.object<IdentityMapping>(
  {
    usernameAttribute: s.string(),
    prefix: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
