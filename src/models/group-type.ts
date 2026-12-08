import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The group type for which to search. */
export const GroupType = {
  SsoGroup: "SSO_GROUP",
  DatazoneSsoGroup: "DATAZONE_SSO_GROUP",
  IamRoleSessionGroup: "IAM_ROLE_SESSION_GROUP",
} as const;
export type GroupType = (typeof GroupType)[keyof typeof GroupType] | (string & {});

export const groupTypeSchema: EnumSchema<GroupType> = s.enumOf<GroupType>(GroupType);
