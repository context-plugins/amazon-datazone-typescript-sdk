import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AttributeError = {
  /** The attribute ID as part of the attribute error. */
  attributeIdentifier: string;
  /** The code generated as part of the attribute error. */
  code: string;
  /** The message generated as part of the attribute error. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attributeErrorSchema: Schema<AttributeError> = s.object<AttributeError>(
  {
    attributeIdentifier: s.string(),
    code: s.string(),
    message: s.string(),
  },
  { additionalProperties: s.json() },
);
