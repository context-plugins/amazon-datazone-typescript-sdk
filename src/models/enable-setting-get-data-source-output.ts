import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether this data source is enabled or not. */
export const EnableSettingGetDataSourceOutput = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type EnableSettingGetDataSourceOutput =
  | (typeof EnableSettingGetDataSourceOutput)[keyof typeof EnableSettingGetDataSourceOutput]
  | (string & {});

export const enableSettingGetDataSourceOutputSchema: EnumSchema<EnableSettingGetDataSourceOutput> =
  s.enumOf<EnableSettingGetDataSourceOutput>(EnableSettingGetDataSourceOutput);
