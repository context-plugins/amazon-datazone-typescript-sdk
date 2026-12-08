import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AdditionalAttributes = {
  /** Names of forms on the query entity that can be requested in the response. */
  formNames?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const additionalAttributesSchema: Schema<AdditionalAttributes> = s.object<AdditionalAttributes>(
  {
    formNames: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
