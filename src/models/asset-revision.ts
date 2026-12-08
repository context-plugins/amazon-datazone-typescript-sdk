import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssetRevision = {
  /** The Amazon DataZone user who created the inventory asset. */
  domainId?: string;
  /** The identifier of the inventory asset revision. */
  id?: string;
  /** The revision details of the inventory asset. */
  revision?: string;
  /** The Amazon DataZone user who created the asset revision. */
  createdBy?: string;
  /** The timestamp of when an inventory asset revison was created. */
  createdAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetRevisionSchema: Schema<AssetRevision> = s.object<AssetRevision>(
  {
    domainId: s.optional(s.string()),
    id: s.optional(s.string()),
    revision: s.optional(s.string()),
    createdBy: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
