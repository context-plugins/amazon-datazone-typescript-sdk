import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { amazonQPropertiesPatchSchema, type AmazonQPropertiesPatch } from "./amazon-qproperties-patch.js";
import { athenaPropertiesPatchSchema, type AthenaPropertiesPatch } from "./athena-properties-patch.js";
import { gitPropertiesPatchSchema, type GitPropertiesPatch } from "./git-properties-patch.js";
import { gluePropertiesPatchSchema, type GluePropertiesPatch } from "./glue-properties-patch.js";
import { iamPropertiesPatchSchema, type IamPropertiesPatch } from "./iam-properties-patch.js";
import {
  lakehousePropertiesPatchSchema,
  type LakehousePropertiesPatch,
} from "./lakehouse-properties-patch.js";
import { mlflowPropertiesPatchSchema, type MlflowPropertiesPatch } from "./mlflow-properties-patch.js";
import { redshiftPropertiesPatchSchema, type RedshiftPropertiesPatch } from "./redshift-properties-patch.js";
import { s3PropertiesPatchSchema, type S3PropertiesPatch } from "./s3-properties-patch.js";
import {
  snowflakePropertiesPatchSchema,
  type SnowflakePropertiesPatch,
} from "./snowflake-properties-patch.js";
import { sparkEmrPropertiesPatchSchema, type SparkEmrPropertiesPatch } from "./spark-emr-properties-patch.js";
import { vpcPropertiesPatchSchema, type VpcPropertiesPatch } from "./vpc-properties-patch.js";

/** Exactly one member is set. */
export type ConnectionPropertiesPatch = {
  athenaProperties?: AthenaPropertiesPatch;
  glueProperties?: GluePropertiesPatch;
  iamProperties?: IamPropertiesPatch;
  redshiftProperties?: RedshiftPropertiesPatch;
  sparkEmrProperties?: SparkEmrPropertiesPatch;
  s3Properties?: S3PropertiesPatch;
  snowflakeProperties?: SnowflakePropertiesPatch;
  amazonQProperties?: AmazonQPropertiesPatch;
  mlflowProperties?: MlflowPropertiesPatch;
  lakehouseProperties?: LakehousePropertiesPatch;
  vpcProperties?: VpcPropertiesPatch;
  gitProperties?: GitPropertiesPatch;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionPropertiesPatchSchema: Schema<ConnectionPropertiesPatch> =
  s.object<ConnectionPropertiesPatch>(
    {
      athenaProperties: s.optional(s.lazy(() => athenaPropertiesPatchSchema)),
      glueProperties: s.optional(s.lazy(() => gluePropertiesPatchSchema)),
      iamProperties: s.optional(s.lazy(() => iamPropertiesPatchSchema)),
      redshiftProperties: s.optional(s.lazy(() => redshiftPropertiesPatchSchema)),
      sparkEmrProperties: s.optional(s.lazy(() => sparkEmrPropertiesPatchSchema)),
      s3Properties: s.optional(s.lazy(() => s3PropertiesPatchSchema)),
      snowflakeProperties: s.optional(s.lazy(() => snowflakePropertiesPatchSchema)),
      amazonQProperties: s.optional(s.lazy(() => amazonQPropertiesPatchSchema)),
      mlflowProperties: s.optional(s.lazy(() => mlflowPropertiesPatchSchema)),
      lakehouseProperties: s.optional(s.lazy(() => lakehousePropertiesPatchSchema)),
      vpcProperties: s.optional(s.lazy(() => vpcPropertiesPatchSchema)),
      gitProperties: s.optional(s.lazy(() => gitPropertiesPatchSchema)),
    },
    { additionalProperties: s.json() },
  );
