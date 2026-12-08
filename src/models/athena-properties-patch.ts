import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AthenaPropertiesPatch = {
  /** The Amazon Athena workgroup name of a connection. */
  workgroupName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const athenaPropertiesPatchSchema: Schema<AthenaPropertiesPatch> = s.object<AthenaPropertiesPatch>(
  {
    workgroupName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
