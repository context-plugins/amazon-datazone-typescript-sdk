import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rowFilterExpressionSchema, type RowFilterExpression } from "./row-filter-expression.js";

/** Exactly one member is set. */
export type RowFilter = {
  /** Exactly one member is set. */
  expression?: RowFilterExpression;
  /** The 'and' clause of the row filter. */
  and?: RowFilter[];
  /** The 'or' clause of the row filter. */
  or?: RowFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rowFilterSchema: Schema<RowFilter> = s.object<RowFilter>(
  {
    expression: s.optional(s.lazy(() => rowFilterExpressionSchema)),
    and: s.optional(s.array(s.lazy(() => rowFilterSchema))),
    or: s.optional(s.array(s.lazy(() => rowFilterSchema))),
  },
  { additionalProperties: s.json() },
);
