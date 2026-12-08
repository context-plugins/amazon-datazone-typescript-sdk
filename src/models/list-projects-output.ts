import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { projectSummarySchema, type ProjectSummary } from "./project-summary.js";

export type ListProjectsOutput = {
  /** The results of the ListProjects action. */
  items?: ProjectSummary[];
  /**
   * When the number of projects is greater than the default value for the MaxResults parameter, or
   * if you explicitly specify a value for MaxResults that is less than the number of projects, the
   * response includes a pagination token named NextToken. You can specify this NextToken value in a
   * subsequent call to ListProjects to list the next set of projects.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listProjectsOutputSchema: Schema<ListProjectsOutput> = s.object<ListProjectsOutput>(
  {
    items: s.optional(s.array(s.lazy(() => projectSummarySchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
