import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { selectionModeSchema, type SelectionMode } from "./selection-mode.js";

export type AssetTypesForRule = {
  /** The selection mode for the rule. */
  selectionMode: SelectionMode;
  /** The specific asset types that are included in the rule. */
  specificAssetTypes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetTypesForRuleSchema: Schema<AssetTypesForRule> = s.object<AssetTypesForRule>(
  {
    selectionMode: selectionModeSchema,
    specificAssetTypes: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
