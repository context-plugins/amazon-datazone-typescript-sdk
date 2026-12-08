import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GreaterThanExpression = {
  /** The name of the column. */
  columnName: string;
  /** The value that might be greater than an expression. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const greaterThanExpressionSchema: Schema<GreaterThanExpression> = s.object<GreaterThanExpression>(
  {
    columnName: s.string(),
    value: s.string(),
  },
  { additionalProperties: s.json() },
);
