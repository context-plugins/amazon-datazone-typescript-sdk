import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formInputSchema, type FormInput } from "./form-input.js";
import { predictionConfigurationSchema, type PredictionConfiguration } from "./prediction-configuration.js";

export type V2DomainsAssetsRequest = {
  /** Asset name. */
  name: string;
  /**
   * The external identifier of the asset. If the value for the externalIdentifier parameter is
   * specified, it must be a unique value.
   */
  externalIdentifier?: string;
  /** The unique identifier of this asset's type. */
  typeIdentifier: string;
  /** The revision of this asset's type. */
  typeRevision?: string;
  /** Asset description. */
  description?: string;
  /** Glossary terms attached to the asset. */
  glossaryTerms?: string[];
  /** Metadata forms attached to the asset. */
  formsInput?: FormInput[];
  /** The unique identifier of the project that owns this asset. */
  owningProjectIdentifier: string;
  predictionConfiguration?: PredictionConfiguration;
  /**
   * A unique, case-sensitive identifier that is provided to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsAssetsRequestSchema: Schema<V2DomainsAssetsRequest> = s.object<V2DomainsAssetsRequest>(
  {
    name: s.string(),
    externalIdentifier: s.optional(s.string()),
    typeIdentifier: s.string(),
    typeRevision: s.optional(s.string()),
    description: s.optional(s.string()),
    glossaryTerms: s.optional(s.array(s.string())),
    formsInput: s.optional(s.array(s.lazy(() => formInputSchema))),
    owningProjectIdentifier: s.string(),
    predictionConfiguration: s.optional(s.lazy(() => predictionConfigurationSchema)),
    clientToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
