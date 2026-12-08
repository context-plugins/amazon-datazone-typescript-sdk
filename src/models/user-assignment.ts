import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The single sign-on user assignment in Amazon DataZone. */
export const UserAssignment = {
  Automatic: "AUTOMATIC",
  Manual: "MANUAL",
} as const;
export type UserAssignment = (typeof UserAssignment)[keyof typeof UserAssignment] | (string & {});

export const userAssignmentSchema: EnumSchema<UserAssignment> = s.enumOf<UserAssignment>(UserAssignment);
