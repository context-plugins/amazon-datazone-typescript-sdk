import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type Model = {
  /** Indicates the smithy model of the API. */
  smithy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modelSchema: Schema<Model> = s.object<Model>(
  {
    smithy: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
