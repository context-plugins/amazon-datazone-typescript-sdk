import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IsNotNullExpression = {
  /** The name of the column. */
  columnName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const isNotNullExpressionSchema: Schema<IsNotNullExpression> = s.object<IsNotNullExpression>(
  {
    columnName: s.string(),
  },
  { additionalProperties: s.json() },
);
