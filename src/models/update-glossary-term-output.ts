import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusVariantJnvlzkSchema, type StatusVariantJnvlzk } from "./status-variant-jnvlzk.js";
import { termRelationsSchema, type TermRelations } from "./term-relations.js";
import { usageRestrictionSchema, type UsageRestriction } from "./usage-restriction.js";

export type UpdateGlossaryTermOutput = {
  /** The identifier of the business glossary term that is to be updated. */
  id: string;
  /**
   * The identifier of the Amazon DataZone domain in which a business glossary term is to be
   * updated.
   */
  domainId: string;
  /** The identifier of the business glossary in which a term is to be updated. */
  glossaryId: string;
  /** The name to be updated as part of the UpdateGlossaryTerm action. */
  name: string;
  /** The status to be updated as part of the UpdateGlossaryTerm action. */
  status: StatusVariantJnvlzk;
  /** The short description to be updated as part of the UpdateGlossaryTerm action. */
  shortDescription?: string;
  /** The long description to be updated as part of the UpdateGlossaryTerm action. */
  longDescription?: string;
  termRelations?: TermRelations;
  /** The usage restriction of a term within a restricted glossary. */
  usageRestrictions?: UsageRestriction[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateGlossaryTermOutputSchema: Schema<UpdateGlossaryTermOutput> =
  s.object<UpdateGlossaryTermOutput>(
    {
      id: s.string(),
      domainId: s.string(),
      glossaryId: s.string(),
      name: s.string(),
      status: statusVariantJnvlzkSchema,
      shortDescription: s.optional(s.string()),
      longDescription: s.optional(s.string()),
      termRelations: s.optional(s.lazy(() => termRelationsSchema)),
      usageRestrictions: s.optional(s.array(s.lazy(() => usageRestrictionSchema))),
    },
    { additionalProperties: s.json() },
  );
