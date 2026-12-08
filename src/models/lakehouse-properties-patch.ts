import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LakehousePropertiesPatch = {
  /** Specifies whether to enable Glue lineage sync for tables managed by Glue crawlers. */
  glueLineageSyncEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lakehousePropertiesPatchSchema: Schema<LakehousePropertiesPatch> =
  s.object<LakehousePropertiesPatch>(
    {
      glueLineageSyncEnabled: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
