import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The category of the Amazon DataZone blueprint. The only valid value is TOOLING, which creates a
 * blueprint that provisions the tooling resources of a project.
 */
export const BlueprintCategoryV2DomainsEnvironmentBlueprintsRequest = {
  Tooling: "TOOLING",
} as const;
export type BlueprintCategoryV2DomainsEnvironmentBlueprintsRequest =
  | (typeof BlueprintCategoryV2DomainsEnvironmentBlueprintsRequest)[keyof typeof BlueprintCategoryV2DomainsEnvironmentBlueprintsRequest]
  | (string & {});

export const blueprintCategoryV2DomainsEnvironmentBlueprintsRequestSchema: EnumSchema<BlueprintCategoryV2DomainsEnvironmentBlueprintsRequest> =
  s.enumOf<BlueprintCategoryV2DomainsEnvironmentBlueprintsRequest>(
    BlueprintCategoryV2DomainsEnvironmentBlueprintsRequest,
  );
