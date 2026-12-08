import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lakeFormationConfigurationSchema,
  type LakeFormationConfiguration,
} from "./lake-formation-configuration.js";

/** Exactly one member is set. */
export type ProvisioningConfiguration = {
  lakeFormationConfiguration?: LakeFormationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const provisioningConfigurationSchema: Schema<ProvisioningConfiguration> =
  s.object<ProvisioningConfiguration>(
    {
      lakeFormationConfiguration: s.optional(s.lazy(() => lakeFormationConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
