import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LakehousePropertiesOutput = {
  /** Specifies whether Glue lineage sync is enabled for tables managed by Glue crawlers. */
  glueLineageSyncEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lakehousePropertiesOutputSchema: Schema<LakehousePropertiesOutput> =
  s.object<LakehousePropertiesOutput>(
    {
      glueLineageSyncEnabled: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
