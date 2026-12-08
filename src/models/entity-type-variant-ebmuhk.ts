import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const EntityTypeVariantEbmuhk = {
  Asset: "ASSET",
  Listing: "LISTING",
} as const;
export type EntityTypeVariantEbmuhk =
  | (typeof EntityTypeVariantEbmuhk)[keyof typeof EntityTypeVariantEbmuhk]
  | (string & {});

export const entityTypeVariantEbmuhkSchema: EnumSchema<EntityTypeVariantEbmuhk> =
  s.enumOf<EntityTypeVariantEbmuhk>(EntityTypeVariantEbmuhk);
