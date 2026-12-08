import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  metadataGenerationRunTargetSchema,
  type MetadataGenerationRunTarget,
} from "./metadata-generation-run-target.js";
import {
  statusAmazonDataZoneMetadataGenerationRunsApiSchema,
  type StatusAmazonDataZoneMetadataGenerationRunsApi,
} from "./status-amazon-data-zone-metadata-generation-runs-api.js";
import { typeVariantVipskwSchema, type TypeVariantVipskw } from "./type-variant-vipskw.js";
import { typeVariantXeozyeSchema, type TypeVariantXeozye } from "./type-variant-xeozye.js";

export type MetadataGenerationRunItem = {
  /** The ID of the Amazon DataZone domain in which the metadata generation run was created. */
  domainId: string;
  /** The ID of the metadata generation run. */
  id: string;
  target?: MetadataGenerationRunTarget;
  /** The status of the metadata generation run. */
  status?: StatusAmazonDataZoneMetadataGenerationRunsApi;
  /** The type of the metadata generation run. */
  type?: TypeVariantXeozye;
  /** The types of the metadata generation run. */
  types?: TypeVariantVipskw[];
  /** The timestamp at which the metadata generation run was created. */
  createdAt?: Date;
  /** The user who created the metadata generation run. */
  createdBy?: string;
  /** The ID of the project that owns the asset for which the metadata generation was ran. */
  owningProjectId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metadataGenerationRunItemSchema: Schema<MetadataGenerationRunItem> =
  s.object<MetadataGenerationRunItem>(
    {
      domainId: s.string(),
      id: s.string(),
      target: s.optional(s.lazy(() => metadataGenerationRunTargetSchema)),
      status: s.optional(s.lazy(() => statusAmazonDataZoneMetadataGenerationRunsApiSchema)),
      type: s.optional(s.lazy(() => typeVariantXeozyeSchema)),
      types: s.optional(s.array(s.lazy(() => typeVariantVipskwSchema))),
      createdAt: s.optional(s.dateTime()),
      createdBy: s.optional(s.string()),
      owningProjectId: s.string(),
    },
    { additionalProperties: s.json() },
  );
