import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeInputSchema, type AttributeInput } from "./attribute-input.js";

export type V2DomainsEntitiesEntityIdentifierAttributesMetadataRequest = {
  /**
   * A unique, case-sensitive identifier to ensure idempotency of the request. This field is
   * automatically populated if not provided.
   */
  clientToken?: string;
  /** The attributes of the metadata. */
  attributes: AttributeInput[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsEntitiesEntityIdentifierAttributesMetadataRequestSchema: Schema<V2DomainsEntitiesEntityIdentifierAttributesMetadataRequest> =
  s.object<V2DomainsEntitiesEntityIdentifierAttributesMetadataRequest>(
    {
      clientToken: s.optional(s.string()),
      attributes: s.array(s.lazy(() => attributeInputSchema)),
    },
    { additionalProperties: s.json() },
  );
