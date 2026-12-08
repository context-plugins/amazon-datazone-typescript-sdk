import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the form type. */
export const StatusFormTypeData = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StatusFormTypeData = (typeof StatusFormTypeData)[keyof typeof StatusFormTypeData] | (string & {});

export const statusFormTypeDataSchema: EnumSchema<StatusFormTypeData> =
  s.enumOf<StatusFormTypeData>(StatusFormTypeData);
