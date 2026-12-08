import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAmazonDataZoneNotebooksApiSchema,
  type TypeAmazonDataZoneNotebooksApi,
} from "./type-amazon-data-zone-notebooks-api.js";

export type V2DomainsNotebooksRequest = {
  /** The identifier of the project that owns the notebook. */
  owningProjectIdentifier: string;
  /** The name of the notebook. The name must be between 1 and 256 characters. */
  name: string;
  /** The description of the notebook. */
  description?: string;
  /** The type of the notebook. */
  type?: TypeAmazonDataZoneNotebooksApi;
  /**
   * The metadata for the notebook, specified as key-value pairs. You can specify up to 50 entries,
   * with keys up to 128 characters and values up to 1024 characters.
   */
  metadata?: Record<string, string>;
  /**
   * The sensitive parameters for the notebook, specified as key-value pairs. You can specify up to
   * 50 entries, with keys up to 128 characters and values up to 1024 characters.
   */
  parameters?: Record<string, string>;
  /**
   * A unique, case-sensitive identifier to ensure idempotency of the request. This field is
   * automatically populated if not provided.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsNotebooksRequestSchema: Schema<V2DomainsNotebooksRequest> =
  s.object<V2DomainsNotebooksRequest>(
    {
      owningProjectIdentifier: s.string(),
      name: s.string(),
      description: s.optional(s.string()),
      type: s.optional(s.lazy(() => typeAmazonDataZoneNotebooksApiSchema)),
      metadata: s.optional(s.record(s.string(), s.string())),
      parameters: s.optional(s.record(s.string(), s.string())),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
