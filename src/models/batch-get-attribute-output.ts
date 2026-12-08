import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formOutputSchema, type FormOutput } from "./form-output.js";

export type BatchGetAttributeOutput = {
  /** The attribute ID. */
  attributeIdentifier: string;
  /** The metadata forms that are part of the results of the BatchGetAttribute action. */
  forms?: FormOutput[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetAttributeOutputSchema: Schema<BatchGetAttributeOutput> =
  s.object<BatchGetAttributeOutput>(
    {
      attributeIdentifier: s.string(),
      forms: s.optional(s.array(s.lazy(() => formOutputSchema))),
    },
    { additionalProperties: s.json() },
  );
