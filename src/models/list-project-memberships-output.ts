import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { projectMemberSchema, type ProjectMember } from "./project-member.js";

export type ListProjectMembershipsOutput = {
  /** The members of the project. */
  members: ProjectMember[];
  /**
   * When the number of memberships is greater than the default value for the MaxResults parameter,
   * or if you explicitly specify a value for MaxResults that is less than the number of
   * memberships, the response includes a pagination token named NextToken. You can specify this
   * NextToken value in a subsequent call to ListProjectMemberships to list the next set of
   * memberships.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listProjectMembershipsOutputSchema: Schema<ListProjectMembershipsOutput> =
  s.object<ListProjectMembershipsOutput>(
    {
      members: s.array(s.lazy(() => projectMemberSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
