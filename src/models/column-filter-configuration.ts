import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ColumnFilterConfiguration = {
  /** Specifies whether to include column names. */
  includedColumnNames?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const columnFilterConfigurationSchema: Schema<ColumnFilterConfiguration> =
  s.object<ColumnFilterConfiguration>(
    {
      includedColumnNames: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
