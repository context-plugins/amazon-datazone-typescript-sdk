import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MatchOffset = {
  /** The 0-indexed number indicating the start position (inclusive) of a matched term. */
  startOffset?: number;
  /** The 0-indexed number indicating the end position (exclusive) of a matched term. */
  endOffset?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const matchOffsetSchema: Schema<MatchOffset> = s.object<MatchOffset>(
  {
    startOffset: s.optional(s.int()),
    endOffset: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
