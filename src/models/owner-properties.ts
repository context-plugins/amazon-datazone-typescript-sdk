import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ownerGroupPropertiesSchema, type OwnerGroupProperties } from "./owner-group-properties.js";
import { ownerUserPropertiesSchema, type OwnerUserProperties } from "./owner-user-properties.js";

/** Exactly one member is set. */
export type OwnerProperties = {
  user?: OwnerUserProperties;
  group?: OwnerGroupProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ownerPropertiesSchema: Schema<OwnerProperties> = s.object<OwnerProperties>(
  {
    user: s.optional(s.lazy(() => ownerUserPropertiesSchema)),
    group: s.optional(s.lazy(() => ownerGroupPropertiesSchema)),
  },
  { additionalProperties: s.json() },
);
