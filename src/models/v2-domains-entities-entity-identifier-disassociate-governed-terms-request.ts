import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V2DomainsEntitiesEntityIdentifierDisassociateGovernedTermsRequest = {
  /** The restricted glossary terms that you want to disassociate from an asset. */
  governedGlossaryTerms: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsEntitiesEntityIdentifierDisassociateGovernedTermsRequestSchema: Schema<V2DomainsEntitiesEntityIdentifierDisassociateGovernedTermsRequest> =
  s.object<V2DomainsEntitiesEntityIdentifierDisassociateGovernedTermsRequest>(
    {
      governedGlossaryTerms: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
