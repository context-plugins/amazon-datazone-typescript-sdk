import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AddToProjectMemberPoolPolicyGrantDetail = {
  /** Specifies whether the policy grant is applied to child domain units. */
  includeChildDomainUnits?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addToProjectMemberPoolPolicyGrantDetailSchema: Schema<AddToProjectMemberPoolPolicyGrantDetail> =
  s.object<AddToProjectMemberPoolPolicyGrantDetail>(
    {
      includeChildDomainUnits: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
