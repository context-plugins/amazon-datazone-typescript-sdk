import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionParametersSchema, type ActionParameters } from "./action-parameters.js";

export type V2DomainsEnvironmentsActionsIdentifierRequest = {
  /** Exactly one member is set. */
  parameters?: ActionParameters;
  /** The name of the environment action. */
  name?: string;
  /** The description of the environment action. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsEnvironmentsActionsIdentifierRequestSchema: Schema<V2DomainsEnvironmentsActionsIdentifierRequest> =
  s.object<V2DomainsEnvironmentsActionsIdentifierRequest>(
    {
      parameters: s.optional(s.lazy(() => actionParametersSchema)),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
