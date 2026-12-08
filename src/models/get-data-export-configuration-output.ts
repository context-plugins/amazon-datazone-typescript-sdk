import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionConfigurationSchema, type EncryptionConfiguration } from "./encryption-configuration.js";
import {
  statusAmazonDataZoneDataExportConfigurationApiSchema,
  type StatusAmazonDataZoneDataExportConfigurationApi,
} from "./status-amazon-data-zone-data-export-configuration-api.js";

export type GetDataExportConfigurationOutput = {
  /** Specifies whether the export is enabled. */
  isExportEnabled?: boolean;
  /** The status of the data export configuration. */
  status?: StatusAmazonDataZoneDataExportConfigurationApi;
  encryptionConfiguration?: EncryptionConfiguration;
  /** The Amazon S3 table bucket ARN as part of the data export configuration details. */
  s3TableBucketArn?: string;
  /** The timestamp at which the data export configuration report was created. */
  createdAt?: Date;
  /** The timestamp at which the data export configuration report was updated. */
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDataExportConfigurationOutputSchema: Schema<GetDataExportConfigurationOutput> =
  s.object<GetDataExportConfigurationOutput>(
    {
      isExportEnabled: s.optional(s.boolean()),
      status: s.optional(s.lazy(() => statusAmazonDataZoneDataExportConfigurationApiSchema)),
      encryptionConfiguration: s.optional(s.lazy(() => encryptionConfigurationSchema)),
      s3TableBucketArn: s.optional(s.string()),
      createdAt: s.optional(s.dateTime()),
      updatedAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
