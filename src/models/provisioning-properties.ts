import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cloudFormationPropertiesSchema,
  type CloudFormationProperties,
} from "./cloud-formation-properties.js";

/** Exactly one member is set. */
export type ProvisioningProperties = {
  cloudFormation?: CloudFormationProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const provisioningPropertiesSchema: Schema<ProvisioningProperties> = s.object<ProvisioningProperties>(
  {
    cloudFormation: s.optional(s.lazy(() => cloudFormationPropertiesSchema)),
  },
  { additionalProperties: s.json() },
);
