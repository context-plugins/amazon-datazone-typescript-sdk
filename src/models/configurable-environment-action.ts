import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authSchema, type Auth } from "./auth.js";
import {
  configurableActionParameterSchema,
  type ConfigurableActionParameter,
} from "./configurable-action-parameter.js";

export type ConfigurableEnvironmentAction = {
  /** The type of a configurable action in a Amazon DataZone environment. */
  type: string;
  /** The authentication type of a configurable action of a Amazon DataZone environment. */
  auth?: Auth;
  /** The parameters of a configurable action in a Amazon DataZone environment. */
  parameters: ConfigurableActionParameter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configurableEnvironmentActionSchema: Schema<ConfigurableEnvironmentAction> =
  s.object<ConfigurableEnvironmentAction>(
    {
      type: s.string(),
      auth: s.optional(s.lazy(() => authSchema)),
      parameters: s.array(s.lazy(() => configurableActionParameterSchema)),
    },
    { additionalProperties: s.json() },
  );
