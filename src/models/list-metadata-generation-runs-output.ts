import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  metadataGenerationRunItemSchema,
  type MetadataGenerationRunItem,
} from "./metadata-generation-run-item.js";

export type ListMetadataGenerationRunsOutput = {
  /** The results of the ListMetadataGenerationRuns action. */
  items?: MetadataGenerationRunItem[];
  /**
   * When the number of metadata generation runs is greater than the default value for the
   * MaxResults parameter, or if you explicitly specify a value for MaxResults that is less than the
   * number of metadata generation runs, the response includes a pagination token named NextToken.
   * You can specify this NextToken value in a subsequent call to ListMetadataGenerationRuns to list
   * the next set of revisions.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listMetadataGenerationRunsOutputSchema: Schema<ListMetadataGenerationRunsOutput> =
  s.object<ListMetadataGenerationRunsOutput>(
    {
      items: s.optional(s.array(s.lazy(() => metadataGenerationRunItemSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
