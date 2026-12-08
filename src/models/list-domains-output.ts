import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainSummarySchema, type DomainSummary } from "./domain-summary.js";

export type ListDomainsOutput = {
  /** The results of the ListDomains action. */
  items: DomainSummary[];
  /**
   * When the number of domains is greater than the default value for the MaxResults parameter, or
   * if you explicitly specify a value for MaxResults that is less than the number of domains, the
   * response includes a pagination token named NextToken. You can specify this NextToken value in a
   * subsequent call to ListDomains to list the next set of domains.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDomainsOutputSchema: Schema<ListDomainsOutput> = s.object<ListDomainsOutput>(
  {
    items: s.array(s.lazy(() => domainSummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
