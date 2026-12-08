import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteConnectionOutput = {
  /** The status of the action. */
  status?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteConnectionOutputSchema: Schema<DeleteConnectionOutput> = s.object<DeleteConnectionOutput>(
  {
    status: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
