import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MetadataFormReference = {
  /** The type ID of the metadata form reference. */
  typeIdentifier: string;
  /** The type revision of the metadata form reference. */
  typeRevision: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metadataFormReferenceSchema: Schema<MetadataFormReference> = s.object<MetadataFormReference>(
  {
    typeIdentifier: s.string(),
    typeRevision: s.string(),
  },
  { additionalProperties: s.json() },
);
