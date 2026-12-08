import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeListNotebooks = {
  Data: "DATA",
  Sql: "SQL",
} as const;
export type TypeListNotebooks = (typeof TypeListNotebooks)[keyof typeof TypeListNotebooks] | (string & {});

export const typeListNotebooksSchema: EnumSchema<TypeListNotebooks> =
  s.enumOf<TypeListNotebooks>(TypeListNotebooks);
