import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { notebookSummarySchema, type NotebookSummary } from "./notebook-summary.js";

export type ListNotebooksOutput = {
  /** The results of the ListNotebooks action. */
  items?: NotebookSummary[];
  /**
   * When the number of notebooks is greater than the default value for the MaxResults parameter, or
   * if you explicitly specify a value for MaxResults that is less than the number of notebooks, the
   * response includes a pagination token named NextToken. You can specify this NextToken value in a
   * subsequent call to ListNotebooks to list the next set of notebooks.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listNotebooksOutputSchema: Schema<ListNotebooksOutput> = s.object<ListNotebooksOutput>(
  {
    items: s.optional(s.array(s.lazy(() => notebookSummarySchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
