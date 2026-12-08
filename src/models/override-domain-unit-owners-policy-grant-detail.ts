import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OverrideDomainUnitOwnersPolicyGrantDetail = {
  /** Specifies whether the policy is inherited by child domain units. */
  includeChildDomainUnits?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const overrideDomainUnitOwnersPolicyGrantDetailSchema: Schema<OverrideDomainUnitOwnersPolicyGrantDetail> =
  s.object<OverrideDomainUnitOwnersPolicyGrantDetail>(
    {
      includeChildDomainUnits: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
