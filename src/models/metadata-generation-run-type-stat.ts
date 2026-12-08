import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusMetadataGenerationRunTypeStatSchema,
  type StatusMetadataGenerationRunTypeStat,
} from "./status-metadata-generation-run-type-stat.js";
import {
  typeMetadataGenerationRunTypeStatSchema,
  type TypeMetadataGenerationRunTypeStat,
} from "./type-metadata-generation-run-type-stat.js";

export type MetadataGenerationRunTypeStat = {
  /** The type of the metadata generation run type statistics. */
  type: TypeMetadataGenerationRunTypeStat;
  /** The status of the metadata generation run type statistics. */
  status: StatusMetadataGenerationRunTypeStat;
  /** The error message displayed if the action fails to run. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metadataGenerationRunTypeStatSchema: Schema<MetadataGenerationRunTypeStat> =
  s.object<MetadataGenerationRunTypeStat>(
    {
      type: typeMetadataGenerationRunTypeStatSchema,
      status: statusMetadataGenerationRunTypeStatSchema,
      errorMessage: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
