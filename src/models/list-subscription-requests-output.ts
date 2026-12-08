import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  subscriptionRequestSummarySchema,
  type SubscriptionRequestSummary,
} from "./subscription-request-summary.js";

export type ListSubscriptionRequestsOutput = {
  /** The results of the ListSubscriptionRequests action. */
  items: SubscriptionRequestSummary[];
  /**
   * When the number of subscription requests is greater than the default value for the MaxResults
   * parameter, or if you explicitly specify a value for MaxResults that is less than the number of
   * subscription requests, the response includes a pagination token named NextToken. You can
   * specify this NextToken value in a subsequent call to ListSubscriptionRequests to list the next
   * set of subscription requests.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSubscriptionRequestsOutputSchema: Schema<ListSubscriptionRequestsOutput> =
  s.object<ListSubscriptionRequestsOutput>(
    {
      items: s.array(s.lazy(() => subscriptionRequestSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
