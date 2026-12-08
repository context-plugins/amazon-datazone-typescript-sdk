import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  domainUnitOwnerPropertiesSchema,
  type DomainUnitOwnerProperties,
} from "./domain-unit-owner-properties.js";

export type GetDomainUnitOutput = {
  /** The ID of the domain unit. */
  id: string;
  /** The ID of the domain in which the domain unit lives. */
  domainId: string;
  /** The name of the domain unit. */
  name: string;
  /** The ID of the parent domain unit. */
  parentDomainUnitId?: string;
  /** The description of the domain unit. */
  description?: string;
  /** The owners of the domain unit. */
  owners: DomainUnitOwnerProperties[];
  /** The time stamp at which the domain unit was created. */
  createdAt?: Date;
  /** The timestamp at which the domain unit was last updated. */
  lastUpdatedAt?: Date;
  /** The user who created the domain unit. */
  createdBy?: string;
  /** The user who last updated the domain unit. */
  lastUpdatedBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDomainUnitOutputSchema: Schema<GetDomainUnitOutput> = s.object<GetDomainUnitOutput>(
  {
    id: s.string(),
    domainId: s.string(),
    name: s.string(),
    parentDomainUnitId: s.optional(s.string()),
    description: s.optional(s.string()),
    owners: s.array(s.lazy(() => domainUnitOwnerPropertiesSchema)),
    createdAt: s.optional(s.dateTime()),
    lastUpdatedAt: s.optional(s.dateTime()),
    createdBy: s.optional(s.string()),
    lastUpdatedBy: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
