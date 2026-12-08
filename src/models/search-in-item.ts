import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SearchInItem = {
  /** The search attribute. */
  attribute: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchInItemSchema: Schema<SearchInItem> = s.object<SearchInItem>(
  {
    attribute: s.string(),
  },
  { additionalProperties: s.json() },
);
