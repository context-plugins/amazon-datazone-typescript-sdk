import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  authenticationConfigurationPatchSchema,
  type AuthenticationConfigurationPatch,
} from "./authentication-configuration-patch.js";

export type ConnectivityPropertiesPatch = {
  /** A description of the connectivity properties update. */
  description?: string;
  /** The connection properties to update. */
  connectionProperties?: Record<string, string>;
  authenticationConfiguration?: AuthenticationConfigurationPatch;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectivityPropertiesPatchSchema: Schema<ConnectivityPropertiesPatch> =
  s.object<ConnectivityPropertiesPatch>(
    {
      description: s.optional(s.string()),
      connectionProperties: s.optional(s.record(s.string(), s.string())),
      authenticationConfiguration: s.optional(s.lazy(() => authenticationConfigurationPatchSchema)),
    },
    { additionalProperties: s.json() },
  );
