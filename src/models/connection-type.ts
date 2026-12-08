import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The connection type of the Amazon Web Services Glue connection. */
export const ConnectionType = {
  Snowflake: "SNOWFLAKE",
  Bigquery: "BIGQUERY",
  Documentdb: "DOCUMENTDB",
  Dynamodb: "DYNAMODB",
  Mysql: "MYSQL",
  Opensearch: "OPENSEARCH",
  Oracle: "ORACLE",
  Postgresql: "POSTGRESQL",
  Redshift: "REDSHIFT",
  Saphana: "SAPHANA",
  Sqlserver: "SQLSERVER",
  Teradata: "TERADATA",
  Vertica: "VERTICA",
  Icebergrestcatalog: "ICEBERGRESTCATALOG",
  Snowflakeicebergrestcatalog: "SNOWFLAKEICEBERGRESTCATALOG",
  Databricksicebergrestcatalog: "DATABRICKSICEBERGRESTCATALOG",
  Workdayicebergrestcatalog: "WORKDAYICEBERGRESTCATALOG",
  Workdayldq: "WORKDAYLDQ",
} as const;
export type ConnectionType = (typeof ConnectionType)[keyof typeof ConnectionType] | (string & {});

export const connectionTypeSchema: EnumSchema<ConnectionType> = s.enumOf<ConnectionType>(ConnectionType);
