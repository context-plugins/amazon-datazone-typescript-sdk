import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assetFilterConfigurationSchema,
  type AssetFilterConfiguration,
} from "./asset-filter-configuration.js";

export type V2DomainsAssetsFiltersIdentifierRequest = {
  /** The name of the asset filter. */
  name?: string;
  /** The description of the asset filter. */
  description?: string;
  /** Exactly one member is set. */
  configuration?: AssetFilterConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsAssetsFiltersIdentifierRequestSchema: Schema<V2DomainsAssetsFiltersIdentifierRequest> =
  s.object<V2DomainsAssetsFiltersIdentifierRequest>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      configuration: s.optional(s.lazy(() => assetFilterConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
