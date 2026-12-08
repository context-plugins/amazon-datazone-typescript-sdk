import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusVariantNvgvgbSchema, type StatusVariantNvgvgb } from "./status-variant-nvgvgb.js";
import { usageRestrictionSchema, type UsageRestriction } from "./usage-restriction.js";

export type UpdateGlossaryOutput = {
  /** The identifier of the Amazon DataZone domain in which a business glossary is to be updated. */
  domainId: string;
  /** The identifier of the business glossary that is to be updated. */
  id: string;
  /** The name to be updated as part of the UpdateGlossary action. */
  name: string;
  /** The identifier of the project in which to update a business glossary. */
  owningProjectId: string;
  /** The description to be updated as part of the UpdateGlossary action. */
  description?: string;
  /** The status to be updated as part of the UpdateGlossary action. */
  status?: StatusVariantNvgvgb;
  /** The usage restriction of the restricted glossary. */
  usageRestrictions?: UsageRestriction[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateGlossaryOutputSchema: Schema<UpdateGlossaryOutput> = s.object<UpdateGlossaryOutput>(
  {
    domainId: s.string(),
    id: s.string(),
    name: s.string(),
    owningProjectId: s.string(),
    description: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusVariantNvgvgbSchema)),
    usageRestrictions: s.optional(s.array(s.lazy(() => usageRestrictionSchema))),
  },
  { additionalProperties: s.json() },
);
