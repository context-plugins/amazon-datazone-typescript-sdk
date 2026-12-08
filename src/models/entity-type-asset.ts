import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const EntityTypeAsset = {
  Asset: "ASSET",
} as const;
export type EntityTypeAsset = (typeof EntityTypeAsset)[keyof typeof EntityTypeAsset] | (string & {});

export const entityTypeAssetSchema: EnumSchema<EntityTypeAsset> = s.enumOf<EntityTypeAsset>(EntityTypeAsset);
