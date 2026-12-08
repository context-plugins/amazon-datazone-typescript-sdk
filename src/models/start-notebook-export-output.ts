import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fileFormatSchema, type FileFormat } from "./file-format.js";
import { statusInprogressSchema, type StatusInprogress } from "./status-inprogress.js";

export type StartNotebookExportOutput = {
  /** The identifier of the notebook export. */
  id: string;
  /** The identifier of the Amazon SageMaker Unified Studio domain. */
  domainId: string;
  /** The identifier of the project that owns the notebook. */
  owningProjectId: string;
  /** The identifier of the notebook. */
  notebookId: string;
  /** The file format of the notebook export. */
  fileFormat: FileFormat;
  /** The status of the notebook export. */
  status: StatusInprogress;
  /** The timestamp of when the notebook export was started. */
  createdAt?: Date;
  /** The identifier of the user who started the notebook export. */
  createdBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startNotebookExportOutputSchema: Schema<StartNotebookExportOutput> =
  s.object<StartNotebookExportOutput>(
    {
      id: s.string(),
      domainId: s.string(),
      owningProjectId: s.string(),
      notebookId: s.string(),
      fileFormat: fileFormatSchema,
      status: statusInprogressSchema,
      createdAt: s.optional(s.dateTime()),
      createdBy: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
