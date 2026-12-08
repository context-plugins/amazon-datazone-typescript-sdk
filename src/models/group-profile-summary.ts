import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusGroupProfileSummarySchema,
  type StatusGroupProfileSummary,
} from "./status-group-profile-summary.js";

export type GroupProfileSummary = {
  /** The ID of the Amazon DataZone domain of a group profile. */
  domainId?: string;
  /** The ID of a group profile. */
  id?: string;
  /** The status of a group profile. */
  status?: StatusGroupProfileSummary;
  /** The group name of a group profile. */
  groupName?: string;
  /** The ARN of the IAM role principal. This role is associated with the group profile. */
  rolePrincipalArn?: string;
  /**
   * The unique identifier of the IAM role principal. This principal is associated with the group
   * profile.
   */
  rolePrincipalId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupProfileSummarySchema: Schema<GroupProfileSummary> = s.object<GroupProfileSummary>(
  {
    domainId: s.optional(s.string()),
    id: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusGroupProfileSummarySchema)),
    groupName: s.optional(s.string()),
    rolePrincipalArn: s.optional(s.string()),
    rolePrincipalId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
