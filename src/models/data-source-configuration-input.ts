import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  glueRunConfigurationInputSchema,
  type GlueRunConfigurationInput,
} from "./glue-run-configuration-input.js";
import {
  redshiftRunConfigurationInputSchema,
  type RedshiftRunConfigurationInput,
} from "./redshift-run-configuration-input.js";
import {
  sageMakerRunConfigurationInputSchema,
  type SageMakerRunConfigurationInput,
} from "./sage-maker-run-configuration-input.js";

/** Exactly one member is set. */
export type DataSourceConfigurationInput = {
  glueRunConfiguration?: GlueRunConfigurationInput;
  redshiftRunConfiguration?: RedshiftRunConfigurationInput;
  sageMakerRunConfiguration?: SageMakerRunConfigurationInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSourceConfigurationInputSchema: Schema<DataSourceConfigurationInput> =
  s.object<DataSourceConfigurationInput>(
    {
      glueRunConfiguration: s.optional(s.lazy(() => glueRunConfigurationInputSchema)),
      redshiftRunConfiguration: s.optional(s.lazy(() => redshiftRunConfigurationInputSchema)),
      sageMakerRunConfiguration: s.optional(s.lazy(() => sageMakerRunConfigurationInputSchema)),
    },
    { additionalProperties: s.json() },
  );
