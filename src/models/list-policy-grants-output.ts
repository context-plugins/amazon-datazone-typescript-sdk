import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policyGrantMemberSchema, type PolicyGrantMember } from "./policy-grant-member.js";

export type ListPolicyGrantsOutput = {
  /** The results of this action - the listed grants. */
  grantList: PolicyGrantMember[];
  /**
   * When the number of grants is greater than the default value for the MaxResults parameter, or if
   * you explicitly specify a value for MaxResults that is less than the number of grants, the
   * response includes a pagination token named NextToken. You can specify this NextToken value in a
   * subsequent call to ListPolicyGrants to list the next set of grants.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPolicyGrantsOutputSchema: Schema<ListPolicyGrantsOutput> = s.object<ListPolicyGrantsOutput>(
  {
    grantList: s.array(s.lazy(() => policyGrantMemberSchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
