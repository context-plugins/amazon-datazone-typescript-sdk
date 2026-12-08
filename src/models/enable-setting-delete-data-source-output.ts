import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The enable setting of the data source that specifies whether the data source is enabled or
 * disabled.
 */
export const EnableSettingDeleteDataSourceOutput = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type EnableSettingDeleteDataSourceOutput =
  | (typeof EnableSettingDeleteDataSourceOutput)[keyof typeof EnableSettingDeleteDataSourceOutput]
  | (string & {});

export const enableSettingDeleteDataSourceOutputSchema: EnumSchema<EnableSettingDeleteDataSourceOutput> =
  s.enumOf<EnableSettingDeleteDataSourceOutput>(EnableSettingDeleteDataSourceOutput);
