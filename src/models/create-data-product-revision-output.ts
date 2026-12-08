import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataProductItemSchema, type DataProductItem } from "./data-product-item.js";
import { formOutputSchema, type FormOutput } from "./form-output.js";
import {
  statusAmazonDataZoneRevisionsApiSchema,
  type StatusAmazonDataZoneRevisionsApi,
} from "./status-amazon-data-zone-revisions-api.js";

export type CreateDataProductRevisionOutput = {
  /** The ID of the domain where data product revision is created. */
  domainId: string;
  /** The ID of the data product revision. */
  id: string;
  /** The revision of the data product revision. */
  revision: string;
  /** The ID of the owning project of the data product revision. */
  owningProjectId: string;
  /** The name of the data product revision. */
  name: string;
  /** The status of the data product revision. */
  status: StatusAmazonDataZoneRevisionsApi;
  /** The description of the data product revision. */
  description?: string;
  /** The glossary terms of the data product revision. */
  glossaryTerms?: string[];
  /** The data assets of the data product revision. */
  items?: DataProductItem[];
  /** The metadata forms of the data product revision. */
  formsOutput?: FormOutput[];
  /** The timestamp at which the data product revision is created. */
  createdAt?: Date;
  /** The user who created the data product revision. */
  createdBy?: string;
  /** The timestamp at which the first revision of the data product is created. */
  firstRevisionCreatedAt?: Date;
  /** The user who created the first revision of the data product. */
  firstRevisionCreatedBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDataProductRevisionOutputSchema: Schema<CreateDataProductRevisionOutput> =
  s.object<CreateDataProductRevisionOutput>(
    {
      domainId: s.string(),
      id: s.string(),
      revision: s.string(),
      owningProjectId: s.string(),
      name: s.string(),
      status: statusAmazonDataZoneRevisionsApiSchema,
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
