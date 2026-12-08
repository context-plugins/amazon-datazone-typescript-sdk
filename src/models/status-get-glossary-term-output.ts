import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the business glossary term. */
export const StatusGetGlossaryTermOutput = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StatusGetGlossaryTermOutput =
  | (typeof StatusGetGlossaryTermOutput)[keyof typeof StatusGetGlossaryTermOutput]
  | (string & {});

export const statusGetGlossaryTermOutputSchema: EnumSchema<StatusGetGlossaryTermOutput> =
  s.enumOf<StatusGetGlossaryTermOutput>(StatusGetGlossaryTermOutput);
