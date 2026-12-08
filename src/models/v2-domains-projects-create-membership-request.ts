import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  designationV2DomainsProjectsCreateMembershipRequestSchema,
  type DesignationV2DomainsProjectsCreateMembershipRequest,
} from "./designation-v2-domains-projects-create-membership-request.js";
import { memberSchema, type Member } from "./member.js";

export type V2DomainsProjectsCreateMembershipRequest = {
  /** Exactly one member is set. */
  member: Member;
  /** The designation of the project membership. */
  designation: DesignationV2DomainsProjectsCreateMembershipRequest;
  /**
   * The ID of the user-created designation to assign to the project member. Required when
   * designation is USER_CREATED_DESIGNATION; must not be provided otherwise.
   */
  userCreatedDesignationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsProjectsCreateMembershipRequestSchema: Schema<V2DomainsProjectsCreateMembershipRequest> =
  s.object<V2DomainsProjectsCreateMembershipRequest>(
    {
      member: memberSchema,
      designation: designationV2DomainsProjectsCreateMembershipRequestSchema,
      userCreatedDesignationId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
