import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  metadataGenerationRunTargetSchema,
  type MetadataGenerationRunTarget,
} from "./metadata-generation-run-target.js";
import { typeVariantVipskwSchema, type TypeVariantVipskw } from "./type-variant-vipskw.js";
import { typeVariantXeozyeSchema, type TypeVariantXeozye } from "./type-variant-xeozye.js";

export type V2DomainsMetadataGenerationRunsRequest = {
  /** The type of the metadata generation run. */
  type?: TypeVariantXeozye;
  /** The types of the metadata generation run. */
  types?: TypeVariantVipskw[];
  target: MetadataGenerationRunTarget;
  /**
   * A unique, case-sensitive identifier to ensure idempotency of the request. This field is
   * automatically populated if not provided.
   */
  clientToken?: string;
  /**
   * The ID of the project that owns the asset for which you want to start a metadata generation
   * run.
   */
  owningProjectIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsMetadataGenerationRunsRequestSchema: Schema<V2DomainsMetadataGenerationRunsRequest> =
  s.object<V2DomainsMetadataGenerationRunsRequest>(
    {
      type: s.optional(s.lazy(() => typeVariantXeozyeSchema)),
      types: s.optional(s.array(s.lazy(() => typeVariantVipskwSchema))),
      target: metadataGenerationRunTargetSchema,
      clientToken: s.optional(s.string()),
      owningProjectIdentifier: s.string(),
    },
    { additionalProperties: s.json() },
  );
