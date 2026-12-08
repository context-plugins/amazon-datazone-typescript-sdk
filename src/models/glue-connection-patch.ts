import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  authenticationConfigurationPatchSchema,
  type AuthenticationConfigurationPatch,
} from "./authentication-configuration-patch.js";

export type GlueConnectionPatch = {
  /** The description of the Amazon Web Services Glue connection patch. */
  description?: string;
  /** The properties of the Amazon Web Services Glue connection patch. */
  connectionProperties?: Record<string, string>;
  authenticationConfiguration?: AuthenticationConfigurationPatch;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const glueConnectionPatchSchema: Schema<GlueConnectionPatch> = s.object<GlueConnectionPatch>(
  {
    description: s.optional(s.string()),
    connectionProperties: s.optional(s.record(s.string(), s.string())),
    authenticationConfiguration: s.optional(s.lazy(() => authenticationConfigurationPatchSchema)),
  },
  { additionalProperties: s.json() },
);
