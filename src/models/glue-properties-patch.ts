import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { glueConnectionPatchSchema, type GlueConnectionPatch } from "./glue-connection-patch.js";

export type GluePropertiesPatch = {
  glueConnectionInput?: GlueConnectionPatch;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gluePropertiesPatchSchema: Schema<GluePropertiesPatch> = s.object<GluePropertiesPatch>(
  {
    glueConnectionInput: s.optional(s.lazy(() => glueConnectionPatchSchema)),
  },
  { additionalProperties: s.json() },
);
