import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { equalToExpressionSchema, type EqualToExpression } from "./equal-to-expression.js";
import { greaterThanExpressionSchema, type GreaterThanExpression } from "./greater-than-expression.js";
import {
  greaterThanOrEqualToExpressionSchema,
  type GreaterThanOrEqualToExpression,
} from "./greater-than-or-equal-to-expression.js";
import { inExpressionSchema, type InExpression } from "./in-expression.js";
import { isNotNullExpressionSchema, type IsNotNullExpression } from "./is-not-null-expression.js";
import { isNullExpressionSchema, type IsNullExpression } from "./is-null-expression.js";
import { lessThanExpressionSchema, type LessThanExpression } from "./less-than-expression.js";
import {
  lessThanOrEqualToExpressionSchema,
  type LessThanOrEqualToExpression,
} from "./less-than-or-equal-to-expression.js";
import { likeExpressionSchema, type LikeExpression } from "./like-expression.js";
import { notEqualToExpressionSchema, type NotEqualToExpression } from "./not-equal-to-expression.js";
import { notInExpressionSchema, type NotInExpression } from "./not-in-expression.js";
import { notLikeExpressionSchema, type NotLikeExpression } from "./not-like-expression.js";

/** Exactly one member is set. */
export type RowFilterExpression = {
  equalTo?: EqualToExpression;
  notEqualTo?: NotEqualToExpression;
  greaterThan?: GreaterThanExpression;
  lessThan?: LessThanExpression;
  greaterThanOrEqualTo?: GreaterThanOrEqualToExpression;
  lessThanOrEqualTo?: LessThanOrEqualToExpression;
  isNull?: IsNullExpression;
  isNotNull?: IsNotNullExpression;
  in?: InExpression;
  notIn?: NotInExpression;
  like?: LikeExpression;
  notLike?: NotLikeExpression;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rowFilterExpressionSchema: Schema<RowFilterExpression> = s.object<RowFilterExpression>(
  {
    equalTo: s.optional(s.lazy(() => equalToExpressionSchema)),
    notEqualTo: s.optional(s.lazy(() => notEqualToExpressionSchema)),
    greaterThan: s.optional(s.lazy(() => greaterThanExpressionSchema)),
    lessThan: s.optional(s.lazy(() => lessThanExpressionSchema)),
    greaterThanOrEqualTo: s.optional(s.lazy(() => greaterThanOrEqualToExpressionSchema)),
    lessThanOrEqualTo: s.optional(s.lazy(() => lessThanOrEqualToExpressionSchema)),
    isNull: s.optional(s.lazy(() => isNullExpressionSchema)),
    isNotNull: s.optional(s.lazy(() => isNotNullExpressionSchema)),
    in: s.optional(s.lazy(() => inExpressionSchema)),
    notIn: s.optional(s.lazy(() => notInExpressionSchema)),
    like: s.optional(s.lazy(() => likeExpressionSchema)),
    notLike: s.optional(s.lazy(() => notLikeExpressionSchema)),
  },
  { additionalProperties: s.json() },
);
