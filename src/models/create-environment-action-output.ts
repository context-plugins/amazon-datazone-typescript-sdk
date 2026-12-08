import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionParametersSchema, type ActionParameters } from "./action-parameters.js";

export type CreateEnvironmentActionOutput = {
  /** The ID of the domain in which the environment action is created. */
  domainId: string;
  /** The ID of the environment in which the environment is created. */
  environmentId: string;
  /** The ID of the environment action. */
  id: string;
  /** The name of the environment action. */
  name: string;
  /** Exactly one member is set. */
  parameters: ActionParameters;
  /** The description of the environment action. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createEnvironmentActionOutputSchema: Schema<CreateEnvironmentActionOutput> =
  s.object<CreateEnvironmentActionOutput>(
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
