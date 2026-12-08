import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetItemSchema, type AssetItem } from "./asset-item.js";
import { dataProductResultItemSchema, type DataProductResultItem } from "./data-product-result-item.js";
import { glossaryItemSchema, type GlossaryItem } from "./glossary-item.js";
import { glossaryTermItemSchema, type GlossaryTermItem } from "./glossary-term-item.js";

/** Exactly one member is set. */
export type SearchInventoryResultItem = {
  glossaryItem?: GlossaryItem;
  glossaryTermItem?: GlossaryTermItem;
  assetItem?: AssetItem;
  dataProductItem?: DataProductResultItem;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchInventoryResultItemSchema: Schema<SearchInventoryResultItem> =
  s.object<SearchInventoryResultItem>(
    {
      glossaryItem: s.optional(s.lazy(() => glossaryItemSchema)),
      glossaryTermItem: s.optional(s.lazy(() => glossaryTermItemSchema)),
      assetItem: s.optional(s.lazy(() => assetItemSchema)),
      dataProductItem: s.optional(s.lazy(() => dataProductResultItemSchema)),
    },
    { additionalProperties: s.json() },
  );
