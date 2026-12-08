import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  blueprintCategoryVariantXnwlotSchema,
  type BlueprintCategoryVariantXnwlot,
} from "./blueprint-category-variant-xnwlot.js";
import { provisioningPropertiesSchema, type ProvisioningProperties } from "./provisioning-properties.js";

export type EnvironmentBlueprintSummary = {
  /** The identifier of the blueprint. */
  id: string;
  /** The name of the blueprint. */
  name: string;
  /** The description of a blueprint. */
  description?: string;
  /** The provider of the blueprint. */
  provider: string;
  /** Exactly one member is set. */
  provisioningProperties: ProvisioningProperties;
  /** The timestamp of when an environment blueprint was created. */
  createdAt?: string;
  /** The timestamp of when the blueprint was enabled. */
  updatedAt?: string;
  /** The category of the environment blueprint. The only valid value is TOOLING. */
  blueprintCategory?: BlueprintCategoryVariantXnwlot;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const environmentBlueprintSummarySchema: Schema<EnvironmentBlueprintSummary> =
  s.object<EnvironmentBlueprintSummary>(
    {
      id: s.string(),
      name: s.string(),
      description: s.optional(s.string()),
      provider: s.string(),
      provisioningProperties: provisioningPropertiesSchema,
      createdAt: s.optional(s.string()),
      updatedAt: s.optional(s.string()),
      blueprintCategory: s.optional(s.lazy(() => blueprintCategoryVariantXnwlotSchema)),
    },
    { additionalProperties: s.json() },
  );
