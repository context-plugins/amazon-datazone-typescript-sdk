import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formEntryOutputSchema, type FormEntryOutput } from "./form-entry-output.js";

export type CreateAssetTypeOutput = {
  /** The ID of the Amazon DataZone domain in which the asset type was created. */
  domainId: string;
  /** The name of the asset type. */
  name: string;
  /** The revision of the custom asset type. */
  revision: string;
  /** The description of the custom asset type. */
  description?: string;
  /** The metadata forms that are attached to the asset type. */
  formsOutput: Record<string, FormEntryOutput>;
  /** The ID of the Amazon DataZone project that currently owns this asset type. */
  owningProjectId?: string;
  /** The ID of the Amazon DataZone domain where the asset type was originally created. */
  originDomainId?: string;
  /** The ID of the Amazon DataZone project where the asset type was originally created. */
  originProjectId?: string;
  /** The timestamp of when the asset type is to be created. */
  createdAt?: Date;
  /** The Amazon DataZone user who creates this custom asset type. */
  createdBy?: string;
  /** The timestamp of when the custom type was created. */
  updatedAt?: Date;
  /** The Amazon DataZone user that created the custom asset type. */
  updatedBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAssetTypeOutputSchema: Schema<CreateAssetTypeOutput> = s.object<CreateAssetTypeOutput>(
  {
    domainId: s.string(),
    name: s.string(),
    revision: s.string(),
    description: s.optional(s.string()),
    formsOutput: s.record(
      s.string(),
      s.lazy(() => formEntryOutputSchema),
    ),
    owningProjectId: s.optional(s.string()),
    originDomainId: s.optional(s.string()),
    originProjectId: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    createdBy: s.optional(s.string()),
    updatedAt: s.optional(s.dateTime()),
    updatedBy: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
