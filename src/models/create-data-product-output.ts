import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataProductItemSchema, type DataProductItem } from "./data-product-item.js";
import { formOutputSchema, type FormOutput } from "./form-output.js";
import {
  statusAmazonDataZoneDataProductsApiSchema,
  type StatusAmazonDataZoneDataProductsApi,
} from "./status-amazon-data-zone-data-products-api.js";

export type CreateDataProductOutput = {
  /** The ID of the domain where the data product lives. */
  domainId: string;
  /** The ID of the data product. */
  id: string;
  /** The revision of the data product. */
  revision: string;
  /** The ID of the owning project of the data product. */
  owningProjectId: string;
  /** The name of the data product. */
  name: string;
  /** The status of the data product. */
  status: StatusAmazonDataZoneDataProductsApi;
  /** The description of the data product. */
  description?: string;
  /** The glossary terms of the data product. */
  glossaryTerms?: string[];
  /** The data assets of the data product. */
  items?: DataProductItem[];
  /** The metadata forms of the data product. */
  formsOutput?: FormOutput[];
  /** The timestamp at which the data product was created. */
  createdAt?: Date;
  /** The user who created the data product. */
  createdBy?: string;
  /** The timestamp at which the first revision of the data product was created. */
  firstRevisionCreatedAt?: Date;
  /** The user who created the first revision of the data product. */
  firstRevisionCreatedBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDataProductOutputSchema: Schema<CreateDataProductOutput> =
  s.object<CreateDataProductOutput>(
    {
      domainId: s.string(),
      id: s.string(),
      revision: s.string(),
      owningProjectId: s.string(),
      name: s.string(),
      status: statusAmazonDataZoneDataProductsApiSchema,
      description: s.optional(s.string()),
      glossaryTerms: s.optional(s.array(s.string())),
      items: s.optional(s.array(s.lazy(() => dataProductItemSchema))),
      formsOutput: s.optional(s.array(s.lazy(() => formOutputSchema))),
      createdAt: s.optional(s.dateTime()),
      createdBy: s.optional(s.string()),
      firstRevisionCreatedAt: s.optional(s.dateTime()),
      firstRevisionCreatedBy: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
