import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateAssetTypePolicyGrantDetail = {
  /** Specifies whether the policy grant is applied to child domain units. */
  includeChildDomainUnits?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAssetTypePolicyGrantDetailSchema: Schema<CreateAssetTypePolicyGrantDetail> =
  s.object<CreateAssetTypePolicyGrantDetail>(
    {
      includeChildDomainUnits: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
