import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  glueRunConfigurationOutputSchema,
  type GlueRunConfigurationOutput,
} from "./glue-run-configuration-output.js";
import {
  redshiftRunConfigurationOutputSchema,
  type RedshiftRunConfigurationOutput,
} from "./redshift-run-configuration-output.js";
import {
  sageMakerRunConfigurationOutputSchema,
  type SageMakerRunConfigurationOutput,
} from "./sage-maker-run-configuration-output.js";

/** Exactly one member is set. */
export type DataSourceConfigurationOutput = {
  glueRunConfiguration?: GlueRunConfigurationOutput;
  redshiftRunConfiguration?: RedshiftRunConfigurationOutput;
  sageMakerRunConfiguration?: SageMakerRunConfigurationOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSourceConfigurationOutputSchema: Schema<DataSourceConfigurationOutput> =
  s.object<DataSourceConfigurationOutput>(
    {
      glueRunConfiguration: s.optional(s.lazy(() => glueRunConfigurationOutputSchema)),
      redshiftRunConfiguration: s.optional(s.lazy(() => redshiftRunConfigurationOutputSchema)),
      sageMakerRunConfiguration: s.optional(s.lazy(() => sageMakerRunConfigurationOutputSchema)),
    },
    { additionalProperties: s.json() },
  );
