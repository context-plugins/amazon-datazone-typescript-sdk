import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceLocationSchema, type SourceLocation } from "./source-location.js";
import {
  statusStartNotebookImportOutputSchema,
  type StatusStartNotebookImportOutput,
} from "./status-start-notebook-import-output.js";
import {
  typeStartNotebookImportOutputSchema,
  type TypeStartNotebookImportOutput,
} from "./type-start-notebook-import-output.js";

export type StartNotebookImportOutput = {
  /** The identifier of the imported notebook. */
  notebookId?: string;
  /** The status of the notebook import. */
  status?: StatusStartNotebookImportOutput;
  /** The identifier of the Amazon SageMaker Unified Studio domain. */
  domainId?: string;
  /** The identifier of the project that owns the imported notebook. */
  owningProjectId?: string;
  /** The name of the imported notebook. */
  name?: string;
  /** The description of the imported notebook. */
  description?: string;
  /** The type of the imported notebook. */
  type?: TypeStartNotebookImportOutput;
  /** Exactly one member is set. */
  sourceLocation?: SourceLocation;
  /** The timestamp of when the notebook import was started. */
  createdAt?: Date;
  /** The identifier of the user who started the notebook import. */
  createdBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startNotebookImportOutputSchema: Schema<StartNotebookImportOutput> =
  s.object<StartNotebookImportOutput>(
    {
      notebookId: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusStartNotebookImportOutputSchema)),
      domainId: s.optional(s.string()),
      owningProjectId: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      type: s.optional(s.lazy(() => typeStartNotebookImportOutputSchema)),
      sourceLocation: s.optional(s.lazy(() => sourceLocationSchema)),
      createdAt: s.optional(s.dateTime()),
      createdBy: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
