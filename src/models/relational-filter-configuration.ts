import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterExpressionSchema, type FilterExpression } from "./filter-expression.js";

export type RelationalFilterConfiguration = {
  /** The database name specified in the relational filter configuration for the data source. */
  databaseName: string;
  /** The schema name specified in the relational filter configuration for the data source. */
  schemaName?: string;
  /**
   * The filter expressions specified in the relational filter configuration for the data source.
   */
  filterExpressions?: FilterExpression[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const relationalFilterConfigurationSchema: Schema<RelationalFilterConfiguration> =
  s.object<RelationalFilterConfiguration>(
    {
      databaseName: s.string(),
      schemaName: s.optional(s.string()),
      filterExpressions: s.optional(s.array(s.lazy(() => filterExpressionSchema))),
    },
    { additionalProperties: s.json() },
  );
