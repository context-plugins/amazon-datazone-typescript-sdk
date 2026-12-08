import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  environmentBlueprintConfigurationItemSchema,
  type EnvironmentBlueprintConfigurationItem,
} from "./environment-blueprint-configuration-item.js";

export type ListEnvironmentBlueprintConfigurationsOutput = {
  /** The results of the ListEnvironmentBlueprintConfigurations action. */
  items?: EnvironmentBlueprintConfigurationItem[];
  /**
   * When the number of blueprint configurations is greater than the default value for the
   * MaxResults parameter, or if you explicitly specify a value for MaxResults that is less than the
   * number of configurations, the response includes a pagination token named NextToken. You can
   * specify this NextToken value in a subsequent call to ListEnvironmentBlueprintConfigurations to
   * list the next set of configurations.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEnvironmentBlueprintConfigurationsOutputSchema: Schema<ListEnvironmentBlueprintConfigurationsOutput> =
  s.object<ListEnvironmentBlueprintConfigurationsOutput>(
    {
      items: s.optional(s.array(s.lazy(() => environmentBlueprintConfigurationItemSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
