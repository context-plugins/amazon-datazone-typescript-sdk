import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  domainUnitOwnerPropertiesSchema,
  type DomainUnitOwnerProperties,
} from "./domain-unit-owner-properties.js";

export type UpdateDomainUnitOutput = {
  /** The ID of the domain unit that you want to update. */
  id: string;
  /** The ID of the domain where you want to update the domain unit. */
  domainId: string;
  /** The name of the domain unit that you want to update. */
  name: string;
  /** The owners of the domain unit that you want to update. */
  owners: DomainUnitOwnerProperties[];
  /** The description of the domain unit that you want to update. */
  description?: string;
  /** The ID of the parent domain unit. */
  parentDomainUnitId?: string;
  /** The time stamp at which the domain unit that you want to update was created. */
  createdAt?: Date;
  /** The timestamp at which the domain unit was last updated. */
  lastUpdatedAt?: Date;
  /** The user who created the domain unit that you want to update. */
  createdBy?: string;
  /** The user who last updated the domain unit. */
  lastUpdatedBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDomainUnitOutputSchema: Schema<UpdateDomainUnitOutput> = s.object<UpdateDomainUnitOutput>(
  {
    id: s.string(),
    domainId: s.string(),
    name: s.string(),
    owners: s.array(s.lazy(() => domainUnitOwnerPropertiesSchema)),
    description: s.optional(s.string()),
    parentDomainUnitId: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    lastUpdatedAt: s.optional(s.dateTime()),
    createdBy: s.optional(s.string()),
    lastUpdatedBy: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
