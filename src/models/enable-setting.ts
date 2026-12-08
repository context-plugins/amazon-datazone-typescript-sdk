import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether the data source is enabled. */
export const EnableSetting = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type EnableSetting = (typeof EnableSetting)[keyof typeof EnableSetting] | (string & {});

export const enableSettingSchema: EnumSchema<EnableSetting> = s.enumOf<EnableSetting>(EnableSetting);
