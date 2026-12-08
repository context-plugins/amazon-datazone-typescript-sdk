import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonDataZoneGlossaryTermsApiSchema,
  type StatusAmazonDataZoneGlossaryTermsApi,
} from "./status-amazon-data-zone-glossary-terms-api.js";
import { termRelationsSchema, type TermRelations } from "./term-relations.js";
import { usageRestrictionSchema, type UsageRestriction } from "./usage-restriction.js";

export type CreateGlossaryTermOutput = {
  /** The ID of this business glossary term. */
  id: string;
  /** The ID of the Amazon DataZone domain in which this business glossary term is created. */
  domainId: string;
  /** The ID of the business glossary in which this term is created. */
  glossaryId: string;
  /** The name of this business glossary term. */
  name: string;
  /** The status of this business glossary term. */
  status: StatusAmazonDataZoneGlossaryTermsApi;
  /** The short description of this business glossary term. */
  shortDescription?: string;
  /** The long description of this business glossary term. */
  longDescription?: string;
  termRelations?: TermRelations;
  /** The usage restriction of the restricted glossary. */
  usageRestrictions?: UsageRestriction[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createGlossaryTermOutputSchema: Schema<CreateGlossaryTermOutput> =
  s.object<CreateGlossaryTermOutput>(
    {
      id: s.string(),
      domainId: s.string(),
      glossaryId: s.string(),
      name: s.string(),
      status: statusAmazonDataZoneGlossaryTermsApiSchema,
      shortDescription: s.optional(s.string()),
      longDescription: s.optional(s.string()),
      termRelations: s.optional(s.lazy(() => termRelationsSchema)),
      usageRestrictions: s.optional(s.array(s.lazy(() => usageRestrictionSchema))),
    },
    { additionalProperties: s.json() },
  );
