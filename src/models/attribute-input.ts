import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formInputSchema, type FormInput } from "./form-input.js";

export type AttributeInput = {
  /** The ID of the attribute. */
  attributeIdentifier: string;
  /** The metadata forms as part of the attribute input. */
  forms: FormInput[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attributeInputSchema: Schema<AttributeInput> = s.object<AttributeInput>(
  {
    attributeIdentifier: s.string(),
    forms: s.array(s.lazy(() => formInputSchema)),
  },
  { additionalProperties: s.json() },
);
