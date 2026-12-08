import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { subscriptionSummarySchema, type SubscriptionSummary } from "./subscription-summary.js";

export type ListSubscriptionsOutput = {
  /** The results of the ListSubscriptions action. */
  items: SubscriptionSummary[];
  /**
   * When the number of subscriptions is greater than the default value for the MaxResults
   * parameter, or if you explicitly specify a value for MaxResults that is less than the number of
   * subscriptions, the response includes a pagination token named NextToken. You can specify this
   * NextToken value in a subsequent call to ListSubscriptions to list the next set of
   * subscriptions.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSubscriptionsOutputSchema: Schema<ListSubscriptionsOutput> =
  s.object<ListSubscriptionsOutput>(
    {
      items: s.array(s.lazy(() => subscriptionSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
