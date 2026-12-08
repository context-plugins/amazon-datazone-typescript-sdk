import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MetadataGenerationRunTarget = {
  /** The type of the asset for which metadata was generated. @default "ASSET" */
  type?: "ASSET";
  /** The ID of the metadata generation run's target. */
  identifier: string;
  /** The revision of the asset for which metadata was generated. */
  revision?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metadataGenerationRunTargetSchema: Schema<MetadataGenerationRunTarget> =
  s.object<MetadataGenerationRunTarget>(
    {
      type: s.defaulted(s.literal("ASSET"), "ASSET"),
      identifier: s.string(),
      revision: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
