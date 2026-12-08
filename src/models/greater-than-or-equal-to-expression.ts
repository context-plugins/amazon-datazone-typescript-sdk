import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GreaterThanOrEqualToExpression = {
  /** The name of the column. */
  columnName: string;
  /** The value that might be greater than or equal to an expression. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const greaterThanOrEqualToExpressionSchema: Schema<GreaterThanOrEqualToExpression> =
  s.object<GreaterThanOrEqualToExpression>(
    {
      columnName: s.string(),
      value: s.string(),
    },
    { additionalProperties: s.json() },
  );
