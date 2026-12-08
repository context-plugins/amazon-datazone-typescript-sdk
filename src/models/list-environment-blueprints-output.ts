import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  environmentBlueprintSummarySchema,
  type EnvironmentBlueprintSummary,
} from "./environment-blueprint-summary.js";

export type ListEnvironmentBlueprintsOutput = {
  /** The results of the ListEnvironmentBlueprints action. */
  items: EnvironmentBlueprintSummary[];
  /**
   * When the number of blueprints in the environment is greater than the default value for the
   * MaxResults parameter, or if you explicitly specify a value for MaxResults that is less than the
   * number of blueprints in the environment, the response includes a pagination token named
   * NextToken. You can specify this NextToken value in a subsequent call to
   * ListEnvironmentBlueprintsto list the next set of blueprints.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEnvironmentBlueprintsOutputSchema: Schema<ListEnvironmentBlueprintsOutput> =
  s.object<ListEnvironmentBlueprintsOutput>(
    {
      items: s.array(s.lazy(() => environmentBlueprintSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
