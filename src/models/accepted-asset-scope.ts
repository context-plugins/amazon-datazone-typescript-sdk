import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AcceptedAssetScope = {
  /** The asset ID of the accepted asset scope. */
  assetId: string;
  /** The filter IDs of the accepted asset scope. */
  filterIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const acceptedAssetScopeSchema: Schema<AcceptedAssetScope> = s.object<AcceptedAssetScope>(
  {
    assetId: s.string(),
    filterIds: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
