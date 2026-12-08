import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LakehousePropertiesInput = {
  /** Specifies whether to enable Glue lineage sync for tables managed by Glue crawlers. */
  glueLineageSyncEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lakehousePropertiesInputSchema: Schema<LakehousePropertiesInput> =
  s.object<LakehousePropertiesInput>(
    {
      glueLineageSyncEnabled: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
