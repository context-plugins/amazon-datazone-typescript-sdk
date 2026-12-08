import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the search filter operator. */
export const Operator = {
  Eq: "EQ",
  Le: "LE",
  Lt: "LT",
  Ge: "GE",
  Gt: "GT",
  TextSearch: "TEXT_SEARCH",
} as const;
export type Operator = (typeof Operator)[keyof typeof Operator] | (string & {});

export const operatorSchema: EnumSchema<Operator> = s.enumOf<Operator>(Operator);
