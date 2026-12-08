import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonDataZoneGlossariesApiSchema,
  type StatusAmazonDataZoneGlossariesApi,
} from "./status-amazon-data-zone-glossaries-api.js";
import { usageRestrictionSchema, type UsageRestriction } from "./usage-restriction.js";

export type V2DomainsGlossariesRequest = {
  /** The name of this business glossary. */
  name: string;
  /** The ID of the project that currently owns business glossary. */
  owningProjectIdentifier: string;
  /** The description of this business glossary. */
  description?: string;
  /** The status of this business glossary. */
  status?: StatusAmazonDataZoneGlossariesApi;
  /** The usage restriction of the restricted glossary. */
  usageRestrictions?: UsageRestriction[];
  /**
   * A unique, case-sensitive identifier that is provided to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsGlossariesRequestSchema: Schema<V2DomainsGlossariesRequest> =
  s.object<V2DomainsGlossariesRequest>(
    {
      name: s.string(),
      owningProjectIdentifier: s.string(),
      description: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAmazonDataZoneGlossariesApiSchema)),
      usageRestrictions: s.optional(s.array(s.lazy(() => usageRestrictionSchema))),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
