import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InExpression = {
  /** The name of the column. */
  columnName: string;
  /** The values that might be in the expression. */
  values: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inExpressionSchema: Schema<InExpression> = s.object<InExpression>(
  {
    columnName: s.string(),
    values: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
