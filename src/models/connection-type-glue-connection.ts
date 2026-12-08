import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the Amazon Web Services Glue connection. */
export const ConnectionTypeGlueConnection = {
  Athena: "ATHENA",
  Bigquery: "BIGQUERY",
  Databricks: "DATABRICKS",
  Documentdb: "DOCUMENTDB",
  Dynamodb: "DYNAMODB",
  Hyperpod: "HYPERPOD",
  Iam: "IAM",
  Mysql: "MYSQL",
  Opensearch: "OPENSEARCH",
  Oracle: "ORACLE",
  Postgresql: "POSTGRESQL",
  Redshift: "REDSHIFT",
  S3: "S3",
  Saphana: "SAPHANA",
  Snowflake: "SNOWFLAKE",
  Spark: "SPARK",
  Sqlserver: "SQLSERVER",
  Teradata: "TERADATA",
  Vertica: "VERTICA",
  WorkflowsMwaa: "WORKFLOWS_MWAA",
  AmazonQ: "AMAZON_Q",
  Mlflow: "MLFLOW",
  Vpc: "VPC",
  Git: "GIT",
  Icebergrestcatalog: "ICEBERGRESTCATALOG",
  Snowflakeicebergrestcatalog: "SNOWFLAKEICEBERGRESTCATALOG",
  Databricksicebergrestcatalog: "DATABRICKSICEBERGRESTCATALOG",
  Workdayicebergrestcatalog: "WORKDAYICEBERGRESTCATALOG",
  Workdayldq: "WORKDAYLDQ",
} as const;
export type ConnectionTypeGlueConnection =
  | (typeof ConnectionTypeGlueConnection)[keyof typeof ConnectionTypeGlueConnection]
  | (string & {});

export const connectionTypeGlueConnectionSchema: EnumSchema<ConnectionTypeGlueConnection> =
  s.enumOf<ConnectionTypeGlueConnection>(ConnectionTypeGlueConnection);
