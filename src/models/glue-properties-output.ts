import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

export type GluePropertiesOutput = {
  /** The status of a connection. */
  status?: Status;
  /** The error message generated if the action is not completed successfully. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gluePropertiesOutputSchema: Schema<GluePropertiesOutput> = s.object<GluePropertiesOutput>(
  {
    status: s.optional(s.lazy(() => statusSchema)),
    errorMessage: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
