import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NameIdentifier = {
  /** The name in the name identifier. */
  name?: string;
  /** The namespace in the name identifier. */
  namespace?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const nameIdentifierSchema: Schema<NameIdentifier> = s.object<NameIdentifier>(
  {
    name: s.optional(s.string()),
    namespace: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
