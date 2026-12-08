import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataProductItemSchema, type DataProductItem } from "./data-product-item.js";
import { formInputSchema, type FormInput } from "./form-input.js";

export type V2DomainsDataProductsRequest = {
  /** The name of the data product. */
  name: string;
  /** The ID of the owning project of the data product. */
  owningProjectIdentifier: string;
  /** The description of the data product. */
  description?: string;
  /** The glossary terms of the data product. */
  glossaryTerms?: string[];
  /** The metadata forms of the data product. */
  formsInput?: FormInput[];
  /** The data assets of the data product. */
  items?: DataProductItem[];
  /**
   * A unique, case-sensitive identifier that is provided to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsDataProductsRequestSchema: Schema<V2DomainsDataProductsRequest> =
  s.object<V2DomainsDataProductsRequest>(
    {
      name: s.string(),
      owningProjectIdentifier: s.string(),
      description: s.optional(s.string()),
      glossaryTerms: s.optional(s.array(s.string())),
      formsInput: s.optional(s.array(s.lazy(() => formInputSchema))),
      items: s.optional(s.array(s.lazy(() => dataProductItemSchema))),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
