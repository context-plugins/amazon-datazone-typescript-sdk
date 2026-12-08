import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupProfileSummarySchema, type GroupProfileSummary } from "./group-profile-summary.js";

export type SearchGroupProfilesOutput = {
  /** The results of the SearchGroupProfiles action. */
  items?: GroupProfileSummary[];
  /**
   * When the number of results is greater than the default value for the MaxResults parameter, or
   * if you explicitly specify a value for MaxResults that is less than the number of results, the
   * response includes a pagination token named NextToken. You can specify this NextToken value in a
   * subsequent call to SearchGroupProfiles to list the next set of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchGroupProfilesOutputSchema: Schema<SearchGroupProfilesOutput> =
  s.object<SearchGroupProfilesOutput>(
    {
      items: s.optional(s.array(s.lazy(() => groupProfileSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
