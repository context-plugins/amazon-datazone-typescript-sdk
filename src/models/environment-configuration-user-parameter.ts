import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { environmentParameterSchema, type EnvironmentParameter } from "./environment-parameter.js";
import {
  environmentResolvedAccountSchema,
  type EnvironmentResolvedAccount,
} from "./environment-resolved-account.js";

export type EnvironmentConfigurationUserParameter = {
  /** The ID of the environment. */
  environmentId?: string;
  environmentResolvedAccount?: EnvironmentResolvedAccount;
  /** The environment configuration name. */
  environmentConfigurationName?: string;
  /** The environment parameters. */
  environmentParameters?: EnvironmentParameter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const environmentConfigurationUserParameterSchema: Schema<EnvironmentConfigurationUserParameter> =
  s.object<EnvironmentConfigurationUserParameter>(
    {
      environmentId: s.optional(s.string()),
      environmentResolvedAccount: s.optional(s.lazy(() => environmentResolvedAccountSchema)),
      environmentConfigurationName: s.optional(s.string()),
      environmentParameters: s.optional(s.array(s.lazy(() => environmentParameterSchema))),
    },
    { additionalProperties: s.json() },
  );
