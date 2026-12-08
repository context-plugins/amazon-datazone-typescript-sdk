import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { importStatusSchema, type ImportStatus } from "./import-status.js";

export type DataSourceRunLineageSummary = {
  /** The import status that's part of the run lineage summary of a data source. */
  importStatus?: ImportStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSourceRunLineageSummarySchema: Schema<DataSourceRunLineageSummary> =
  s.object<DataSourceRunLineageSummary>(
    {
      importStatus: s.optional(s.lazy(() => importStatusSchema)),
    },
    { additionalProperties: s.json() },
  );
