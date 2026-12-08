import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSourceRunActivitySchema, type DataSourceRunActivity } from "./data-source-run-activity.js";

export type ListDataSourceRunActivitiesOutput = {
  /** The results of the ListDataSourceRunActivities action. */
  items: DataSourceRunActivity[];
  /**
   * When the number of activities is greater than the default value for the MaxResults parameter,
   * or if you explicitly specify a value for MaxResults that is less than the number of activities,
   * the response includes a pagination token named NextToken. You can specify this NextToken value
   * in a subsequent call to ListDataSourceRunActivities to list the next set of activities.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDataSourceRunActivitiesOutputSchema: Schema<ListDataSourceRunActivitiesOutput> =
  s.object<ListDataSourceRunActivitiesOutput>(
    {
      items: s.array(s.lazy(() => dataSourceRunActivitySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
