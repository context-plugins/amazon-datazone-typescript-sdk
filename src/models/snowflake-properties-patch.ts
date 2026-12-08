import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectivityPropertiesPatchSchema,
  type ConnectivityPropertiesPatch,
} from "./connectivity-properties-patch.js";
import { lineageSyncInputSchema, type LineageSyncInput } from "./lineage-sync-input.js";

export type SnowflakePropertiesPatch = {
  connectivityPropertiesPatch?: ConnectivityPropertiesPatch;
  /** The Snowflake role used to access Snowflake resources. */
  snowflakeRole?: string;
  lineageSync?: LineageSyncInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const snowflakePropertiesPatchSchema: Schema<SnowflakePropertiesPatch> =
  s.object<SnowflakePropertiesPatch>(
    {
      connectivityPropertiesPatch: s.optional(s.lazy(() => connectivityPropertiesPatchSchema)),
      snowflakeRole: s.optional(s.string()),
      lineageSync: s.optional(s.lazy(() => lineageSyncInputSchema)),
    },
    { additionalProperties: s.json() },
  );
