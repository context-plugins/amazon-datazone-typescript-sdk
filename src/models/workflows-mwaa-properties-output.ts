import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WorkflowsMwaaPropertiesOutput = {
  /** The MWAA environment name. */
  mwaaEnvironmentName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workflowsMwaaPropertiesOutputSchema: Schema<WorkflowsMwaaPropertiesOutput> =
  s.object<WorkflowsMwaaPropertiesOutput>(
    {
      mwaaEnvironmentName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
