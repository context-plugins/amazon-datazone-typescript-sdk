import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeploymentProperties = {
  /** The start timeout of the environment blueprint deployment. */
  startTimeoutMinutes?: number;
  /** The end timeout of the environment blueprint deployment. */
  endTimeoutMinutes?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deploymentPropertiesSchema: Schema<DeploymentProperties> = s.object<DeploymentProperties>(
  {
    startTimeoutMinutes: s.optional(s.int()),
    endTimeoutMinutes: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
