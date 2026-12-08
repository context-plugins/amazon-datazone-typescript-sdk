import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetRevisionSchema, type AssetRevision } from "./asset-revision.js";

export type ListAssetRevisionsOutput = {
  /** The results of the ListAssetRevisions action. */
  items?: AssetRevision[];
  /**
   * When the number of revisions is greater than the default value for the MaxResults parameter, or
   * if you explicitly specify a value for MaxResults that is less than the number of revisions, the
   * response includes a pagination token named NextToken. You can specify this NextToken value in a
   * subsequent call to ListAssetRevisions to list the next set of revisions.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAssetRevisionsOutputSchema: Schema<ListAssetRevisionsOutput> =
  s.object<ListAssetRevisionsOutput>(
    {
      items: s.optional(s.array(s.lazy(() => assetRevisionSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
