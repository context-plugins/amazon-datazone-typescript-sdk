import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { singleSignOnSchema, type SingleSignOn } from "./single-sign-on.js";

export type V2DomainsRequestUpdateDomain = {
  /** The description to be updated as part of the UpdateDomain action. */
  description?: string;
  singleSignOn?: SingleSignOn;
  /** The domain execution role to be updated as part of the UpdateDomain action. */
  domainExecutionRole?: string;
  /** The service role of the domain. */
  serviceRole?: string;
  /** The name to be updated as part of the UpdateDomain action. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsRequestUpdateDomainSchema: Schema<V2DomainsRequestUpdateDomain> =
  s.object<V2DomainsRequestUpdateDomain>(
    {
      description: s.optional(s.string()),
      singleSignOn: s.optional(s.lazy(() => singleSignOnSchema)),
      domainExecutionRole: s.optional(s.string()),
      serviceRole: s.optional(s.string()),
      name: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
