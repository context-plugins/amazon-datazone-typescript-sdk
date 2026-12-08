import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { environmentSummarySchema, type EnvironmentSummary } from "./environment-summary.js";

export type ListEnvironmentsOutput = {
  /** The results of the ListEnvironments action. */
  items: EnvironmentSummary[];
  /**
   * When the number of environments is greater than the default value for the MaxResults parameter,
   * or if you explicitly specify a value for MaxResults that is less than the number of
   * environments, the response includes a pagination token named NextToken. You can specify this
   * NextToken value in a subsequent call to ListEnvironments to list the next set of environments.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEnvironmentsOutputSchema: Schema<ListEnvironmentsOutput> = s.object<ListEnvironmentsOutput>(
  {
    items: s.array(s.lazy(() => environmentSummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
