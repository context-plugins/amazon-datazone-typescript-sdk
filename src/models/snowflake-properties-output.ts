import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { identityMappingSchema, type IdentityMapping } from "./identity-mapping.js";
import { lineageSyncOutputSchema, type LineageSyncOutput } from "./lineage-sync-output.js";
import {
  statusSnowflakePropertiesOutputSchema,
  type StatusSnowflakePropertiesOutput,
} from "./status-snowflake-properties-output.js";

export type SnowflakePropertiesOutput = {
  /** The Snowflake role used to access Snowflake resources. */
  snowflakeRole: string;
  identityMapping: IdentityMapping;
  lineageSync: LineageSyncOutput;
  /** The status of the Snowflake connection. */
  status: StatusSnowflakePropertiesOutput;
  /** An error message returned if the Snowflake connection failed to establish or validate. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const snowflakePropertiesOutputSchema: Schema<SnowflakePropertiesOutput> =
  s.object<SnowflakePropertiesOutput>(
    {
      snowflakeRole: s.string(),
      identityMapping: identityMappingSchema,
      lineageSync: lineageSyncOutputSchema,
      status: statusSnowflakePropertiesOutputSchema,
      errorMessage: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
