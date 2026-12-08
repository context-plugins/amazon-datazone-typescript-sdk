import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  environmentConfigurationParameterSchema,
  type EnvironmentConfigurationParameter,
} from "./environment-configuration-parameter.js";

export type EnvironmentConfigurationParametersDetails = {
  /** Ssm path environment configuration parameters. */
  ssmPath?: string;
  /** The parameter overrides. */
  parameterOverrides?: EnvironmentConfigurationParameter[];
  /** The resolved environment configuration parameters. */
  resolvedParameters?: EnvironmentConfigurationParameter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const environmentConfigurationParametersDetailsSchema: Schema<EnvironmentConfigurationParametersDetails> =
  s.object<EnvironmentConfigurationParametersDetails>(
    {
      ssmPath: s.optional(s.string()),
      parameterOverrides: s.optional(s.array(s.lazy(() => environmentConfigurationParameterSchema))),
      resolvedParameters: s.optional(s.array(s.lazy(() => environmentConfigurationParameterSchema))),
    },
    { additionalProperties: s.json() },
  );
