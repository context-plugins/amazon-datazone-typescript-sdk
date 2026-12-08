import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { environmentParameterSchema, type EnvironmentParameter } from "./environment-parameter.js";

export type V2DomainsEnvironmentsRequest = {
  /** The identifier of the Amazon DataZone project in which this environment is created. */
  projectIdentifier: string;
  /** The description of the Amazon DataZone environment. */
  description?: string;
  /** The name of the Amazon DataZone environment. */
  name: string;
  /**
   * The identifier of the environment profile that is used to create this Amazon DataZone
   * environment.
   */
  environmentProfileIdentifier?: string;
  /** The user parameters of this Amazon DataZone environment. */
  userParameters?: EnvironmentParameter[];
  /** The glossary terms that can be used in this Amazon DataZone environment. */
  glossaryTerms?: string[];
  /** The ID of the account in which the environment is being created. */
  environmentAccountIdentifier?: string;
  /** The region of the account in which the environment is being created. */
  environmentAccountRegion?: string;
  /**
   * The ID of the blueprint with which the environment is being created. This parameter is only
   * valid for V1 domains. If provided for a V2 domain, the service returns a ValidationException.
   */
  environmentBlueprintIdentifier?: string;
  /** The deployment order of the environment. */
  deploymentOrder?: number;
  /** The configuration ID of the environment. */
  environmentConfigurationId?: string;
  /** The configuration name of the environment. */
  environmentConfigurationName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsEnvironmentsRequestSchema: Schema<V2DomainsEnvironmentsRequest> =
  s.object<V2DomainsEnvironmentsRequest>(
    {
      projectIdentifier: s.string(),
      description: s.optional(s.string()),
      name: s.string(),
      environmentProfileIdentifier: s.optional(s.string()),
      userParameters: s.optional(s.array(s.lazy(() => environmentParameterSchema))),
      glossaryTerms: s.optional(s.array(s.string())),
      environmentAccountIdentifier: s.optional(s.string()),
      environmentAccountRegion: s.optional(s.string()),
      environmentBlueprintIdentifier: s.optional(s.string()),
      deploymentOrder: s.optional(s.int()),
      environmentConfigurationId: s.optional(s.string()),
      environmentConfigurationName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
