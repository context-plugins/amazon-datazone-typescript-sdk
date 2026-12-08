import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataProductItem = {
  /** The type of the data product. @default "ASSET" */
  itemType?: "ASSET";
  /** The ID of the data product. */
  identifier: string;
  /** The revision of the data product. */
  revision?: string;
  /** The glossary terms of the data product. */
  glossaryTerms?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataProductItemSchema: Schema<DataProductItem> = s.object<DataProductItem>(
  {
    itemType: s.defaulted(s.literal("ASSET"), "ASSET"),
    identifier: s.string(),
    revision: s.optional(s.string()),
    glossaryTerms: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
