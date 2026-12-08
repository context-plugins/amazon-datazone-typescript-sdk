import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MetadataFormSummary = {
  /** The form name of the metadata form. */
  formName?: string;
  /** The type name of the metadata form. */
  typeName: string;
  /** The type revision of the metadata form. */
  typeRevision: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metadataFormSummarySchema: Schema<MetadataFormSummary> = s.object<MetadataFormSummary>(
  {
    formName: s.optional(s.string()),
    typeName: s.string(),
    typeRevision: s.string(),
  },
  { additionalProperties: s.json() },
);
