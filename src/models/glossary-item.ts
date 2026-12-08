import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  glossaryItemAdditionalAttributesSchema,
  type GlossaryItemAdditionalAttributes,
} from "./glossary-item-additional-attributes.js";
import { statusGlossaryItemSchema, type StatusGlossaryItem } from "./status-glossary-item.js";
import { usageRestrictionSchema, type UsageRestriction } from "./usage-restriction.js";

export type GlossaryItem = {
  /** The identifier of the Amazon DataZone domain in which the business glossary exists. */
  domainId: string;
  /** The identifier of the glossary. */
  id: string;
  /** The name of the glossary. */
  name: string;
  /** The identifier of the project that owns the business glosary. */
  owningProjectId: string;
  /** The business glossary description. */
  description?: string;
  /** The business glossary status. */
  status: StatusGlossaryItem;
  /** The usage restrictions associated with a goverened glossary term. */
  usageRestrictions?: UsageRestriction[];
  /** The timestamp of when the glossary was created. */
  createdAt?: Date;
  /** The Amazon DataZone user who created the glossary. */
  createdBy?: string;
  /** The timestamp of when the business glossary was updated. */
  updatedAt?: Date;
  /** The Amazon DataZone user who updated the business glossary. */
  updatedBy?: string;
  additionalAttributes?: GlossaryItemAdditionalAttributes;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const glossaryItemSchema: Schema<GlossaryItem> = s.object<GlossaryItem>(
  {
    domainId: s.string(),
    id: s.string(),
    name: s.string(),
    owningProjectId: s.string(),
    description: s.optional(s.string()),
    status: statusGlossaryItemSchema,
    usageRestrictions: s.optional(s.array(s.lazy(() => usageRestrictionSchema))),
    createdAt: s.optional(s.dateTime()),
    createdBy: s.optional(s.string()),
    updatedAt: s.optional(s.dateTime()),
    updatedBy: s.optional(s.string()),
    additionalAttributes: s.optional(s.lazy(() => glossaryItemAdditionalAttributesSchema)),
  },
  { additionalProperties: s.json() },
);
