import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  domainVersionDomainSummarySchema,
  type DomainVersionDomainSummary,
} from "./domain-version-domain-summary.js";
import {
  statusAmazonDataZoneDomainsApiSchema,
  type StatusAmazonDataZoneDomainsApi,
} from "./status-amazon-data-zone-domains-api.js";

export type DomainSummary = {
  /** The ID of the Amazon DataZone domain. */
  id: string;
  /** A name of an Amazon DataZone domain. */
  name: string;
  /** A description of an Amazon DataZone domain. */
  description?: string;
  /** The ARN of the Amazon DataZone domain. */
  arn: string;
  /** The identifier of the Amazon Web Services account that manages the domain. */
  managedAccountId: string;
  /** The status of the Amazon DataZone domain. */
  status: StatusAmazonDataZoneDomainsApi;
  /** The data portal URL for the Amazon DataZone domain. */
  portalUrl?: string;
  /** A timestamp of when a Amazon DataZone domain was created. */
  createdAt: Date;
  /** A timestamp of when a Amazon DataZone domain was last updated. */
  lastUpdatedAt?: Date;
  /** The domain version. */
  domainVersion?: DomainVersionDomainSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainSummarySchema: Schema<DomainSummary> = s.object<DomainSummary>(
  {
    id: s.string(),
    name: s.string(),
    description: s.optional(s.string()),
    arn: s.string(),
    managedAccountId: s.string(),
    status: statusAmazonDataZoneDomainsApiSchema,
    portalUrl: s.optional(s.string()),
    createdAt: s.dateTime(),
    lastUpdatedAt: s.optional(s.dateTime()),
    domainVersion: s.optional(s.lazy(() => domainVersionDomainSummarySchema)),
  },
  { additionalProperties: s.json() },
);
