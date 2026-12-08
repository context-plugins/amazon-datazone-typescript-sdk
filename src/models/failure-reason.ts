import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FailureReason = {
  /** The identifier of the resource that failed to delete. */
  id?: string;
  /** The error message associated with the resource that failed to delete. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failureReasonSchema: Schema<FailureReason> = s.object<FailureReason>(
  {
    id: s.optional(s.string()),
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
