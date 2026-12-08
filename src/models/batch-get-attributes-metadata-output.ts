import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeErrorSchema, type AttributeError } from "./attribute-error.js";
import { batchGetAttributeOutputSchema, type BatchGetAttributeOutput } from "./batch-get-attribute-output.js";

export type BatchGetAttributesMetadataOutput = {
  /** The results of the BatchGetAttributesMetadata action. */
  attributes?: BatchGetAttributeOutput[];
  /** The errors generated when the BatchGetAttributesMetadata action is invoked. */
  errors: AttributeError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetAttributesMetadataOutputSchema: Schema<BatchGetAttributesMetadataOutput> =
  s.object<BatchGetAttributesMetadataOutput>(
    {
      attributes: s.optional(s.array(s.lazy(() => batchGetAttributeOutputSchema))),
      errors: s.array(s.lazy(() => attributeErrorSchema)),
    },
    { additionalProperties: s.json() },
  );
