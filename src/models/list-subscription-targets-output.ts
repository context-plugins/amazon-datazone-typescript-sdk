import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  subscriptionTargetSummarySchema,
  type SubscriptionTargetSummary,
} from "./subscription-target-summary.js";

export type ListSubscriptionTargetsOutput = {
  /** The results of the ListSubscriptionTargets action. */
  items: SubscriptionTargetSummary[];
  /**
   * When the number of subscription targets is greater than the default value for the MaxResults
   * parameter, or if you explicitly specify a value for MaxResults that is less than the number of
   * subscription targets, the response includes a pagination token named NextToken. You can specify
   * this NextToken value in a subsequent call to ListSubscriptionTargets to list the next set of
   * subscription targets.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSubscriptionTargetsOutputSchema: Schema<ListSubscriptionTargetsOutput> =
  s.object<ListSubscriptionTargetsOutput>(
    {
      items: s.array(s.lazy(() => subscriptionTargetSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
