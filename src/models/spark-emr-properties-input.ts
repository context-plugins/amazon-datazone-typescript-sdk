import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SparkEmrPropertiesInput = {
  /** The compute ARN of Spark EMR. */
  computeArn?: string;
  /** The instance profile ARN of Spark EMR. */
  instanceProfileArn?: string;
  /** The java virtual env of the Spark EMR. */
  javaVirtualEnv?: string;
  /** The log URI of the Spark EMR. */
  logUri?: string;
  /** The Python virtual env of the Spark EMR. */
  pythonVirtualEnv?: string;
  /** The runtime role of the Spark EMR. */
  runtimeRole?: string;
  /** The certificates S3 URI of the Spark EMR. */
  trustedCertificatesS3Uri?: string;
  /** The managed endpoint ARN of the EMR on EKS cluster. */
  managedEndpointArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sparkEmrPropertiesInputSchema: Schema<SparkEmrPropertiesInput> =
  s.object<SparkEmrPropertiesInput>(
    {
      computeArn: s.optional(s.string()),
      instanceProfileArn: s.optional(s.string()),
      javaVirtualEnv: s.optional(s.string()),
      logUri: s.optional(s.string()),
      pythonVirtualEnv: s.optional(s.string()),
      runtimeRole: s.optional(s.string()),
      trustedCertificatesS3Uri: s.optional(s.string()),
      managedEndpointArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
