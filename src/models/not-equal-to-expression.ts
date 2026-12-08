import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NotEqualToExpression = {
  /** The name of the column. */
  columnName: string;
  /** The value that might not be equal to the expression. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const notEqualToExpressionSchema: Schema<NotEqualToExpression> = s.object<NotEqualToExpression>(
  {
    columnName: s.string(),
    value: s.string(),
  },
  { additionalProperties: s.json() },
);
