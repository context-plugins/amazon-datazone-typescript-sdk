import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SparkGlueArgs = {
  /** The connection in the Spark Amazon Web Services Glue args. */
  connection?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sparkGlueArgsSchema: Schema<SparkGlueArgs> = s.object<SparkGlueArgs>(
  {
    connection: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
