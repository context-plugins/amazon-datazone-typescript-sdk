import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assetItemAdditionalAttributesSchema,
  type AssetItemAdditionalAttributes,
} from "./asset-item-additional-attributes.js";

export type AssetItem = {
  /** The identifier of the Amazon DataZone domain in which the inventory asset exists. */
  domainId: string;
  /** the identifier of the Amazon DataZone inventory asset. */
  identifier: string;
  /** The name of the Amazon DataZone inventory asset. */
  name: string;
  /** The identifier of the asset type of the specified Amazon DataZone inventory asset. */
  typeIdentifier: string;
  /** The revision of the inventory asset type. */
  typeRevision: string;
  /** The external identifier of the Amazon DataZone inventory asset. */
  externalIdentifier?: string;
  /** The description of an Amazon DataZone inventory asset. */
  description?: string;
  /** The timestamp of when the Amazon DataZone inventory asset was created. */
  createdAt?: Date;
  /** The Amazon DataZone user who created the inventory asset. */
  createdBy?: string;
  /** The timestamp of when the first revision of the inventory asset was created. */
  firstRevisionCreatedAt?: Date;
  /** The Amazon DataZone user who created the first revision of the inventory asset. */
  firstRevisionCreatedBy?: string;
  /** The glossary terms attached to the Amazon DataZone inventory asset. */
  glossaryTerms?: string[];
  /** The identifier of the Amazon DataZone project that owns the inventory asset. */
  owningProjectId: string;
  additionalAttributes?: AssetItemAdditionalAttributes;
  /** The restricted glossary terms accociated with an asset. */
  governedGlossaryTerms?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetItemSchema: Schema<AssetItem> = s.object<AssetItem>(
  {
    domainId: s.string(),
    identifier: s.string(),
    name: s.string(),
    typeIdentifier: s.string(),
    typeRevision: s.string(),
    externalIdentifier: s.optional(s.string()),
    description: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    createdBy: s.optional(s.string()),
    firstRevisionCreatedAt: s.optional(s.dateTime()),
    firstRevisionCreatedBy: s.optional(s.string()),
    glossaryTerms: s.optional(s.array(s.string())),
    owningProjectId: s.string(),
    additionalAttributes: s.optional(s.lazy(() => assetItemAdditionalAttributesSchema)),
    governedGlossaryTerms: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
