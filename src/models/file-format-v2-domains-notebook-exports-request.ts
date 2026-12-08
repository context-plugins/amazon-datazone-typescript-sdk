import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The file format for the notebook export. Valid values are PDF and IPYNB. */
export const FileFormatV2DomainsNotebookExportsRequest = {
  Pdf: "PDF",
  Ipynb: "IPYNB",
} as const;
export type FileFormatV2DomainsNotebookExportsRequest =
  | (typeof FileFormatV2DomainsNotebookExportsRequest)[keyof typeof FileFormatV2DomainsNotebookExportsRequest]
  | (string & {});

export const fileFormatV2DomainsNotebookExportsRequestSchema: EnumSchema<FileFormatV2DomainsNotebookExportsRequest> =
  s.enumOf<FileFormatV2DomainsNotebookExportsRequest>(FileFormatV2DomainsNotebookExportsRequest);
