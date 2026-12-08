import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateFormTypeOutput = {
  /** The ID of the Amazon DataZone domain in which this metadata form type is created. */
  domainId: string;
  /** The name of this Amazon DataZone metadata form type. */
  name: string;
  /** The revision of this Amazon DataZone metadata form type. */
  revision: string;
  /** The description of this Amazon DataZone metadata form type. */
  description?: string;
  /** The ID of the project that owns this Amazon DataZone metadata form type. */
  owningProjectId?: string;
  /**
   * The ID of the Amazon DataZone domain in which this metadata form type was originally created.
   */
  originDomainId?: string;
  /**
   * The ID of the project in which this Amazon DataZone metadata form type was originally created.
   */
  originProjectId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createFormTypeOutputSchema: Schema<CreateFormTypeOutput> = s.object<CreateFormTypeOutput>(
  {
    domainId: s.string(),
    name: s.string(),
    revision: s.string(),
    description: s.optional(s.string()),
    owningProjectId: s.optional(s.string()),
    originDomainId: s.optional(s.string()),
    originProjectId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
