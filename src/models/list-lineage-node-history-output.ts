import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lineageNodeSummarySchema, type LineageNodeSummary } from "./lineage-node-summary.js";

export type ListLineageNodeHistoryOutput = {
  /** The nodes returned by the ListLineageNodeHistory action. */
  nodes?: LineageNodeSummary[];
  /**
   * When the number of history items is greater than the default value for the MaxResults
   * parameter, or if you explicitly specify a value for MaxResults that is less than the number of
   * items, the response includes a pagination token named NextToken. You can specify this NextToken
   * value in a subsequent call to ListLineageNodeHistory to list the next set of items.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLineageNodeHistoryOutputSchema: Schema<ListLineageNodeHistoryOutput> =
  s.object<ListLineageNodeHistoryOutput>(
    {
      nodes: s.optional(s.array(s.lazy(() => lineageNodeSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
