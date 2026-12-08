import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userTypeSchema, type UserType } from "./user-type.js";

export type V2DomainsSearchUserProfilesRequest = {
  /** Specifies the user type for the SearchUserProfiles action. */
  userType: UserType;
  /** Specifies the text for which to search. */
  searchText?: string;
  /**
   * The maximum number of results to return in a single call to SearchUserProfiles. When the number
   * of results to be listed is greater than the value of MaxResults, the response contains a
   * NextToken value that you can use in a subsequent call to SearchUserProfiles to list the next
   * set of results.
   */
  maxResults?: number;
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

export const v2DomainsSearchUserProfilesRequestSchema: Schema<V2DomainsSearchUserProfilesRequest> =
  s.object<V2DomainsSearchUserProfilesRequest>(
    {
      userType: userTypeSchema,
      searchText: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
