import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataProductItemAdditionalAttributesSchema,
  type DataProductItemAdditionalAttributes,
} from "./data-product-item-additional-attributes.js";

export type DataProductResultItem = {
  /** The ID of the domain where the data product lives. */
  domainId: string;
  /** The ID of the data product. */
  id: string;
  /** The name of the data product. */
  name: string;
  /** The ID of the owning project of the data product. */
  owningProjectId: string;
  /** The description of the data product. */
  description?: string;
  /** The glossary terms of the data product. */
  glossaryTerms?: string[];
  /** The timestamp at which the data product was created. */
  createdAt?: Date;
  /** The user who created the data product. */
  createdBy?: string;
  /** The timestamp at which first revision of the data product was created. */
  firstRevisionCreatedAt?: Date;
  /** The user who created the first revision of the data product. */
  firstRevisionCreatedBy?: string;
  additionalAttributes?: DataProductItemAdditionalAttributes;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataProductResultItemSchema: Schema<DataProductResultItem> = s.object<DataProductResultItem>(
  {
    domainId: s.string(),
    id: s.string(),
    name: s.string(),
    owningProjectId: s.string(),
    description: s.optional(s.string()),
    glossaryTerms: s.optional(s.array(s.string())),
    createdAt: s.optional(s.dateTime()),
    createdBy: s.optional(s.string()),
    firstRevisionCreatedAt: s.optional(s.dateTime()),
    firstRevisionCreatedBy: s.optional(s.string()),
    additionalAttributes: s.optional(s.lazy(() => dataProductItemAdditionalAttributesSchema)),
  },
  { additionalProperties: s.json() },
);
