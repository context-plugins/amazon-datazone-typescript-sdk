import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UseAssetTypePolicyGrantDetail = {
  /** The ID of the domain unit. */
  domainUnitId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const useAssetTypePolicyGrantDetailSchema: Schema<UseAssetTypePolicyGrantDetail> =
  s.object<UseAssetTypePolicyGrantDetail>(
    {
      domainUnitId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
