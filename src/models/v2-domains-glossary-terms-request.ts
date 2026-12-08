import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonDataZoneGlossaryTermsApiSchema,
  type StatusAmazonDataZoneGlossaryTermsApi,
} from "./status-amazon-data-zone-glossary-terms-api.js";
import { termRelationsSchema, type TermRelations } from "./term-relations.js";

export type V2DomainsGlossaryTermsRequest = {
  /** The ID of the business glossary in which this term is created. */
  glossaryIdentifier: string;
  /** The name of this business glossary term. */
  name: string;
  /** The status of this business glossary term. */
  status?: StatusAmazonDataZoneGlossaryTermsApi;
  /** The short description of this business glossary term. */
  shortDescription?: string;
  /** The long description of this business glossary term. */
  longDescription?: string;
  termRelations?: TermRelations;
  /**
   * A unique, case-sensitive identifier that is provided to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsGlossaryTermsRequestSchema: Schema<V2DomainsGlossaryTermsRequest> =
  s.object<V2DomainsGlossaryTermsRequest>(
    {
      glossaryIdentifier: s.string(),
      name: s.string(),
      status: s.optional(s.lazy(() => statusAmazonDataZoneGlossaryTermsApiSchema)),
      shortDescription: s.optional(s.string()),
      longDescription: s.optional(s.string()),
      termRelations: s.optional(s.lazy(() => termRelationsSchema)),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
