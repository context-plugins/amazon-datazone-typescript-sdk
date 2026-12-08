import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetScopeSchema, type AssetScope } from "./asset-scope.js";
import { detailedGlossaryTermSchema, type DetailedGlossaryTerm } from "./detailed-glossary-term.js";
import { permissionsSchema, type Permissions } from "./permissions.js";

export type SubscribedAssetListing = {
  /** The identifier of the published asset for which the subscription grant is created. */
  entityId?: string;
  /** The revision of the published asset for which the subscription grant is created. */
  entityRevision?: string;
  /** The type of the published asset for which the subscription grant is created. */
  entityType?: string;
  /** The forms attached to the published asset for which the subscription grant is created. */
  forms?: string;
  /**
   * The glossary terms attached to the published asset for which the subscription grant is created.
   */
  glossaryTerms?: DetailedGlossaryTerm[];
  assetScope?: AssetScope;
  /** Exactly one member is set. */
  permissions?: Permissions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subscribedAssetListingSchema: Schema<SubscribedAssetListing> = s.object<SubscribedAssetListing>(
  {
    entityId: s.optional(s.string()),
    entityRevision: s.optional(s.string()),
    entityType: s.optional(s.string()),
    forms: s.optional(s.string()),
    glossaryTerms: s.optional(s.array(s.lazy(() => detailedGlossaryTermSchema))),
    assetScope: s.optional(s.lazy(() => assetScopeSchema)),
    permissions: s.optional(s.lazy(() => permissionsSchema)),
  },
  { additionalProperties: s.json() },
);
