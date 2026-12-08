import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V2DomainsRootDomainUnitOwnerRequest = {
  /** The current owner of the root domain unit. */
  currentOwner: string;
  /** The new owner of the root domain unit. */
  newOwner: string;
  /**
   * A unique, case-sensitive identifier to ensure idempotency of the request. This field is
   * automatically populated if not provided.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsRootDomainUnitOwnerRequestSchema: Schema<V2DomainsRootDomainUnitOwnerRequest> =
  s.object<V2DomainsRootDomainUnitOwnerRequest>(
    {
      currentOwner: s.string(),
      newOwner: s.string(),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
