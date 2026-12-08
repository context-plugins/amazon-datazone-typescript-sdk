import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GlossaryTermEnforcementDetail = {
  /** The ID of the required glossary term. */
  requiredGlossaryTermIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const glossaryTermEnforcementDetailSchema: Schema<GlossaryTermEnforcementDetail> =
  s.object<GlossaryTermEnforcementDetail>(
    {
      requiredGlossaryTermIds: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
