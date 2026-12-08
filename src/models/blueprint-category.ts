import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The category of the Amazon DataZone blueprint. The only valid value is TOOLING, which indicates a
 * blueprint that provisions the tooling resources of a project.
 */
export const BlueprintCategory = {
  Tooling: "TOOLING",
} as const;
export type BlueprintCategory = (typeof BlueprintCategory)[keyof typeof BlueprintCategory] | (string & {});

export const blueprintCategorySchema: EnumSchema<BlueprintCategory> =
  s.enumOf<BlueprintCategory>(BlueprintCategory);
