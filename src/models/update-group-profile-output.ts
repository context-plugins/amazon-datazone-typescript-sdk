import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusVariantKcqnwjSchema, type StatusVariantKcqnwj } from "./status-variant-kcqnwj.js";

export type UpdateGroupProfileOutput = {
  /** The identifier of the Amazon DataZone domain in which a group profile is updated. */
  domainId?: string;
  /** The identifier of the group profile that is updated. */
  id?: string;
  /** The status of the group profile that is updated. */
  status?: StatusVariantKcqnwj;
  /** The name of the group profile that is updated. */
  groupName?: string;
  /** The ARN of the IAM role principal. This role is associated with the updated group profile. */
  rolePrincipalArn?: string;
  /**
   * The unique identifier of the IAM role principal. This principal is associated with the updated
   * group profile.
   */
  rolePrincipalId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateGroupProfileOutputSchema: Schema<UpdateGroupProfileOutput> =
  s.object<UpdateGroupProfileOutput>(
    {
      domainId: s.optional(s.string()),
      id: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusVariantKcqnwjSchema)),
      groupName: s.optional(s.string()),
      rolePrincipalArn: s.optional(s.string()),
      rolePrincipalId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
