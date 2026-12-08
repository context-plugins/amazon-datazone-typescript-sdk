import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { memberSchema, type Member } from "./member.js";

export type V2DomainsProjectsDeleteMembershipRequest = {
  /** Exactly one member is set. */
  member: Member;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsProjectsDeleteMembershipRequestSchema: Schema<V2DomainsProjectsDeleteMembershipRequest> =
  s.object<V2DomainsProjectsDeleteMembershipRequest>(
    {
      member: memberSchema,
    },
    { additionalProperties: s.json() },
  );
