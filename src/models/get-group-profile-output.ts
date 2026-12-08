import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusGetGroupProfileOutputSchema,
  type StatusGetGroupProfileOutput,
} from "./status-get-group-profile-output.js";

export type GetGroupProfileOutput = {
  /** The identifier of the Amazon DataZone domain in which the group profile exists. */
  domainId?: string;
  /** The identifier of the group profile. */
  id?: string;
  /** The identifier of the group profile. */
  status?: StatusGetGroupProfileOutput;
  /** The name of the group for which the specified group profile exists. */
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

export const getGroupProfileOutputSchema: Schema<GetGroupProfileOutput> = s.object<GetGroupProfileOutput>(
  {
    domainId: s.optional(s.string()),
    id: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusGetGroupProfileOutputSchema)),
    groupName: s.optional(s.string()),
    rolePrincipalArn: s.optional(s.string()),
    rolePrincipalId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
