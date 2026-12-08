import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The category to update. The only valid value is TOOLING. */
export const BlueprintCategoryV2DomainsEnvironmentBlueprintsRequestUpdateEnvironmentBlueprint = {
  Tooling: "TOOLING",
} as const;
export type BlueprintCategoryV2DomainsEnvironmentBlueprintsRequestUpdateEnvironmentBlueprint =
  | (typeof BlueprintCategoryV2DomainsEnvironmentBlueprintsRequestUpdateEnvironmentBlueprint)[keyof typeof BlueprintCategoryV2DomainsEnvironmentBlueprintsRequestUpdateEnvironmentBlueprint]
  | (string & {});

export const blueprintCategoryV2DomainsEnvironmentBlueprintsRequestUpdateEnvironmentBlueprintSchema: EnumSchema<BlueprintCategoryV2DomainsEnvironmentBlueprintsRequestUpdateEnvironmentBlueprint> =
  s.enumOf<BlueprintCategoryV2DomainsEnvironmentBlueprintsRequestUpdateEnvironmentBlueprint>(
    BlueprintCategoryV2DomainsEnvironmentBlueprintsRequestUpdateEnvironmentBlueprint,
  );
