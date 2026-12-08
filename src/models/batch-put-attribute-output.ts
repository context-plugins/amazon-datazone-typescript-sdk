import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchPutAttributeOutput = {
  /** The attribute ID. */
  attributeIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchPutAttributeOutputSchema: Schema<BatchPutAttributeOutput> =
  s.object<BatchPutAttributeOutput>(
    {
      attributeIdentifier: s.string(),
    },
    { additionalProperties: s.json() },
  );
