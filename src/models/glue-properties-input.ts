import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { glueConnectionInputSchema, type GlueConnectionInput } from "./glue-connection-input.js";

export type GluePropertiesInput = {
  glueConnectionInput?: GlueConnectionInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gluePropertiesInputSchema: Schema<GluePropertiesInput> = s.object<GluePropertiesInput>(
  {
    glueConnectionInput: s.optional(s.lazy(() => glueConnectionInputSchema)),
  },
  { additionalProperties: s.json() },
);
