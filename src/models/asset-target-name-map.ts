import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssetTargetNameMap = {
  /** The identifier of the inventory asset. */
  assetId: string;
  /** The target name in the asset target name map. */
  targetName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetTargetNameMapSchema: Schema<AssetTargetNameMap> = s.object<AssetTargetNameMap>(
  {
    assetId: s.string(),
    targetName: s.string(),
  },
  { additionalProperties: s.json() },
);
