import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deploymentStatusSchema, type DeploymentStatus } from "./deployment-status.js";
import { deploymentTypeSchema, type DeploymentType } from "./deployment-type.js";
import { environmentErrorSchema, type EnvironmentError } from "./environment-error.js";

export type Deployment = {
  /** The identifier of the last deployment of the environment. */
  deploymentId?: string;
  /** The type of the last deployment of the environment. */
  deploymentType?: DeploymentType;
  /** The status of the last deployment of the environment. */
  deploymentStatus?: DeploymentStatus;
  failureReason?: EnvironmentError;
  /** The messages of the last deployment of the environment. */
  messages?: string[];
  /** Specifies whether the last deployment of the environment is complete. */
  isDeploymentComplete?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deploymentSchema: Schema<Deployment> = s.object<Deployment>(
  {
    deploymentId: s.optional(s.string()),
    deploymentType: s.optional(s.lazy(() => deploymentTypeSchema)),
    deploymentStatus: s.optional(s.lazy(() => deploymentStatusSchema)),
    failureReason: s.optional(s.lazy(() => environmentErrorSchema)),
    messages: s.optional(s.array(s.string())),
    isDeploymentComplete: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
