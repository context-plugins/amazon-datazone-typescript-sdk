import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WorkflowsMwaaPropertiesInput = {
  /** The MWAA environment name. */
  mwaaEnvironmentName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workflowsMwaaPropertiesInputSchema: Schema<WorkflowsMwaaPropertiesInput> =
  s.object<WorkflowsMwaaPropertiesInput>(
    {
      mwaaEnvironmentName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
