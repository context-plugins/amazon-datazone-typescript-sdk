import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeGetUserProfile = {
  Iam: "IAM",
  Sso: "SSO",
} as const;
export type TypeGetUserProfile = (typeof TypeGetUserProfile)[keyof typeof TypeGetUserProfile] | (string & {});

export const typeGetUserProfileSchema: EnumSchema<TypeGetUserProfile> =
  s.enumOf<TypeGetUserProfile>(TypeGetUserProfile);
