import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The business glossary status. */
export const StatusGlossaryItem = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type StatusGlossaryItem = (typeof StatusGlossaryItem)[keyof typeof StatusGlossaryItem] | (string & {});

export const statusGlossaryItemSchema: EnumSchema<StatusGlossaryItem> =
  s.enumOf<StatusGlossaryItem>(StatusGlossaryItem);
