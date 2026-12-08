import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rowFilterSchema, type RowFilter } from "./row-filter.js";

export type RowFilterConfiguration = {
  /** Exactly one member is set. */
  rowFilter: RowFilter;
  /** Specifies whether the row filter is sensitive. */
  sensitive?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rowFilterConfigurationSchema: Schema<RowFilterConfiguration> = s.object<RowFilterConfiguration>(
  {
    rowFilter: rowFilterSchema,
    sensitive: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
