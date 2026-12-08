import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StorageConfig = {
  /** The Amazon Simple Storage Service path for the project storage. */
  projectS3Path?: string;
  /** The ARN of the KMS key used for encryption. */
  kmsKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const storageConfigSchema: Schema<StorageConfig> = s.object<StorageConfig>(
  {
    projectS3Path: s.optional(s.string()),
    kmsKeyArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
