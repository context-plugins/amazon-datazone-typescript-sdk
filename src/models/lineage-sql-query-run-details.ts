import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LineageSqlQueryRunDetails = {
  /** The query start time in the SQL query run details of a data lineage run. */
  queryStartTime?: string;
  /** The query end time in the SQL query run details of a data lineage run. */
  queryEndTime?: string;
  /** The total queries processed in the SQL query run details of a data lineage run. */
  totalQueriesProcessed?: number;
  /** The number of queries that failed in the SQL query run details of a data lineage run. */
  numQueriesFailed?: number;
  /** The error message of the SQL query run details of a data lineage run. */
  errorMessages?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lineageSqlQueryRunDetailsSchema: Schema<LineageSqlQueryRunDetails> =
  s.object<LineageSqlQueryRunDetails>(
    {
      queryStartTime: s.optional(s.string()),
      queryEndTime: s.optional(s.string()),
      totalQueriesProcessed: s.optional(s.int()),
      numQueriesFailed: s.optional(s.int()),
      errorMessages: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
