import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ownerPropertiesSchema, type OwnerProperties } from "./owner-properties.js";

export type V2DomainsEntitiesEntityIdentifierAddOwnerRequest = {
  /** Exactly one member is set. */
  owner: OwnerProperties;
  /**
   * A unique, case-sensitive identifier that is provided to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsEntitiesEntityIdentifierAddOwnerRequestSchema: Schema<V2DomainsEntitiesEntityIdentifierAddOwnerRequest> =
  s.object<V2DomainsEntitiesEntityIdentifierAddOwnerRequest>(
    {
      owner: ownerPropertiesSchema,
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
