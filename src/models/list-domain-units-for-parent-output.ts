import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainUnitSummarySchema, type DomainUnitSummary } from "./domain-unit-summary.js";

export type ListDomainUnitsForParentOutput = {
  /** The results returned by this action. */
  items: DomainUnitSummary[];
  /**
   * When the number of domain units is greater than the default value for the MaxResults parameter,
   * or if you explicitly specify a value for MaxResults that is less than the number of domain
   * units, the response includes a pagination token named NextToken. You can specify this NextToken
   * value in a subsequent call to ListDomainUnitsForParent to list the next set of domain units.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDomainUnitsForParentOutputSchema: Schema<ListDomainUnitsForParentOutput> =
  s.object<ListDomainUnitsForParentOutput>(
    {
      items: s.array(s.lazy(() => domainUnitSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
