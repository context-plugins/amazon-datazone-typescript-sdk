import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetTypeItemSchema, type AssetTypeItem } from "./asset-type-item.js";
import { formTypeDataSchema, type FormTypeData } from "./form-type-data.js";
import { lineageNodeTypeItemSchema, type LineageNodeTypeItem } from "./lineage-node-type-item.js";

/** Exactly one member is set. */
export type SearchTypesResultItem = {
  assetTypeItem?: AssetTypeItem;
  formTypeItem?: FormTypeData;
  lineageNodeTypeItem?: LineageNodeTypeItem;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchTypesResultItemSchema: Schema<SearchTypesResultItem> = s.object<SearchTypesResultItem>(
  {
    assetTypeItem: s.optional(s.lazy(() => assetTypeItemSchema)),
    formTypeItem: s.optional(s.lazy(() => formTypeDataSchema)),
    lineageNodeTypeItem: s.optional(s.lazy(() => lineageNodeTypeItemSchema)),
  },
  { additionalProperties: s.json() },
);
