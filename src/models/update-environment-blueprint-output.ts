import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  blueprintCategoryVariantXnwlotSchema,
  type BlueprintCategoryVariantXnwlot,
} from "./blueprint-category-variant-xnwlot.js";
import { customParameterSchema, type CustomParameter } from "./custom-parameter.js";
import { deploymentPropertiesSchema, type DeploymentProperties } from "./deployment-properties.js";
import { provisioningPropertiesSchema, type ProvisioningProperties } from "./provisioning-properties.js";

export type UpdateEnvironmentBlueprintOutput = {
  /** The identifier of the blueprint to be updated. */
  id: string;
  /** The name to be updated as part of the UpdateEnvironmentBlueprint action. */
  name: string;
  /** The description to be updated as part of the UpdateEnvironmentBlueprint action. */
  description?: string;
  /** The provider of the blueprint to be udpated. */
  provider: string;
  /** Exactly one member is set. */
  provisioningProperties: ProvisioningProperties;
  deploymentProperties?: DeploymentProperties;
  /** The user parameters to be updated as part of the UpdateEnvironmentBlueprint action. */
  userParameters?: CustomParameter[];
  /** The glossary terms to be updated as part of the UpdateEnvironmentBlueprint action. */
  glossaryTerms?: string[];
  /** The category of the environment blueprint. The only valid value is TOOLING. */
  blueprintCategory?: BlueprintCategoryVariantXnwlot;
  /** The timestamp of when the environment blueprint was created. */
  createdAt?: string;
  /** The timestamp of when the blueprint was updated. */
  updatedAt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateEnvironmentBlueprintOutputSchema: Schema<UpdateEnvironmentBlueprintOutput> =
  s.object<UpdateEnvironmentBlueprintOutput>(
    {
      id: s.string(),
      name: s.string(),
      description: s.optional(s.string()),
      provider: s.string(),
      provisioningProperties: provisioningPropertiesSchema,
      deploymentProperties: s.optional(s.lazy(() => deploymentPropertiesSchema)),
      userParameters: s.optional(s.array(s.lazy(() => customParameterSchema))),
      glossaryTerms: s.optional(s.array(s.string())),
      blueprintCategory: s.optional(s.lazy(() => blueprintCategoryVariantXnwlotSchema)),
      createdAt: s.optional(s.string()),
      updatedAt: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
