import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The category of the environment blueprint. The only valid value is TOOLING. */
export const BlueprintCategoryVariantXnwlot = {
  Tooling: "TOOLING",
} as const;
export type BlueprintCategoryVariantXnwlot =
  | (typeof BlueprintCategoryVariantXnwlot)[keyof typeof BlueprintCategoryVariantXnwlot]
  | (string & {});

export const blueprintCategoryVariantXnwlotSchema: EnumSchema<BlueprintCategoryVariantXnwlot> =
  s.enumOf<BlueprintCategoryVariantXnwlot>(BlueprintCategoryVariantXnwlot);
