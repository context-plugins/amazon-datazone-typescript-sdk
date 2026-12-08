import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the business glossary. */
export const StatusGetGlossaryOutput = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type StatusGetGlossaryOutput =
  | (typeof StatusGetGlossaryOutput)[keyof typeof StatusGetGlossaryOutput]
  | (string & {});

export const statusGetGlossaryOutputSchema: EnumSchema<StatusGetGlossaryOutput> =
  s.enumOf<StatusGetGlossaryOutput>(StatusGetGlossaryOutput);
