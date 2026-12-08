import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const EntityTypeEnvironmentblueprintconfiguration = {
  DomainUnit: "DOMAIN_UNIT",
  EnvironmentBlueprintConfiguration: "ENVIRONMENT_BLUEPRINT_CONFIGURATION",
  EnvironmentProfile: "ENVIRONMENT_PROFILE",
  AssetType: "ASSET_TYPE",
} as const;
export type EntityTypeEnvironmentblueprintconfiguration =
  | (typeof EntityTypeEnvironmentblueprintconfiguration)[keyof typeof EntityTypeEnvironmentblueprintconfiguration]
  | (string & {});

export const entityTypeEnvironmentblueprintconfigurationSchema: EnumSchema<EntityTypeEnvironmentblueprintconfiguration> =
  s.enumOf<EntityTypeEnvironmentblueprintconfiguration>(EntityTypeEnvironmentblueprintconfiguration);
