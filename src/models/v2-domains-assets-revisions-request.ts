import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formInputSchema, type FormInput } from "./form-input.js";
import { predictionConfigurationSchema, type PredictionConfiguration } from "./prediction-configuration.js";

export type V2DomainsAssetsRevisionsRequest = {
  /** Te revised name of the asset. */
  name: string;
  /** The revision type of the asset. */
  typeRevision?: string;
  /** The revised description of the asset. */
  description?: string;
  /** The glossary terms to be attached to the asset as part of asset revision. */
  glossaryTerms?: string[];
  /** The metadata forms to be attached to the asset as part of asset revision. */
  formsInput?: FormInput[];
  predictionConfiguration?: PredictionConfiguration;
  /**
   * A unique, case-sensitive identifier that is provided to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsAssetsRevisionsRequestSchema: Schema<V2DomainsAssetsRevisionsRequest> =
  s.object<V2DomainsAssetsRevisionsRequest>(
    {
      name: s.string(),
      typeRevision: s.optional(s.string()),
      description: s.optional(s.string()),
      glossaryTerms: s.optional(s.array(s.string())),
      formsInput: s.optional(s.array(s.lazy(() => formInputSchema))),
      predictionConfiguration: s.optional(s.lazy(() => predictionConfigurationSchema)),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
