import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AthenaPropertiesOutput = {
  /** The Amazon Athena workgroup name of a connection. */
  workgroupName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const athenaPropertiesOutputSchema: Schema<AthenaPropertiesOutput> = s.object<AthenaPropertiesOutput>(
  {
    workgroupName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
