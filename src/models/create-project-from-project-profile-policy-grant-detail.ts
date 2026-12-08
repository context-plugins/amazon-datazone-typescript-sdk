import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateProjectFromProjectProfilePolicyGrantDetail = {
  /**
   * Specifies whether to include child domain units when creating a project from project profile
   * policy grant details
   */
  includeChildDomainUnits?: boolean;
  /**
   * Specifies project profiles when creating a project from project profile policy grant details
   */
  projectProfiles?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createProjectFromProjectProfilePolicyGrantDetailSchema: Schema<CreateProjectFromProjectProfilePolicyGrantDetail> =
  s.object<CreateProjectFromProjectProfilePolicyGrantDetail>(
    {
      includeChildDomainUnits: s.optional(s.boolean()),
      projectProfiles: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
