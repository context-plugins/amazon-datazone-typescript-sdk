import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { matchOffsetSchema, type MatchOffset } from "./match-offset.js";

export type TextMatchItem = {
  /** The name of the attribute. */
  attribute?: string;
  /** Snippet of attribute text containing highlighted content. */
  text?: string;
  /** List of offsets indicating matching terms in the TextMatchItem text. */
  matchOffsets?: MatchOffset[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const textMatchItemSchema: Schema<TextMatchItem> = s.object<TextMatchItem>(
  {
    attribute: s.optional(s.string()),
    text: s.optional(s.string()),
    matchOffsets: s.optional(s.array(s.lazy(() => matchOffsetSchema))),
  },
  { additionalProperties: s.json() },
);
