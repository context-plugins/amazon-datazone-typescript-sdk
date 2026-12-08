import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  domainUnitOwnerPropertiesSchema,
  type DomainUnitOwnerProperties,
} from "./domain-unit-owner-properties.js";

export type CreateDomainUnitOutput = {
  /** The ID of the domain unit. */
  id: string;
  /** The ID of the domain where the domain unit was created. */
  domainId: string;
  /** The name of the domain unit. */
  name: string;
  /** The ID of the parent domain unit. */
  parentDomainUnitId?: string;
  /** The description of the domain unit. */
  description?: string;
  /** The owners of the domain unit. */
  owners: DomainUnitOwnerProperties[];
  /** The IDs of the ancestor domain units. */
  ancestorDomainUnitIds: string[];
  /** The timestamp at which the domain unit was created. */
  createdAt?: Date;
  /** The user who created the domain unit. */
  createdBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDomainUnitOutputSchema: Schema<CreateDomainUnitOutput> = s.object<CreateDomainUnitOutput>(
  {
    id: s.string(),
    domainId: s.string(),
    name: s.string(),
    parentDomainUnitId: s.optional(s.string()),
    description: s.optional(s.string()),
    owners: s.array(s.lazy(() => domainUnitOwnerPropertiesSchema)),
    ancestorDomainUnitIds: s.array(s.string()),
    createdAt: s.optional(s.dateTime()),
    createdBy: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
