import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assetFilterConfigurationSchema,
  type AssetFilterConfiguration,
} from "./asset-filter-configuration.js";

export type V2DomainsAssetsFiltersRequest = {
  /** The name of the asset filter. */
  name: string;
  /** The description of the asset filter. */
  description?: string;
  /** Exactly one member is set. */
  configuration: AssetFilterConfiguration;
  /**
   * A unique, case-sensitive identifier that is provided to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsAssetsFiltersRequestSchema: Schema<V2DomainsAssetsFiltersRequest> =
  s.object<V2DomainsAssetsFiltersRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      configuration: assetFilterConfigurationSchema,
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
