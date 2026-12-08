import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HyperPodPropertiesInput = {
  /** The cluster name the hyper pod properties. */
  clusterName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hyperPodPropertiesInputSchema: Schema<HyperPodPropertiesInput> =
  s.object<HyperPodPropertiesInput>(
    {
      clusterName: s.string(),
    },
    { additionalProperties: s.json() },
  );
