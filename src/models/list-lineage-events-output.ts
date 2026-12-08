import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lineageEventSummarySchema, type LineageEventSummary } from "./lineage-event-summary.js";

export type ListLineageEventsOutput = {
  /** The results of the ListLineageEvents action. */
  items?: LineageEventSummary[];
  /**
   * When the number of lineage events is greater than the default value for the MaxResults
   * parameter, or if you explicitly specify a value for MaxResults that is less than the number of
   * lineage events, the response includes a pagination token named NextToken. You can specify this
   * NextToken value in a subsequent call to ListLineageEvents to list the next set of lineage
   * events.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLineageEventsOutputSchema: Schema<ListLineageEventsOutput> =
  s.object<ListLineageEventsOutput>(
    {
      items: s.optional(s.array(s.lazy(() => lineageEventSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
