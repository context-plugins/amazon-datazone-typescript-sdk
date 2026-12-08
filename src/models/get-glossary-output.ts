import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusGetGlossaryOutputSchema, type StatusGetGlossaryOutput } from "./status-get-glossary-output.js";
import { usageRestrictionSchema, type UsageRestriction } from "./usage-restriction.js";

export type GetGlossaryOutput = {
  /** The ID of the Amazon DataZone domain in which this business glossary exists. */
  domainId: string;
  /** The ID of the business glossary. */
  id: string;
  /** The ID of the project that owns this business glossary. */
  owningProjectId: string;
  /** The name of the business glossary. */
  name: string;
  /** The description of the business glossary. */
  description?: string;
  /** The status of the business glossary. */
  status: StatusGetGlossaryOutput;
  /** The timestamp of when this business glossary was created. */
  createdAt?: Date;
  /** The Amazon DataZone user who created this business glossary. */
  createdBy?: string;
  /** The timestamp of when the business glossary was updated. */
  updatedAt?: Date;
  /** The Amazon DataZone user who updated the business glossary. */
  updatedBy?: string;
  /** The usage restriction of the restricted glossary. */
  usageRestrictions?: UsageRestriction[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getGlossaryOutputSchema: Schema<GetGlossaryOutput> = s.object<GetGlossaryOutput>(
  {
    domainId: s.string(),
    id: s.string(),
    owningProjectId: s.string(),
    name: s.string(),
    description: s.optional(s.string()),
    status: statusGetGlossaryOutputSchema,
    createdAt: s.optional(s.dateTime()),
    createdBy: s.optional(s.string()),
    updatedAt: s.optional(s.dateTime()),
    updatedBy: s.optional(s.string()),
    usageRestrictions: s.optional(s.array(s.lazy(() => usageRestrictionSchema))),
  },
  { additionalProperties: s.json() },
);
