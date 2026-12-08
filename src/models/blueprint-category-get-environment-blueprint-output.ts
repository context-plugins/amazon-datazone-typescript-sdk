import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The category of this Amazon DataZone blueprint. The only valid value is TOOLING, which indicates
 * a blueprint that provisions the tooling resources of a project.
 */
export const BlueprintCategoryGetEnvironmentBlueprintOutput = {
  Tooling: "TOOLING",
} as const;
export type BlueprintCategoryGetEnvironmentBlueprintOutput =
  | (typeof BlueprintCategoryGetEnvironmentBlueprintOutput)[keyof typeof BlueprintCategoryGetEnvironmentBlueprintOutput]
  | (string & {});

export const blueprintCategoryGetEnvironmentBlueprintOutputSchema: EnumSchema<BlueprintCategoryGetEnvironmentBlueprintOutput> =
  s.enumOf<BlueprintCategoryGetEnvironmentBlueprintOutput>(BlueprintCategoryGetEnvironmentBlueprintOutput);
