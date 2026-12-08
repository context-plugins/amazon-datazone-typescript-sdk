import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectivityPropertiesSchema, type ConnectivityProperties } from "./connectivity-properties.js";
import { identityMappingSchema, type IdentityMapping } from "./identity-mapping.js";
import { lineageSyncInputSchema, type LineageSyncInput } from "./lineage-sync-input.js";

export type SnowflakePropertiesInput = {
  connectivityProperties?: ConnectivityProperties;
  /** The Snowflake role used to access Snowflake resources. */
  snowflakeRole: string;
  identityMapping: IdentityMapping;
  lineageSync?: LineageSyncInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const snowflakePropertiesInputSchema: Schema<SnowflakePropertiesInput> =
  s.object<SnowflakePropertiesInput>(
    {
      connectivityProperties: s.optional(s.lazy(() => connectivityPropertiesSchema)),
      snowflakeRole: s.string(),
      identityMapping: identityMappingSchema,
      lineageSync: s.optional(s.lazy(() => lineageSyncInputSchema)),
    },
    { additionalProperties: s.json() },
  );
