import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectionSummarySchema, type ConnectionSummary } from "./connection-summary.js";

export type ListConnectionsOutput = {
  /** The results of the ListConnections action. */
  items: ConnectionSummary[];
  /**
   * When the number of connections is greater than the default value for the MaxResults parameter,
   * or if you explicitly specify a value for MaxResults that is less than the number of
   * connections, the response includes a pagination token named NextToken. You can specify this
   * NextToken value in a subsequent call to ListConnections to list the next set of connections.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listConnectionsOutputSchema: Schema<ListConnectionsOutput> = s.object<ListConnectionsOutput>(
  {
    items: s.array(s.lazy(() => connectionSummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
