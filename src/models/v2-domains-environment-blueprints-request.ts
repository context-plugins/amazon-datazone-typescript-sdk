import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  blueprintCategoryV2DomainsEnvironmentBlueprintsRequestSchema,
  type BlueprintCategoryV2DomainsEnvironmentBlueprintsRequest,
} from "./blueprint-category-v2-domains-environment-blueprints-request.js";
import { customParameterSchema, type CustomParameter } from "./custom-parameter.js";
import { provisioningPropertiesSchema, type ProvisioningProperties } from "./provisioning-properties.js";

export type V2DomainsEnvironmentBlueprintsRequest = {
  /** The name of this Amazon DataZone blueprint. */
  name: string;
  /** The description of the Amazon DataZone blueprint. */
  description?: string;
  /** Exactly one member is set. */
  provisioningProperties: ProvisioningProperties;
  /** The user parameters of this Amazon DataZone blueprint. */
  userParameters?: CustomParameter[];
  /**
   * The category of the Amazon DataZone blueprint. The only valid value is TOOLING, which creates a
   * blueprint that provisions the tooling resources of a project.
   */
  blueprintCategory?: BlueprintCategoryV2DomainsEnvironmentBlueprintsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsEnvironmentBlueprintsRequestSchema: Schema<V2DomainsEnvironmentBlueprintsRequest> =
  s.object<V2DomainsEnvironmentBlueprintsRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      provisioningProperties: provisioningPropertiesSchema,
      userParameters: s.optional(s.array(s.lazy(() => customParameterSchema))),
      blueprintCategory: s.optional(
        s.lazy(() => blueprintCategoryV2DomainsEnvironmentBlueprintsRequestSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
