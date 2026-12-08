import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  designationV2DomainsProjectsCreateMembershipRequestSchema,
  type DesignationV2DomainsProjectsCreateMembershipRequest,
} from "./designation-v2-domains-projects-create-membership-request.js";
import { memberSchema, type Member } from "./member.js";

export type ProjectMembershipAssignment = {
  /** Exactly one member is set. */
  member: Member;
  /** The designation of the project membership. */
  designation: DesignationV2DomainsProjectsCreateMembershipRequest;
  /**
   * The ID of the user-created designation to assign to this member when creating the project.
   * Required when designation is USER_CREATED_DESIGNATION; must not be provided otherwise.
   */
  userCreatedDesignationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const projectMembershipAssignmentSchema: Schema<ProjectMembershipAssignment> =
  s.object<ProjectMembershipAssignment>(
    {
      member: memberSchema,
      designation: designationV2DomainsProjectsCreateMembershipRequestSchema,
      userCreatedDesignationId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
