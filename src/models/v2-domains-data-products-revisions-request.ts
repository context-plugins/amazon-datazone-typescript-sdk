import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataProductItemSchema, type DataProductItem } from "./data-product-item.js";
import { formInputSchema, type FormInput } from "./form-input.js";

export type V2DomainsDataProductsRevisionsRequest = {
  /** The name of the data product revision. */
  name: string;
  /** The description of the data product revision. */
  description?: string;
  /** The glossary terms of the data product revision. */
  glossaryTerms?: string[];
  /** The data assets of the data product revision. */
  items?: DataProductItem[];
  /** The metadata forms of the data product revision. */
  formsInput?: FormInput[];
  /**
   * A unique, case-sensitive identifier that is provided to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsDataProductsRevisionsRequestSchema: Schema<V2DomainsDataProductsRevisionsRequest> =
  s.object<V2DomainsDataProductsRevisionsRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      glossaryTerms: s.optional(s.array(s.string())),
      items: s.optional(s.array(s.lazy(() => dataProductItemSchema))),
      formsInput: s.optional(s.array(s.lazy(() => formInputSchema))),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
