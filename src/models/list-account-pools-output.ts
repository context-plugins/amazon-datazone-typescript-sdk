import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountPoolSummarySchema, type AccountPoolSummary } from "./account-pool-summary.js";

export type ListAccountPoolsOutput = {
  /** The results of the ListAccountPools operation. */
  items?: AccountPoolSummary[];
  /**
   * When the number of account pools is greater than the default value for the MaxResults
   * parameter, or if you explicitly specify a value for MaxResults that is less than the number of
   * account pools, the response includes a pagination token named NextToken. You can specify this
   * NextToken value in a subsequent call to ListAccountPools to list the next set of account pools.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAccountPoolsOutputSchema: Schema<ListAccountPoolsOutput> = s.object<ListAccountPoolsOutput>(
  {
    items: s.optional(s.array(s.lazy(() => accountPoolSummarySchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
