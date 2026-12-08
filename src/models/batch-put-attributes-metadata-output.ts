import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeErrorSchema, type AttributeError } from "./attribute-error.js";
import { batchPutAttributeOutputSchema, type BatchPutAttributeOutput } from "./batch-put-attribute-output.js";

export type BatchPutAttributesMetadataOutput = {
  /** The errors generated when the BatchPutAttributeMetadata action is invoked. */
  errors?: AttributeError[];
  /** The results of the BatchPutAttributeMetadata action. */
  attributes?: BatchPutAttributeOutput[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchPutAttributesMetadataOutputSchema: Schema<BatchPutAttributesMetadataOutput> =
  s.object<BatchPutAttributesMetadataOutput>(
    {
      errors: s.optional(s.array(s.lazy(() => attributeErrorSchema))),
      attributes: s.optional(s.array(s.lazy(() => batchPutAttributeOutputSchema))),
    },
    { additionalProperties: s.json() },
  );
