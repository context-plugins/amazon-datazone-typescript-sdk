import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SparkEmrPropertiesPatch = {
  /** The compute ARN in the Spark EMR properties patch. */
  computeArn?: string;
  /** The instance profile ARN in the Spark EMR properties patch. */
  instanceProfileArn?: string;
  /** The Java virtual evn in the Spark EMR properties patch. */
  javaVirtualEnv?: string;
  /** The log URI in the Spark EMR properties patch. */
  logUri?: string;
  /** The Python virtual env in the Spark EMR properties patch. */
  pythonVirtualEnv?: string;
  /** The runtime role in the Spark EMR properties patch. */
  runtimeRole?: string;
  /** The trusted certificates S3 URI in the Spark EMR properties patch. */
  trustedCertificatesS3Uri?: string;
  /** The managed endpoint ARN of the EMR on EKS cluster. */
  managedEndpointArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sparkEmrPropertiesPatchSchema: Schema<SparkEmrPropertiesPatch> =
  s.object<SparkEmrPropertiesPatch>(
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
