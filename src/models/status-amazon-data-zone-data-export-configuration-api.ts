import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the data export configuration. */
export const StatusAmazonDataZoneDataExportConfigurationApi = {
  Completed: "COMPLETED",
  Failed: "FAILED",
} as const;
export type StatusAmazonDataZoneDataExportConfigurationApi =
  | (typeof StatusAmazonDataZoneDataExportConfigurationApi)[keyof typeof StatusAmazonDataZoneDataExportConfigurationApi]
  | (string & {});

export const statusAmazonDataZoneDataExportConfigurationApiSchema: EnumSchema<StatusAmazonDataZoneDataExportConfigurationApi> =
  s.enumOf<StatusAmazonDataZoneDataExportConfigurationApi>(StatusAmazonDataZoneDataExportConfigurationApi);
