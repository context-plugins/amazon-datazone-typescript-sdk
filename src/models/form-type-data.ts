import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { importSchema, type Import } from "./import.js";
import { modelSchema, type Model } from "./model.js";
import { statusFormTypeDataSchema, type StatusFormTypeData } from "./status-form-type-data.js";

export type FormTypeData = {
  /** The identifier of the Amazon DataZone domain in which the form type exists. */
  domainId: string;
  /** The name of the form type. */
  name: string;
  /** The revision of the form type. */
  revision: string;
  /** Exactly one member is set. */
  model?: Model;
  /** The status of the form type. */
  status?: StatusFormTypeData;
  /** The identifier of the project that owns the form type. */
  owningProjectId?: string;
  /** The identifier of the Amazon DataZone domain in which the form type was originally created. */
  originDomainId?: string;
  /** The identifier of the project in which the form type was originally created. */
  originProjectId?: string;
  /** The timestamp of when the metadata form type was created. */
  createdAt?: Date;
  /** The Amazon DataZone user who created teh metadata form type. */
  createdBy?: string;
  /** The description of the metadata form type. */
  description?: string;
  /** The imports specified in the form type. */
  imports?: Import[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const formTypeDataSchema: Schema<FormTypeData> = s.object<FormTypeData>(
  {
    domainId: s.string(),
    name: s.string(),
    revision: s.string(),
    model: s.optional(s.lazy(() => modelSchema)),
    status: s.optional(s.lazy(() => statusFormTypeDataSchema)),
    owningProjectId: s.optional(s.string()),
    originDomainId: s.optional(s.string()),
    originProjectId: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    createdBy: s.optional(s.string()),
    description: s.optional(s.string()),
    imports: s.optional(s.array(s.lazy(() => importSchema))),
  },
  { additionalProperties: s.json() },
);
