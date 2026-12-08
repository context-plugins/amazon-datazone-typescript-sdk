import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NotInExpression = {
  /** The name of the column. */
  columnName: string;
  /** The value that might not be in the expression. */
  values: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const notInExpressionSchema: Schema<NotInExpression> = s.object<NotInExpression>(
  {
    columnName: s.string(),
    values: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
