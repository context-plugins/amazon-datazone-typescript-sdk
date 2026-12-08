import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { amazonQPropertiesInputSchema, type AmazonQPropertiesInput } from "./amazon-qproperties-input.js";
import { athenaPropertiesInputSchema, type AthenaPropertiesInput } from "./athena-properties-input.js";
import { gitPropertiesInputSchema, type GitPropertiesInput } from "./git-properties-input.js";
import { gluePropertiesInputSchema, type GluePropertiesInput } from "./glue-properties-input.js";
import { hyperPodPropertiesInputSchema, type HyperPodPropertiesInput } from "./hyper-pod-properties-input.js";
import { iamPropertiesInputSchema, type IamPropertiesInput } from "./iam-properties-input.js";
import {
  lakehousePropertiesInputSchema,
  type LakehousePropertiesInput,
} from "./lakehouse-properties-input.js";
import { mlflowPropertiesInputSchema, type MlflowPropertiesInput } from "./mlflow-properties-input.js";
import { redshiftPropertiesInputSchema, type RedshiftPropertiesInput } from "./redshift-properties-input.js";
import { s3PropertiesInputSchema, type S3PropertiesInput } from "./s3-properties-input.js";
import {
  snowflakePropertiesInputSchema,
  type SnowflakePropertiesInput,
} from "./snowflake-properties-input.js";
import { sparkEmrPropertiesInputSchema, type SparkEmrPropertiesInput } from "./spark-emr-properties-input.js";
import {
  sparkGluePropertiesInputSchema,
  type SparkGluePropertiesInput,
} from "./spark-glue-properties-input.js";
import { vpcPropertiesInputSchema, type VpcPropertiesInput } from "./vpc-properties-input.js";
import {
  workflowsMwaaPropertiesInputSchema,
  type WorkflowsMwaaPropertiesInput,
} from "./workflows-mwaa-properties-input.js";

/** Exactly one member is set. */
export type ConnectionPropertiesInput = {
  athenaProperties?: AthenaPropertiesInput;
  glueProperties?: GluePropertiesInput;
  hyperPodProperties?: HyperPodPropertiesInput;
  iamProperties?: IamPropertiesInput;
  redshiftProperties?: RedshiftPropertiesInput;
  sparkEmrProperties?: SparkEmrPropertiesInput;
  sparkGlueProperties?: SparkGluePropertiesInput;
  s3Properties?: S3PropertiesInput;
  snowflakeProperties?: SnowflakePropertiesInput;
  amazonQProperties?: AmazonQPropertiesInput;
  mlflowProperties?: MlflowPropertiesInput;
  workflowsMwaaProperties?: WorkflowsMwaaPropertiesInput;
  workflowsServerlessProperties?: Record<string, unknown>;
  lakehouseProperties?: LakehousePropertiesInput;
  vpcProperties?: VpcPropertiesInput;
  gitProperties?: GitPropertiesInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionPropertiesInputSchema: Schema<ConnectionPropertiesInput> =
  s.object<ConnectionPropertiesInput>(
    {
      athenaProperties: s.optional(s.lazy(() => athenaPropertiesInputSchema)),
      glueProperties: s.optional(s.lazy(() => gluePropertiesInputSchema)),
      hyperPodProperties: s.optional(s.lazy(() => hyperPodPropertiesInputSchema)),
      iamProperties: s.optional(s.lazy(() => iamPropertiesInputSchema)),
      redshiftProperties: s.optional(s.lazy(() => redshiftPropertiesInputSchema)),
      sparkEmrProperties: s.optional(s.lazy(() => sparkEmrPropertiesInputSchema)),
      sparkGlueProperties: s.optional(s.lazy(() => sparkGluePropertiesInputSchema)),
      s3Properties: s.optional(s.lazy(() => s3PropertiesInputSchema)),
      snowflakeProperties: s.optional(s.lazy(() => snowflakePropertiesInputSchema)),
      amazonQProperties: s.optional(s.lazy(() => amazonQPropertiesInputSchema)),
      mlflowProperties: s.optional(s.lazy(() => mlflowPropertiesInputSchema)),
      workflowsMwaaProperties: s.optional(s.lazy(() => workflowsMwaaPropertiesInputSchema)),
      workflowsServerlessProperties: s.optional(s.record(s.string(), s.unknown())),
      lakehouseProperties: s.optional(s.lazy(() => lakehousePropertiesInputSchema)),
      vpcProperties: s.optional(s.lazy(() => vpcPropertiesInputSchema)),
      gitProperties: s.optional(s.lazy(() => gitPropertiesInputSchema)),
    },
    { additionalProperties: s.json() },
  );
