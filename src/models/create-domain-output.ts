import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainVersionSchema, type DomainVersion } from "./domain-version.js";
import { singleSignOnSchema, type SingleSignOn } from "./single-sign-on.js";
import {
  statusAmazonDataZoneDomainsApiSchema,
  type StatusAmazonDataZoneDomainsApi,
} from "./status-amazon-data-zone-domains-api.js";

export type CreateDomainOutput = {
  /** The identifier of the Amazon DataZone domain. */
  id: string;
  /** The ID of the root domain unit. */
  rootDomainUnitId?: string;
  /** The name of the Amazon DataZone domain. */
  name?: string;
  /** The description of the Amazon DataZone domain. */
  description?: string;
  singleSignOn?: SingleSignOn;
  /**
   * The domain execution role that is created when an Amazon DataZone domain is created. The domain
   * execution role is created in the Amazon Web Services account that houses the Amazon DataZone
   * domain.
   */
  domainExecutionRole?: string;
  /** The ARN of the Amazon DataZone domain. */
  arn?: string;
  /**
   * The identifier of the Amazon Web Services Key Management Service (KMS) key that is used to
   * encrypt the Amazon DataZone domain, metadata, and reporting data.
   */
  kmsKeyIdentifier?: string;
  /** The status of the Amazon DataZone domain. */
  status?: StatusAmazonDataZoneDomainsApi;
  /** The URL of the data portal for this Amazon DataZone domain. */
  portalUrl?: string;
  /** The tags specified for the Amazon DataZone domain. */
  tags?: Record<string, string>;
  /** The version of the domain that is created. */
  domainVersion?: DomainVersion;
  /** Te service role of the domain that is created. */
  serviceRole?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDomainOutputSchema: Schema<CreateDomainOutput> = s.object<CreateDomainOutput>(
  {
    id: s.string(),
    rootDomainUnitId: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    singleSignOn: s.optional(s.lazy(() => singleSignOnSchema)),
    domainExecutionRole: s.optional(s.string()),
    arn: s.optional(s.string()),
    kmsKeyIdentifier: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAmazonDataZoneDomainsApiSchema)),
    portalUrl: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    domainVersion: s.optional(s.lazy(() => domainVersionSchema)),
    serviceRole: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
