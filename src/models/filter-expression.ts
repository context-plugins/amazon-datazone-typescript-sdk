import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAmazonDataZoneDataSourcesApiSchema,
  type TypeAmazonDataZoneDataSourcesApi,
} from "./type-amazon-data-zone-data-sources-api.js";

export type FilterExpression = {
  /** The search filter explresison type. */
  type: TypeAmazonDataZoneDataSourcesApi;
  /** The search filter expression. */
  expression: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterExpressionSchema: Schema<FilterExpression> = s.object<FilterExpression>(
  {
    type: typeAmazonDataZoneDataSourcesApiSchema,
    expression: s.string(),
  },
  { additionalProperties: s.json() },
);
