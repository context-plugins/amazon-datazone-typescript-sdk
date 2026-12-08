import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionParametersSchema, type ActionParameters } from "./action-parameters.js";

export type EnvironmentActionSummary = {
  /** The Amazon DataZone domain ID of the environment action. */
  domainId: string;
  /** The environment ID of the environment action. */
  environmentId: string;
  /** The ID of the environment action. */
  id: string;
  /** The name of the environment action. */
  name: string;
  /** Exactly one member is set. */
  parameters: ActionParameters;
  /** The environment action description. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const environmentActionSummarySchema: Schema<EnvironmentActionSummary> =
  s.object<EnvironmentActionSummary>(
    {
      domainId: s.string(),
      environmentId: s.string(),
      id: s.string(),
      name: s.string(),
      parameters: actionParametersSchema,
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
