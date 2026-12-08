import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lineageSqlQueryRunDetailsSchema,
  type LineageSqlQueryRunDetails,
} from "./lineage-sql-query-run-details.js";

export type LineageRunDetails = {
  sqlQueryRunDetails?: LineageSqlQueryRunDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lineageRunDetailsSchema: Schema<LineageRunDetails> = s.object<LineageRunDetails>(
  {
    sqlQueryRunDetails: s.optional(s.lazy(() => lineageSqlQueryRunDetailsSchema)),
  },
  { additionalProperties: s.json() },
);
