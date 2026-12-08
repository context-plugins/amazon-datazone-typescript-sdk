import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V2DomainsEntitiesEntityIdentifierAssociateGovernedTermsRequest = {
  /** The glossary terms in a restricted glossary. */
  governedGlossaryTerms: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsEntitiesEntityIdentifierAssociateGovernedTermsRequestSchema: Schema<V2DomainsEntitiesEntityIdentifierAssociateGovernedTermsRequest> =
  s.object<V2DomainsEntitiesEntityIdentifierAssociateGovernedTermsRequest>(
    {
      governedGlossaryTerms: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
