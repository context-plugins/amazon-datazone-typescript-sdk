import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EncryptionConfiguration = {
  /**
   * The Amazon Resource Name (ARN) of the KMS key to use for encryption. This field is required
   * only when sseAlgorithm is set to aws:kms.
   */
  kmsKeyArn?: string;
  /**
   * The server-side encryption algorithm to use. Valid values are AES256 for S3-managed encryption
   * keys, or aws:kms for Amazon Web Services KMS-managed encryption keys. If you choose SSE-KMS
   * encryption you must grant the S3 Tables maintenance principal access to your KMS key. For more
   * information, see Permissions requirements for S3 Tables SSE-KMS encryption.
   */
  sseAlgorithm?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const encryptionConfigurationSchema: Schema<EncryptionConfiguration> =
  s.object<EncryptionConfiguration>(
    {
      kmsKeyArn: s.optional(s.string()),
      sseAlgorithm: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
