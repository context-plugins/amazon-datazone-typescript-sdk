import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RejectChoice = {
  /** Specifies the target (for example, a column name) where a prediction can be rejected. */
  predictionTarget: string;
  /** Specifies the the automatically generated business metadata that can be rejected. */
  predictionChoices?: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rejectChoiceSchema: Schema<RejectChoice> = s.object<RejectChoice>(
  {
    predictionTarget: s.string(),
    predictionChoices: s.optional(s.array(s.int())),
  },
  { additionalProperties: s.json() },
);
