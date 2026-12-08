import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDeleteDomainOutputSchema,
  type StatusDeleteDomainOutput,
} from "./status-delete-domain-output.js";

export type DeleteDomainOutput = {
  /** The status of the domain. */
  status: StatusDeleteDomainOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDomainOutputSchema: Schema<DeleteDomainOutput> = s.object<DeleteDomainOutput>(
  {
    status: statusDeleteDomainOutputSchema,
  },
  { additionalProperties: s.json() },
);
