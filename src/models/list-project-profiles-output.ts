import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { projectProfileSummarySchema, type ProjectProfileSummary } from "./project-profile-summary.js";

export type ListProjectProfilesOutput = {
  /** The results of the ListProjectProfiles action. */
  items?: ProjectProfileSummary[];
  /**
   * When the number of project profiles is greater than the default value for the MaxResults
   * parameter, or if you explicitly specify a value for MaxResults that is less than the number of
   * project profiles, the response includes a pagination token named NextToken. You can specify
   * this NextToken value in a subsequent call to ListProjectProfiles to list the next set of
   * project profiles.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listProjectProfilesOutputSchema: Schema<ListProjectProfilesOutput> =
  s.object<ListProjectProfilesOutput>(
    {
      items: s.optional(s.array(s.lazy(() => projectProfileSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
