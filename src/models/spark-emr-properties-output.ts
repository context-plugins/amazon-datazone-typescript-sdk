import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { governanceTypeSchema, type GovernanceType } from "./governance-type.js";
import {
  managedEndpointCredentialsSchema,
  type ManagedEndpointCredentials,
} from "./managed-endpoint-credentials.js";
import { usernamePasswordSchema, type UsernamePassword } from "./username-password.js";

export type SparkEmrPropertiesOutput = {
  /** The compute ARN of the Spark EMR. */
  computeArn?: string;
  credentials?: UsernamePassword;
  /** The credential expiration of the Spark EMR. */
  credentialsExpiration?: string;
  /** The governance type of the Spark EMR. */
  governanceType?: GovernanceType;
  /** The instance profile ARN of the Spark EMR. */
  instanceProfileArn?: string;
  /** The Java virtual env of the Spark EMR. */
  javaVirtualEnv?: string;
  /** The livy endpoint of the Spark EMR. */
  livyEndpoint?: string;
  /** The log URI of the Spark EMR. */
  logUri?: string;
  /** The Python virtual env of the Spark EMR. */
  pythonVirtualEnv?: string;
  /** The runtime role of the Spark EMR. */
  runtimeRole?: string;
  /** The trusted certificate S3 URL of the Spark EMR. */
  trustedCertificatesS3Uri?: string;
  /** The certificate data of the EMR on EKS cluster. */
  certificateData?: string;
  /** The managed endpoint ARN of the EMR on EKS cluster. */
  managedEndpointArn?: string;
  managedEndpointCredentials?: ManagedEndpointCredentials;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sparkEmrPropertiesOutputSchema: Schema<SparkEmrPropertiesOutput> =
  s.object<SparkEmrPropertiesOutput>(
    {
      computeArn: s.optional(s.string()),
      credentials: s.optional(s.lazy(() => usernamePasswordSchema)),
      credentialsExpiration: s.optional(s.string()),
      governanceType: s.optional(s.lazy(() => governanceTypeSchema)),
      instanceProfileArn: s.optional(s.string()),
      javaVirtualEnv: s.optional(s.string()),
      livyEndpoint: s.optional(s.string()),
      logUri: s.optional(s.string()),
      pythonVirtualEnv: s.optional(s.string()),
      runtimeRole: s.optional(s.string()),
      trustedCertificatesS3Uri: s.optional(s.string()),
      certificateData: s.optional(s.string()),
      managedEndpointArn: s.optional(s.string()),
      managedEndpointCredentials: s.optional(s.lazy(() => managedEndpointCredentialsSchema)),
    },
    { additionalProperties: s.json() },
  );
