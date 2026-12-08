import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RunStatisticsForAssets = {
  /** The added statistic for the data source run. */
  added?: number;
  /** The updated statistic for the data source run. */
  updated?: number;
  /** The unchanged statistic for the data source run. */
  unchanged?: number;
  /** The skipped statistic for the data source run. */
  skipped?: number;
  /** The failed statistic for the data source run. */
  failed?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runStatisticsForAssetsSchema: Schema<RunStatisticsForAssets> = s.object<RunStatisticsForAssets>(
  {
    added: s.optional(s.int()),
    updated: s.optional(s.int()),
    unchanged: s.optional(s.int()),
    skipped: s.optional(s.int()),
    failed: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
