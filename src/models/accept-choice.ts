import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AcceptChoice = {
  /** Specifies the target (for example, a column name) where a prediction can be accepted. */
  predictionTarget: string;
  /**
   * Specifies the prediction (aka, the automatically generated piece of metadata) that can be
   * accepted.
   */
  predictionChoice?: number;
  /** The edit of the prediction. */
  editedValue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const acceptChoiceSchema: Schema<AcceptChoice> = s.object<AcceptChoice>(
  {
    predictionTarget: s.string(),
    predictionChoice: s.optional(s.int()),
    editedValue: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
