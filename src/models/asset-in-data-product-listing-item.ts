import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssetInDataProductListingItem = {
  /** The entity ID of the listing of the asset in a data product. */
  entityId?: string;
  /** The entity revision of the listing of the asset in a data product. */
  entityRevision?: string;
  /** The entity type of the listing of the asset in a data product. */
  entityType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetInDataProductListingItemSchema: Schema<AssetInDataProductListingItem> =
  s.object<AssetInDataProductListingItem>(
    {
      entityId: s.optional(s.string()),
      entityRevision: s.optional(s.string()),
      entityType: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
