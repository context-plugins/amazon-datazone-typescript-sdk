import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IsNullExpression = {
  /** The name of the column. */
  columnName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const isNullExpressionSchema: Schema<IsNullExpression> = s.object<IsNullExpression>(
  {
    columnName: s.string(),
  },
  { additionalProperties: s.json() },
);
