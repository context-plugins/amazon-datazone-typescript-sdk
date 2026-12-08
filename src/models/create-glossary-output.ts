import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonDataZoneGlossariesApiSchema,
  type StatusAmazonDataZoneGlossariesApi,
} from "./status-amazon-data-zone-glossaries-api.js";
import { usageRestrictionSchema, type UsageRestriction } from "./usage-restriction.js";

export type CreateGlossaryOutput = {
  /** The ID of the Amazon DataZone domain in which this business glossary is created. */
  domainId: string;
  /** The ID of this business glossary. */
  id: string;
  /** The name of this business glossary. */
  name: string;
  /** The ID of the project that currently owns this business glossary. */
  owningProjectId: string;
  /** The description of this business glossary. */
  description?: string;
  /** The status of this business glossary. */
  status?: StatusAmazonDataZoneGlossariesApi;
  /** The usage restriction of the restricted glossary. */
  usageRestrictions?: UsageRestriction[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createGlossaryOutputSchema: Schema<CreateGlossaryOutput> = s.object<CreateGlossaryOutput>(
  {
    domainId: s.string(),
    id: s.string(),
    name: s.string(),
    owningProjectId: s.string(),
    description: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAmazonDataZoneGlossariesApiSchema)),
    usageRestrictions: s.optional(s.array(s.lazy(() => usageRestrictionSchema))),
  },
  { additionalProperties: s.json() },
);
