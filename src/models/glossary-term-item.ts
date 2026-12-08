import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  glossaryTermItemAdditionalAttributesSchema,
  type GlossaryTermItemAdditionalAttributes,
} from "./glossary-term-item-additional-attributes.js";
import { statusGlossaryTermItemSchema, type StatusGlossaryTermItem } from "./status-glossary-term-item.js";
import { termRelationsSchema, type TermRelations } from "./term-relations.js";
import { usageRestrictionSchema, type UsageRestriction } from "./usage-restriction.js";

export type GlossaryTermItem = {
  /** The identifier of the Amazon DataZone domain in which the business glossary exists. */
  domainId: string;
  /** The identifier of the business glossary to which the term belongs. */
  glossaryId: string;
  /** The identifier of the business glossary term. */
  id: string;
  /** The name of the business glossary term. */
  name: string;
  /** The short description of the business glossary term. */
  shortDescription?: string;
  /** The usage restrictions associated with a goverened glossary term. */
  usageRestrictions?: UsageRestriction[];
  /** The long description of the business glossary term. */
  longDescription?: string;
  termRelations?: TermRelations;
  /** The status of the business glossary term. */
  status: StatusGlossaryTermItem;
  /** The timestamp of when a business glossary term was created. */
  createdAt?: Date;
  /** The Amazon DataZone user who created the business glossary. */
  createdBy?: string;
  /** The timestamp of when a business glossary term was updated. */
  updatedAt?: Date;
  /** The Amazon DataZone user who updated the business glossary term. */
  updatedBy?: string;
  additionalAttributes?: GlossaryTermItemAdditionalAttributes;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const glossaryTermItemSchema: Schema<GlossaryTermItem> = s.object<GlossaryTermItem>(
  {
    domainId: s.string(),
    glossaryId: s.string(),
    id: s.string(),
    name: s.string(),
    shortDescription: s.optional(s.string()),
    usageRestrictions: s.optional(s.array(s.lazy(() => usageRestrictionSchema))),
    longDescription: s.optional(s.string()),
    termRelations: s.optional(s.lazy(() => termRelationsSchema)),
    status: statusGlossaryTermItemSchema,
    createdAt: s.optional(s.dateTime()),
    createdBy: s.optional(s.string()),
    updatedAt: s.optional(s.dateTime()),
    updatedBy: s.optional(s.string()),
    additionalAttributes: s.optional(s.lazy(() => glossaryTermItemAdditionalAttributesSchema)),
  },
  { additionalProperties: s.json() },
);
