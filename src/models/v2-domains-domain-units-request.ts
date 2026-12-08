import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V2DomainsDomainUnitsRequest = {
  /** The name of the domain unit. */
  name: string;
  /** The ID of the parent domain unit. */
  parentDomainUnitIdentifier: string;
  /** The description of the domain unit. */
  description?: string;
  /**
   * A unique, case-sensitive identifier that is provided to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsDomainUnitsRequestSchema: Schema<V2DomainsDomainUnitsRequest> =
  s.object<V2DomainsDomainUnitsRequest>(
    {
      name: s.string(),
      parentDomainUnitIdentifier: s.string(),
      description: s.optional(s.string()),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
