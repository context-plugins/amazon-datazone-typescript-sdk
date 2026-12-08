import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { overallDeploymentStatusSchema, type OverallDeploymentStatus } from "./overall-deployment-status.js";

export type EnvironmentDeploymentDetails = {
  /** The overall deployment status of the environment. */
  overallDeploymentStatus?: OverallDeploymentStatus;
  /** Environment failure reasons. */
  environmentFailureReasons?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const environmentDeploymentDetailsSchema: Schema<EnvironmentDeploymentDetails> =
  s.object<EnvironmentDeploymentDetails>(
    {
      overallDeploymentStatus: s.optional(s.lazy(() => overallDeploymentStatusSchema)),
      environmentFailureReasons: s.optional(s.record(s.string(), s.unknown())),
    },
    { additionalProperties: s.json() },
  );
