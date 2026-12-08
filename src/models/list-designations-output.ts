import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { designationSummarySchema, type DesignationSummary } from "./designation-summary.js";

export type ListDesignationsOutput = {
  /**
   * The designation summaries that ListDesignations returned. Each item contains summary
   * information about a designation in the domain.
   */
  items?: DesignationSummary[];
  /**
   * A pagination token that indicates that more results are available. Pass this token to a
   * subsequent call to ListDesignations to retrieve the next page of results. If there are no more
   * results, this value is null.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDesignationsOutputSchema: Schema<ListDesignationsOutput> = s.object<ListDesignationsOutput>(
  {
    items: s.optional(s.array(s.lazy(() => designationSummarySchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
