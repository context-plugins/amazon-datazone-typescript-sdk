import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { singleSignOnSchema, type SingleSignOn } from "./single-sign-on.js";

export type UpdateDomainOutput = {
  /** The identifier of the Amazon DataZone domain. */
  id: string;
  /** The ID of the root domain unit. */
  rootDomainUnitId?: string;
  /** The description to be updated as part of the UpdateDomain action. */
  description?: string;
  singleSignOn?: SingleSignOn;
  /** The domain execution role to be updated as part of the UpdateDomain action. */
  domainExecutionRole?: string;
  /** The service role of the domain. */
  serviceRole?: string;
  /** The name to be updated as part of the UpdateDomain action. */
  name?: string;
  /** Specifies the timestamp of when the domain was last updated. */
  lastUpdatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDomainOutputSchema: Schema<UpdateDomainOutput> = s.object<UpdateDomainOutput>(
  {
    id: s.string(),
    rootDomainUnitId: s.optional(s.string()),
    description: s.optional(s.string()),
    singleSignOn: s.optional(s.lazy(() => singleSignOnSchema)),
    domainExecutionRole: s.optional(s.string()),
    serviceRole: s.optional(s.string()),
    name: s.optional(s.string()),
    lastUpdatedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
