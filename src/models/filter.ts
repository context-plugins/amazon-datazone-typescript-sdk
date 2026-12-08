import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operatorSchema, type Operator } from "./operator.js";

export type Filter = {
  /** A search filter attribute in Amazon DataZone. */
  attribute: string;
  /** A search filter string value in Amazon DataZone. */
  value?: string;
  /** A search filter integer value in Amazon DataZone. */
  intValue?: number;
  /** Specifies the search filter operator. */
  operator?: Operator;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterSchema: Schema<Filter> = s.object<Filter>(
  {
    attribute: s.string(),
    value: s.optional(s.string()),
    intValue: s.optional(s.int()),
    operator: s.optional(s.lazy(() => operatorSchema)),
  },
  { additionalProperties: s.json() },
);
