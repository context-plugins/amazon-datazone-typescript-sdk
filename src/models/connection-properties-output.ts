import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { amazonQPropertiesOutputSchema, type AmazonQPropertiesOutput } from "./amazon-qproperties-output.js";
import { athenaPropertiesOutputSchema, type AthenaPropertiesOutput } from "./athena-properties-output.js";
import { gitPropertiesOutputSchema, type GitPropertiesOutput } from "./git-properties-output.js";
import { gluePropertiesOutputSchema, type GluePropertiesOutput } from "./glue-properties-output.js";
import {
  hyperPodPropertiesOutputSchema,
  type HyperPodPropertiesOutput,
} from "./hyper-pod-properties-output.js";
import { iamPropertiesOutputSchema, type IamPropertiesOutput } from "./iam-properties-output.js";
import {
  lakehousePropertiesOutputSchema,
  type LakehousePropertiesOutput,
} from "./lakehouse-properties-output.js";
import { mlflowPropertiesOutputSchema, type MlflowPropertiesOutput } from "./mlflow-properties-output.js";
import {
  redshiftPropertiesOutputSchema,
  type RedshiftPropertiesOutput,
} from "./redshift-properties-output.js";
import { s3PropertiesOutputSchema, type S3PropertiesOutput } from "./s3-properties-output.js";
import {
  snowflakePropertiesOutputSchema,
  type SnowflakePropertiesOutput,
} from "./snowflake-properties-output.js";
import {
  sparkEmrPropertiesOutputSchema,
  type SparkEmrPropertiesOutput,
} from "./spark-emr-properties-output.js";
import {
  sparkGluePropertiesOutputSchema,
  type SparkGluePropertiesOutput,
} from "./spark-glue-properties-output.js";
import { vpcPropertiesOutputSchema, type VpcPropertiesOutput } from "./vpc-properties-output.js";
import {
  workflowsMwaaPropertiesOutputSchema,
  type WorkflowsMwaaPropertiesOutput,
} from "./workflows-mwaa-properties-output.js";

/** Exactly one member is set. */
export type ConnectionPropertiesOutput = {
  athenaProperties?: AthenaPropertiesOutput;
  glueProperties?: GluePropertiesOutput;
  hyperPodProperties?: HyperPodPropertiesOutput;
  iamProperties?: IamPropertiesOutput;
  redshiftProperties?: RedshiftPropertiesOutput;
  sparkEmrProperties?: SparkEmrPropertiesOutput;
  sparkGlueProperties?: SparkGluePropertiesOutput;
  s3Properties?: S3PropertiesOutput;
  snowflakeProperties?: SnowflakePropertiesOutput;
  amazonQProperties?: AmazonQPropertiesOutput;
  mlflowProperties?: MlflowPropertiesOutput;
  workflowsMwaaProperties?: WorkflowsMwaaPropertiesOutput;
  workflowsServerlessProperties?: Record<string, unknown>;
  lakehouseProperties?: LakehousePropertiesOutput;
  vpcProperties?: VpcPropertiesOutput;
  gitProperties?: GitPropertiesOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionPropertiesOutputSchema: Schema<ConnectionPropertiesOutput> =
  s.object<ConnectionPropertiesOutput>(
    {
      athenaProperties: s.optional(s.lazy(() => athenaPropertiesOutputSchema)),
      glueProperties: s.optional(s.lazy(() => gluePropertiesOutputSchema)),
      hyperPodProperties: s.optional(s.lazy(() => hyperPodPropertiesOutputSchema)),
      iamProperties: s.optional(s.lazy(() => iamPropertiesOutputSchema)),
      redshiftProperties: s.optional(s.lazy(() => redshiftPropertiesOutputSchema)),
      sparkEmrProperties: s.optional(s.lazy(() => sparkEmrPropertiesOutputSchema)),
      sparkGlueProperties: s.optional(s.lazy(() => sparkGluePropertiesOutputSchema)),
      s3Properties: s.optional(s.lazy(() => s3PropertiesOutputSchema)),
      snowflakeProperties: s.optional(s.lazy(() => snowflakePropertiesOutputSchema)),
      amazonQProperties: s.optional(s.lazy(() => amazonQPropertiesOutputSchema)),
      mlflowProperties: s.optional(s.lazy(() => mlflowPropertiesOutputSchema)),
      workflowsMwaaProperties: s.optional(s.lazy(() => workflowsMwaaPropertiesOutputSchema)),
      workflowsServerlessProperties: s.optional(s.record(s.string(), s.unknown())),
      lakehouseProperties: s.optional(s.lazy(() => lakehousePropertiesOutputSchema)),
      vpcProperties: s.optional(s.lazy(() => vpcPropertiesOutputSchema)),
      gitProperties: s.optional(s.lazy(() => gitPropertiesOutputSchema)),
    },
    { additionalProperties: s.json() },
  );
