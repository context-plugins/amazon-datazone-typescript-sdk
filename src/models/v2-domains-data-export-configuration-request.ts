import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionConfigurationSchema, type EncryptionConfiguration } from "./encryption-configuration.js";

export type V2DomainsDataExportConfigurationRequest = {
  /**
   * Specifies that the export is to be enabled as part of creating data export configuration
   * details.
   */
  enableExport: boolean;
  encryptionConfiguration?: EncryptionConfiguration;
  /**
   * A unique, case-sensitive identifier to ensure idempotency of the request. This field is
   * automatically populated if not provided.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsDataExportConfigurationRequestSchema: Schema<V2DomainsDataExportConfigurationRequest> =
  s.object<V2DomainsDataExportConfigurationRequest>(
    {
      enableExport: s.boolean(),
      encryptionConfiguration: s.optional(s.lazy(() => encryptionConfigurationSchema)),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
