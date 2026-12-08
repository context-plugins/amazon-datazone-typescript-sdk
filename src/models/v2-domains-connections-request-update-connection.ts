import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { awsLocationSchema, type AwsLocation } from "./aws-location.js";
import { configurationSchema, type Configuration } from "./configuration.js";
import {
  connectionPropertiesPatchSchema,
  type ConnectionPropertiesPatch,
} from "./connection-properties-patch.js";

export type V2DomainsConnectionsRequestUpdateConnection = {
  /** The configurations of the connection. */
  configurations?: Configuration[];
  /** The description of a connection. */
  description?: string;
  awsLocation?: AwsLocation;
  /** Exactly one member is set. */
  props?: ConnectionPropertiesPatch;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsConnectionsRequestUpdateConnectionSchema: Schema<V2DomainsConnectionsRequestUpdateConnection> =
  s.object<V2DomainsConnectionsRequestUpdateConnection>(
    {
      configurations: s.optional(s.array(s.lazy(() => configurationSchema))),
      description: s.optional(s.string()),
      awsLocation: s.optional(s.lazy(() => awsLocationSchema)),
      props: s.optional(s.lazy(() => connectionPropertiesPatchSchema)),
    },
    { additionalProperties: s.json() },
  );
