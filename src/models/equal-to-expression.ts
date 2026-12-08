import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EqualToExpression = {
  /** The name of the column. */
  columnName: string;
  /** The value that might be equal to an expression. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const equalToExpressionSchema: Schema<EqualToExpression> = s.object<EqualToExpression>(
  {
    columnName: s.string(),
    value: s.string(),
  },
  { additionalProperties: s.json() },
);
