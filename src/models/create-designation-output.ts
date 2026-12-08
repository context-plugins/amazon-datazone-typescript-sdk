import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { designationTypeSchema, type DesignationType } from "./designation-type.js";

export type CreateDesignationOutput = {
  /** The identifier of the Amazon DataZone domain in which the designation was created. */
  domainId: string;
  /** The unique ID of the designation. */
  id: string;
  /** The name of the designation. The name is unique within the domain. */
  name: string;
  /** A human-readable description of the designation and its intended use. */
  description?: string;
  /**
   * The classification of this designation. Valid values: MANAGED — System-defined designations
   * that cannot be modified or deleted. USER_CREATED — Designations created through
   * CreateDesignation.
   */
  designationType: DesignationType;
  /**
   * The Cedar permit policy that governs the actions holders of this designation are allowed to
   * perform.
   */
  policy: string;
  /**
   * Specifies whether deletion protection is enabled for this designation. When true,
   * DeleteDesignation is rejected until protection is disabled through UpdateDesignation.
   */
  deletionProtection: boolean;
  /** The identifier of the Amazon DataZone user who created the designation. */
  createdBy: string;
  /** The date and time when the designation was created. */
  createdAt?: string;
  /** The date and time when the designation was last updated. */
  lastUpdatedAt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDesignationOutputSchema: Schema<CreateDesignationOutput> =
  s.object<CreateDesignationOutput>(
    {
      domainId: s.string(),
      id: s.string(),
      name: s.string(),
      description: s.optional(s.string()),
      designationType: designationTypeSchema,
      policy: s.string(),
      deletionProtection: s.boolean(),
      createdBy: s.string(),
      createdAt: s.optional(s.string()),
      lastUpdatedAt: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
