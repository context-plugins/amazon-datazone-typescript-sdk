import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { environmentParameterSchema, type EnvironmentParameter } from "./environment-parameter.js";

export type V2DomainsEnvironmentsRequestUpdateEnvironment = {
  /** The name to be updated as part of the UpdateEnvironment action. */
  name?: string;
  /** The description to be updated as part of the UpdateEnvironment action. */
  description?: string;
  /** The glossary terms to be updated as part of the UpdateEnvironment action. */
  glossaryTerms?: string[];
  /**
   * The blueprint version to which the environment should be updated. You can only specify the
   * following string for this parameter: latest.
   */
  blueprintVersion?: string;
  /** The user parameters of the environment. */
  userParameters?: EnvironmentParameter[];
  /** The configuration name of the environment. */
  environmentConfigurationName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsEnvironmentsRequestUpdateEnvironmentSchema: Schema<V2DomainsEnvironmentsRequestUpdateEnvironment> =
  s.object<V2DomainsEnvironmentsRequestUpdateEnvironment>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      glossaryTerms: s.optional(s.array(s.string())),
      blueprintVersion: s.optional(s.string()),
      userParameters: s.optional(s.array(s.lazy(() => environmentParameterSchema))),
      environmentConfigurationName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
