import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusGetGlossaryTermOutputSchema,
  type StatusGetGlossaryTermOutput,
} from "./status-get-glossary-term-output.js";
import { termRelationsSchema, type TermRelations } from "./term-relations.js";
import { usageRestrictionSchema, type UsageRestriction } from "./usage-restriction.js";

export type GetGlossaryTermOutput = {
  /** The ID of the Amazon DataZone domain in which this business glossary term exists. */
  domainId: string;
  /** The ID of the business glossary to which this term belongs. */
  glossaryId: string;
  /** The ID of the business glossary term. */
  id: string;
  /** The name of the business glossary term. */
  name: string;
  /** The short decription of the business glossary term. */
  shortDescription?: string;
  /** The long description of the business glossary term. */
  longDescription?: string;
  termRelations?: TermRelations;
  /** The status of the business glossary term. */
  status: StatusGetGlossaryTermOutput;
  /** The timestamp of when the business glossary term was created. */
  createdAt?: Date;
  /** The Amazon DataZone user who created the business glossary. */
  createdBy?: string;
  /** The timestamp of when the business glossary term was updated. */
  updatedAt?: Date;
  /** The Amazon DataZone user who updated the business glossary term. */
  updatedBy?: string;
  /** The usage restriction of a term within a restricted glossary. */
  usageRestrictions?: UsageRestriction[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getGlossaryTermOutputSchema: Schema<GetGlossaryTermOutput> = s.object<GetGlossaryTermOutput>(
  {
    domainId: s.string(),
    glossaryId: s.string(),
    id: s.string(),
    name: s.string(),
    shortDescription: s.optional(s.string()),
    longDescription: s.optional(s.string()),
    termRelations: s.optional(s.lazy(() => termRelationsSchema)),
    status: statusGetGlossaryTermOutputSchema,
    createdAt: s.optional(s.dateTime()),
    createdBy: s.optional(s.string()),
    updatedAt: s.optional(s.dateTime()),
    updatedBy: s.optional(s.string()),
    usageRestrictions: s.optional(s.array(s.lazy(() => usageRestrictionSchema))),
  },
  { additionalProperties: s.json() },
);
