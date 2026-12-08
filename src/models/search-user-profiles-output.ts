import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userProfileSummarySchema, type UserProfileSummary } from "./user-profile-summary.js";

export type SearchUserProfilesOutput = {
  /** The results of the SearchUserProfiles action. */
  items?: UserProfileSummary[];
  /**
   * When the number of results is greater than the default value for the MaxResults parameter, or
   * if you explicitly specify a value for MaxResults that is less than the number of results, the
   * response includes a pagination token named NextToken. You can specify this NextToken value in a
   * subsequent call to SearchUserProfiles to list the next set of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchUserProfilesOutputSchema: Schema<SearchUserProfilesOutput> =
  s.object<SearchUserProfilesOutput>(
    {
      items: s.optional(s.array(s.lazy(() => userProfileSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
