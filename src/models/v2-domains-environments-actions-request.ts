import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionParametersSchema, type ActionParameters } from "./action-parameters.js";

export type V2DomainsEnvironmentsActionsRequest = {
  /** The name of the environment action. */
  name: string;
  /** Exactly one member is set. */
  parameters: ActionParameters;
  /** The description of the environment action that is being created in the environment. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsEnvironmentsActionsRequestSchema: Schema<V2DomainsEnvironmentsActionsRequest> =
  s.object<V2DomainsEnvironmentsActionsRequest>(
    {
      name: s.string(),
      parameters: actionParametersSchema,
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
