import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gitMetadataSchema, type GitMetadata } from "./git-metadata.js";
import { sourceLocationSchema, type SourceLocation } from "./source-location.js";

export type V2DomainsNotebookSyncsRequest = {
  /** The identifier of the project that will own the synced notebook. */
  owningProjectIdentifier: string;
  /** Exactly one member is set. */
  sourceLocation: SourceLocation;
  gitMetadata?: GitMetadata;
  /**
   * The identifier of an existing notebook to sync. If not specified, a new notebook is created.
   */
  notebookId?: string;
  /** The name of the notebook. The name must be between 1 and 256 characters. */
  name?: string;
  /** The description of the notebook. */
  description?: string;
  /**
   * A unique, case-sensitive identifier to ensure idempotency of the request. This field is
   * automatically populated if not provided.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsNotebookSyncsRequestSchema: Schema<V2DomainsNotebookSyncsRequest> =
  s.object<V2DomainsNotebookSyncsRequest>(
    {
      owningProjectIdentifier: s.string(),
      sourceLocation: sourceLocationSchema,
      gitMetadata: s.optional(s.lazy(() => gitMetadataSchema)),
      notebookId: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
