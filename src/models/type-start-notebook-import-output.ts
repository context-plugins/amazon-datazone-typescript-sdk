import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the imported notebook. */
export const TypeStartNotebookImportOutput = {
  Data: "DATA",
  Sql: "SQL",
} as const;
export type TypeStartNotebookImportOutput =
  | (typeof TypeStartNotebookImportOutput)[keyof typeof TypeStartNotebookImportOutput]
  | (string & {});

export const typeStartNotebookImportOutputSchema: EnumSchema<TypeStartNotebookImportOutput> =
  s.enumOf<TypeStartNotebookImportOutput>(TypeStartNotebookImportOutput);
