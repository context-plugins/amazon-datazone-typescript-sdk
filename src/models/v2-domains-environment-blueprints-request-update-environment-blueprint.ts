import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  blueprintCategoryV2DomainsEnvironmentBlueprintsRequestUpdateEnvironmentBlueprintSchema,
  type BlueprintCategoryV2DomainsEnvironmentBlueprintsRequestUpdateEnvironmentBlueprint,
} from "./blueprint-category-v2-domains-environment-blueprints-request-update-environment-blueprint.js";
import { customParameterSchema, type CustomParameter } from "./custom-parameter.js";
import { provisioningPropertiesSchema, type ProvisioningProperties } from "./provisioning-properties.js";

export type V2DomainsEnvironmentBlueprintsRequestUpdateEnvironmentBlueprint = {
  /** The description to be updated as part of the UpdateEnvironmentBlueprint action. */
  description?: string;
  /** Exactly one member is set. */
  provisioningProperties?: ProvisioningProperties;
  /** The user parameters to be updated as part of the UpdateEnvironmentBlueprint action. */
  userParameters?: CustomParameter[];
  /** The category to update. The only valid value is TOOLING. */
  blueprintCategory?: BlueprintCategoryV2DomainsEnvironmentBlueprintsRequestUpdateEnvironmentBlueprint;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsEnvironmentBlueprintsRequestUpdateEnvironmentBlueprintSchema: Schema<V2DomainsEnvironmentBlueprintsRequestUpdateEnvironmentBlueprint> =
  s.object<V2DomainsEnvironmentBlueprintsRequestUpdateEnvironmentBlueprint>(
    {
      description: s.optional(s.string()),
      provisioningProperties: s.optional(s.lazy(() => provisioningPropertiesSchema)),
      userParameters: s.optional(s.array(s.lazy(() => customParameterSchema))),
      blueprintCategory: s.optional(
        s.lazy(() => blueprintCategoryV2DomainsEnvironmentBlueprintsRequestUpdateEnvironmentBlueprintSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
