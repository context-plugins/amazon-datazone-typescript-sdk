import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataProductRevisionSchema, type DataProductRevision } from "./data-product-revision.js";

export type ListDataProductRevisionsOutput = {
  /** The results of the ListDataProductRevisions action. */
  items: DataProductRevision[];
  /**
   * When the number of data product revisions is greater than the default value for the MaxResults
   * parameter, or if you explicitly specify a value for MaxResults that is less than the number of
   * data product revisions, the response includes a pagination token named NextToken. You can
   * specify this NextToken value in a subsequent call to ListDataProductRevisions to list the next
   * set of data product revisions.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDataProductRevisionsOutputSchema: Schema<ListDataProductRevisionsOutput> =
  s.object<ListDataProductRevisionsOutput>(
    {
      items: s.array(s.lazy(() => dataProductRevisionSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
