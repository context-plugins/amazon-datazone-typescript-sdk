import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metadataFormReferenceSchema, type MetadataFormReference } from "./metadata-form-reference.js";

export type MetadataFormEnforcementDetail = {
  /** The required metadata forms. */
  requiredMetadataForms?: MetadataFormReference[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metadataFormEnforcementDetailSchema: Schema<MetadataFormEnforcementDetail> =
  s.object<MetadataFormEnforcementDetail>(
    {
      requiredMetadataForms: s.optional(s.array(s.lazy(() => metadataFormReferenceSchema))),
    },
    { additionalProperties: s.json() },
  );
