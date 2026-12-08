import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { designationSchema, type Designation } from "./designation.js";
import { memberDetailsSchema, type MemberDetails } from "./member-details.js";

export type ProjectMember = {
  /** Exactly one member is set. */
  memberDetails: MemberDetails;
  /** The designated role of a project member. */
  designation: Designation;
  /**
   * The ID of the user-created designation held by the project member when designation is
   * USER_CREATED_DESIGNATION.
   */
  userCreatedDesignationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const projectMemberSchema: Schema<ProjectMember> = s.object<ProjectMember>(
  {
    memberDetails: memberDetailsSchema,
    designation: designationSchema,
    userCreatedDesignationId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
