import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { textMatchItemSchema, type TextMatchItem } from "./text-match-item.js";

/** Exactly one member is set. */
export type MatchRationaleItem = {
  /** A list of TextMatchItems. */
  textMatches?: TextMatchItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const matchRationaleItemSchema: Schema<MatchRationaleItem> = s.object<MatchRationaleItem>(
  {
    textMatches: s.optional(s.array(s.lazy(() => textMatchItemSchema))),
  },
  { additionalProperties: s.json() },
);
