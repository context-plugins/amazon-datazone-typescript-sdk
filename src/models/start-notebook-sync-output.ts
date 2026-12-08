import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gitMetadataSchema, type GitMetadata } from "./git-metadata.js";
import { sourceLocationSchema, type SourceLocation } from "./source-location.js";
import {
  statusStartNotebookSyncOutputSchema,
  type StatusStartNotebookSyncOutput,
} from "./status-start-notebook-sync-output.js";

export type StartNotebookSyncOutput = {
  /** The identifier of the synced notebook. */
  notebookId?: string;
  /** The status of the notebook sync. */
  status?: StatusStartNotebookSyncOutput;
  /** The identifier of the Amazon SageMaker Unified Studio domain. */
  domainId?: string;
  /** The identifier of the project that owns the synced notebook. */
  owningProjectId?: string;
  /** Exactly one member is set. */
  sourceLocation?: SourceLocation;
  gitMetadata?: GitMetadata;
  /** The name of the synced notebook. */
  name?: string;
  /** The description of the synced notebook. */
  description?: string;
  /** The timestamp of when the notebook sync was started. */
  createdAt?: Date;
  /** The identifier of the user who started the notebook sync. */
  createdBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startNotebookSyncOutputSchema: Schema<StartNotebookSyncOutput> =
  s.object<StartNotebookSyncOutput>(
    {
      notebookId: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusStartNotebookSyncOutputSchema)),
      domainId: s.optional(s.string()),
      owningProjectId: s.optional(s.string()),
      sourceLocation: s.optional(s.lazy(() => sourceLocationSchema)),
      gitMetadata: s.optional(s.lazy(() => gitMetadataSchema)),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      createdAt: s.optional(s.dateTime()),
      createdBy: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
