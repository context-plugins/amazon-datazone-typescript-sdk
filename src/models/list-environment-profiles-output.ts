import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  environmentProfileSummarySchema,
  type EnvironmentProfileSummary,
} from "./environment-profile-summary.js";

export type ListEnvironmentProfilesOutput = {
  /** The results of the ListEnvironmentProfiles action. */
  items: EnvironmentProfileSummary[];
  /**
   * When the number of environment profiles is greater than the default value for the MaxResults
   * parameter, or if you explicitly specify a value for MaxResults that is less than the number of
   * environment profiles, the response includes a pagination token named NextToken. You can specify
   * this NextToken value in a subsequent call to ListEnvironmentProfiles to list the next set of
   * environment profiles.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEnvironmentProfilesOutputSchema: Schema<ListEnvironmentProfilesOutput> =
  s.object<ListEnvironmentProfilesOutput>(
    {
      items: s.array(s.lazy(() => environmentProfileSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
