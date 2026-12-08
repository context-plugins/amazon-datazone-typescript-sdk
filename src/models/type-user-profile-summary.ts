import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the user profile. */
export const TypeUserProfileSummary = {
  Iam: "IAM",
  Sso: "SSO",
} as const;
export type TypeUserProfileSummary =
  | (typeof TypeUserProfileSummary)[keyof typeof TypeUserProfileSummary]
  | (string & {});

export const typeUserProfileSummarySchema: EnumSchema<TypeUserProfileSummary> =
  s.enumOf<TypeUserProfileSummary>(TypeUserProfileSummary);
