import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssetScope = {
  /** The asset ID of the asset scope. */
  assetId: string;
  /** The filter IDs of the asset scope. */
  filterIds: string[];
  /** The status of the asset scope. */
  status: string;
  /** The name of the materialized asset scope. */
  scopeName?: string;
  /** The error message of the asset scope. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetScopeSchema: Schema<AssetScope> = s.object<AssetScope>(
  {
    assetId: s.string(),
    filterIds: s.array(s.string()),
    status: s.string(),
    scopeName: s.optional(s.string()),
    errorMessage: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
