import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  columnFilterConfigurationSchema,
  type ColumnFilterConfiguration,
} from "./column-filter-configuration.js";
import { rowFilterConfigurationSchema, type RowFilterConfiguration } from "./row-filter-configuration.js";

/** Exactly one member is set. */
export type AssetFilterConfiguration = {
  columnConfiguration?: ColumnFilterConfiguration;
  rowConfiguration?: RowFilterConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetFilterConfigurationSchema: Schema<AssetFilterConfiguration> =
  s.object<AssetFilterConfiguration>(
    {
      columnConfiguration: s.optional(s.lazy(() => columnFilterConfigurationSchema)),
      rowConfiguration: s.optional(s.lazy(() => rowFilterConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
