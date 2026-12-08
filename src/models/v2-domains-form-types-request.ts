import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modelSchema, type Model } from "./model.js";
import {
  statusV2DomainsFormTypesRequestSchema,
  type StatusV2DomainsFormTypesRequest,
} from "./status-v2-domains-form-types-request.js";

export type V2DomainsFormTypesRequest = {
  /** The name of this Amazon DataZone metadata form type. */
  name: string;
  /** Exactly one member is set. */
  model: Model;
  /** The ID of the Amazon DataZone project that owns this metadata form type. */
  owningProjectIdentifier: string;
  /** The status of this Amazon DataZone metadata form type. */
  status?: StatusV2DomainsFormTypesRequest;
  /** The description of this Amazon DataZone metadata form type. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsFormTypesRequestSchema: Schema<V2DomainsFormTypesRequest> =
  s.object<V2DomainsFormTypesRequest>(
    {
      name: s.string(),
      model: modelSchema,
      owningProjectIdentifier: s.string(),
      status: s.optional(s.lazy(() => statusV2DomainsFormTypesRequestSchema)),
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
