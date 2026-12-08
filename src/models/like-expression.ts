import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LikeExpression = {
  /** The name of the column. */
  columnName: string;
  /** The value that might be like the expression. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const likeExpressionSchema: Schema<LikeExpression> = s.object<LikeExpression>(
  {
    columnName: s.string(),
    value: s.string(),
  },
  { additionalProperties: s.json() },
);
