import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { awsLocationSchema, type AwsLocation } from "./aws-location.js";
import { configurationSchema, type Configuration } from "./configuration.js";
import {
  connectionPropertiesInputSchema,
  type ConnectionPropertiesInput,
} from "./connection-properties-input.js";
import { scopeSchema, type Scope } from "./scope.js";

export type V2DomainsConnectionsRequest = {
  awsLocation?: AwsLocation;
  /**
   * A unique, case-sensitive identifier that is provided to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** The configurations of the connection. */
  configurations?: Configuration[];
  /** A connection description. */
  description?: string;
  /** The ID of the environment where the connection is created. */
  environmentIdentifier?: string;
  /** The connection name. */
  name: string;
  /** Exactly one member is set. */
  props?: ConnectionPropertiesInput;
  /** Specifies whether the trusted identity propagation is enabled. */
  enableTrustedIdentityPropagation?: boolean;
  /** The scope of the connection. */
  scope?: Scope;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsConnectionsRequestSchema: Schema<V2DomainsConnectionsRequest> =
  s.object<V2DomainsConnectionsRequest>(
    {
      awsLocation: s.optional(s.lazy(() => awsLocationSchema)),
      clientToken: s.optional(s.string()),
      configurations: s.optional(s.array(s.lazy(() => configurationSchema))),
      description: s.optional(s.string()),
      environmentIdentifier: s.optional(s.string()),
      name: s.string(),
      props: s.optional(s.lazy(() => connectionPropertiesInputSchema)),
      enableTrustedIdentityPropagation: s.optional(s.boolean()),
      scope: s.optional(s.lazy(() => scopeSchema)),
    },
    { additionalProperties: s.json() },
  );
