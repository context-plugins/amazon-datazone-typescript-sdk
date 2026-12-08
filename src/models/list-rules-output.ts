import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleSummarySchema, type RuleSummary } from "./rule-summary.js";

export type ListRulesOutput = {
  /** The results of the ListRules action. */
  items: RuleSummary[];
  /**
   * When the number of rules is greater than the default value for the MaxResults parameter, or if
   * you explicitly specify a value for MaxResults that is less than the number of rules, the
   * response includes a pagination token named NextToken. You can specify this NextToken value in a
   * subsequent call to ListRules to list the next set of rules.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRulesOutputSchema: Schema<ListRulesOutput> = s.object<ListRulesOutput>(
  {
    items: s.array(s.lazy(() => ruleSummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
