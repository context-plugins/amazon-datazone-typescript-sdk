import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the business glossary term. */
export const StatusGlossaryTermItem = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StatusGlossaryTermItem =
  | (typeof StatusGlossaryTermItem)[keyof typeof StatusGlossaryTermItem]
  | (string & {});

export const statusGlossaryTermItemSchema: EnumSchema<StatusGlossaryTermItem> =
  s.enumOf<StatusGlossaryTermItem>(StatusGlossaryTermItem);
