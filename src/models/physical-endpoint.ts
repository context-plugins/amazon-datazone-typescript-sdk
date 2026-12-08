import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { awsLocationSchema, type AwsLocation } from "./aws-location.js";
import { glueConnectionSchema, type GlueConnection } from "./glue-connection.js";
import { protocolSchema, type Protocol } from "./protocol.js";

export type PhysicalEndpoint = {
  awsLocation?: AwsLocation;
  /** The Amazon Web Services Glue connection name. */
  glueConnectionName?: string;
  /** The Amazon Web Services Glue connection names in the physical endpoint. */
  glueConnectionNames?: string[];
  glueConnection?: GlueConnection;
  /** Specified whether trusted identity propagation for the connection is enabled. */
  enableTrustedIdentityPropagation?: boolean;
  /** The host in the physical endpoints of a connection. */
  host?: string;
  /** The port in the physical endpoints of a connection. */
  port?: number;
  /** The protocol in the physical endpoints of a connection. */
  protocol?: Protocol;
  /** The stage in the physical endpoints of a connection. */
  stage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const physicalEndpointSchema: Schema<PhysicalEndpoint> = s.object<PhysicalEndpoint>(
  {
    awsLocation: s.optional(s.lazy(() => awsLocationSchema)),
    glueConnectionName: s.optional(s.string()),
    glueConnectionNames: s.optional(s.array(s.string())),
    glueConnection: s.optional(s.lazy(() => glueConnectionSchema)),
    enableTrustedIdentityPropagation: s.optional(s.boolean()),
    host: s.optional(s.string()),
    port: s.optional(s.int()),
    protocol: s.optional(s.lazy(() => protocolSchema)),
    stage: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
