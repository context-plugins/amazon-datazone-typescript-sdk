import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status to be updated as part of the UpdateGlossaryTerm action. */
export const StatusVariantJnvlzk = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StatusVariantJnvlzk =
  | (typeof StatusVariantJnvlzk)[keyof typeof StatusVariantJnvlzk]
  | (string & {});

export const statusVariantJnvlzkSchema: EnumSchema<StatusVariantJnvlzk> =
  s.enumOf<StatusVariantJnvlzk>(StatusVariantJnvlzk);
