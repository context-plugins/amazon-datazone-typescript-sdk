import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  domainUnitGroupPropertiesSchema,
  type DomainUnitGroupProperties,
} from "./domain-unit-group-properties.js";
import {
  domainUnitUserPropertiesSchema,
  type DomainUnitUserProperties,
} from "./domain-unit-user-properties.js";

/** Exactly one member is set. */
export type DomainUnitOwnerProperties = {
  user?: DomainUnitUserProperties;
  group?: DomainUnitGroupProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainUnitOwnerPropertiesSchema: Schema<DomainUnitOwnerProperties> =
  s.object<DomainUnitOwnerProperties>(
    {
      user: s.optional(s.lazy(() => domainUnitUserPropertiesSchema)),
      group: s.optional(s.lazy(() => domainUnitGroupPropertiesSchema)),
    },
    { additionalProperties: s.json() },
  );
