import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusVariantJnvlzkSchema, type StatusVariantJnvlzk } from "./status-variant-jnvlzk.js";
import { termRelationsSchema, type TermRelations } from "./term-relations.js";

export type V2DomainsGlossaryTermsRequestUpdateGlossaryTerm = {
  /** The identifier of the business glossary in which a term is to be updated. */
  glossaryIdentifier?: string;
  /** The name to be updated as part of the UpdateGlossaryTerm action. */
  name?: string;
  /** The short description to be updated as part of the UpdateGlossaryTerm action. */
  shortDescription?: string;
  /** The long description to be updated as part of the UpdateGlossaryTerm action. */
  longDescription?: string;
  termRelations?: TermRelations;
  /** The status to be updated as part of the UpdateGlossaryTerm action. */
  status?: StatusVariantJnvlzk;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsGlossaryTermsRequestUpdateGlossaryTermSchema: Schema<V2DomainsGlossaryTermsRequestUpdateGlossaryTerm> =
  s.object<V2DomainsGlossaryTermsRequestUpdateGlossaryTerm>(
    {
      glossaryIdentifier: s.optional(s.string()),
      name: s.optional(s.string()),
      shortDescription: s.optional(s.string()),
      longDescription: s.optional(s.string()),
      termRelations: s.optional(s.lazy(() => termRelationsSchema)),
      status: s.optional(s.lazy(() => statusVariantJnvlzkSchema)),
    },
    { additionalProperties: s.json() },
  );
