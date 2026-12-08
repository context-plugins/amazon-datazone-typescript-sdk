import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Import = {
  /** The name of the import. */
  name: string;
  /** The revision of the import. */
  revision: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importSchema: Schema<Import> = s.object<Import>(
  {
    name: s.string(),
    revision: s.string(),
  },
  { additionalProperties: s.json() },
);
