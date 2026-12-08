import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { orchestratorSchema, type Orchestrator } from "./orchestrator.js";

export type HyperPodPropertiesOutput = {
  /** The cluster name the hyper pod properties. */
  clusterName: string;
  /** The cluster ARN of the hyper pod properties. */
  clusterArn?: string;
  /** The orchestrator of the hyper pod properties. */
  orchestrator?: Orchestrator;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hyperPodPropertiesOutputSchema: Schema<HyperPodPropertiesOutput> =
  s.object<HyperPodPropertiesOutput>(
    {
      clusterName: s.string(),
      clusterArn: s.optional(s.string()),
      orchestrator: s.optional(s.lazy(() => orchestratorSchema)),
    },
    { additionalProperties: s.json() },
  );
