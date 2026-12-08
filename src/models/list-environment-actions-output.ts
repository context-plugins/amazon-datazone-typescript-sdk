import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  environmentActionSummarySchema,
  type EnvironmentActionSummary,
} from "./environment-action-summary.js";

export type ListEnvironmentActionsOutput = {
  /** The results of ListEnvironmentActions. */
  items?: EnvironmentActionSummary[];
  /**
   * When the number of environment actions is greater than the default value for the MaxResults
   * parameter, or if you explicitly specify a value for MaxResults that is less than the number of
   * environment actions, the response includes a pagination token named NextToken. You can specify
   * this NextToken value in a subsequent call to ListEnvironmentActions to list the next set of
   * environment actions.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEnvironmentActionsOutputSchema: Schema<ListEnvironmentActionsOutput> =
  s.object<ListEnvironmentActionsOutput>(
    {
      items: s.optional(s.array(s.lazy(() => environmentActionSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
