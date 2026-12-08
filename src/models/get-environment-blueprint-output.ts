import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  blueprintCategoryGetEnvironmentBlueprintOutputSchema,
  type BlueprintCategoryGetEnvironmentBlueprintOutput,
} from "./blueprint-category-get-environment-blueprint-output.js";
import { customParameterSchema, type CustomParameter } from "./custom-parameter.js";
import { deploymentPropertiesSchema, type DeploymentProperties } from "./deployment-properties.js";
import { provisioningPropertiesSchema, type ProvisioningProperties } from "./provisioning-properties.js";

export type GetEnvironmentBlueprintOutput = {
  /** The ID of this Amazon DataZone blueprint. */
  id: string;
  /** The name of this Amazon DataZone blueprint. */
  name: string;
  /** The description of this Amazon DataZone blueprint. */
  description?: string;
  /** The provider of this Amazon DataZone blueprint. */
  provider: string;
  /** Exactly one member is set. */
  provisioningProperties: ProvisioningProperties;
  deploymentProperties?: DeploymentProperties;
  /** The user parameters of this blueprint. */
  userParameters?: CustomParameter[];
  /** The glossary terms attached to this Amazon DataZone blueprint. */
  glossaryTerms?: string[];
  /**
   * The category of this Amazon DataZone blueprint. The only valid value is TOOLING, which
   * indicates a blueprint that provisions the tooling resources of a project.
   */
  blueprintCategory?: BlueprintCategoryGetEnvironmentBlueprintOutput;
  /** A timestamp of when this blueprint was created. */
  createdAt?: string;
  /** The timestamp of when this blueprint was updated. */
  updatedAt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEnvironmentBlueprintOutputSchema: Schema<GetEnvironmentBlueprintOutput> =
  s.object<GetEnvironmentBlueprintOutput>(
    {
      id: s.string(),
      name: s.string(),
      description: s.optional(s.string()),
      provider: s.string(),
      provisioningProperties: provisioningPropertiesSchema,
      deploymentProperties: s.optional(s.lazy(() => deploymentPropertiesSchema)),
      userParameters: s.optional(s.array(s.lazy(() => customParameterSchema))),
      glossaryTerms: s.optional(s.array(s.string())),
      blueprintCategory: s.optional(s.lazy(() => blueprintCategoryGetEnvironmentBlueprintOutputSchema)),
      createdAt: s.optional(s.string()),
      updatedAt: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
