import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configurationSchema, type Configuration } from "./configuration.js";
import {
  connectionPropertiesOutputSchema,
  type ConnectionPropertiesOutput,
} from "./connection-properties-output.js";
import { physicalEndpointSchema, type PhysicalEndpoint } from "./physical-endpoint.js";
import { scopeSchema, type Scope } from "./scope.js";
import { typeSchema, type Type } from "./type.js";

export type ConnectionSummary = {
  /** The configurations of a connection summary. */
  configurations?: Configuration[];
  /** The ID of a connection. */
  connectionId: string;
  /** The domain ID of a connection. */
  domainId: string;
  /** The domain unit ID of a connection. */
  domainUnitId: string;
  /** The environment ID of a connection. */
  environmentId?: string;
  /** The connection name. */
  name: string;
  /** The connection physical endpoints. */
  physicalEndpoints: PhysicalEndpoint[];
  /** The connection project ID. */
  projectId?: string;
  /** Exactly one member is set. */
  props?: ConnectionPropertiesOutput;
  /** The connection type. */
  type: Type;
  /** The scope of the connection. */
  scope?: Scope;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionSummarySchema: Schema<ConnectionSummary> = s.object<ConnectionSummary>(
  {
    configurations: s.optional(s.array(s.lazy(() => configurationSchema))),
    connectionId: s.string(),
    domainId: s.string(),
    domainUnitId: s.string(),
    environmentId: s.optional(s.string()),
    name: s.string(),
    physicalEndpoints: s.array(s.lazy(() => physicalEndpointSchema)),
    projectId: s.optional(s.string()),
    props: s.optional(s.lazy(() => connectionPropertiesOutputSchema)),
    type: typeSchema,
    scope: s.optional(s.lazy(() => scopeSchema)),
  },
  { additionalProperties: s.json() },
);
