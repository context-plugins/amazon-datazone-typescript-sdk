import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deleteProgressSchema, type DeleteProgress } from "./delete-progress.js";
import {
  domainVersionGetDomainOutputSchema,
  type DomainVersionGetDomainOutput,
} from "./domain-version-get-domain-output.js";
import { failureReasonSchema, type FailureReason } from "./failure-reason.js";
import { singleSignOnSchema, type SingleSignOn } from "./single-sign-on.js";
import { statusGetDomainOutputSchema, type StatusGetDomainOutput } from "./status-get-domain-output.js";

export type GetDomainOutput = {
  /** The identifier of the specified Amazon DataZone domain. */
  id: string;
  /** The ID of the root domain in Amazon Datazone. */
  rootDomainUnitId?: string;
  /** The name of the Amazon DataZone domain. */
  name?: string;
  /** The description of the Amazon DataZone domain. */
  description?: string;
  singleSignOn?: SingleSignOn;
  /** The domain execution role with which the Amazon DataZone domain is created. */
  domainExecutionRole: string;
  /** The ARN of the specified Amazon DataZone domain. */
  arn?: string;
  /**
   * The identifier of the Amazon Web Services Key Management Service (KMS) key that is used to
   * encrypt the Amazon DataZone domain, metadata, and reporting data.
   */
  kmsKeyIdentifier?: string;
  /** The status of the specified Amazon DataZone domain. */
  status: StatusGetDomainOutput;
  /** The URL of the data portal for this Amazon DataZone domain. */
  portalUrl?: string;
  /** The timestamp of when the Amazon DataZone domain was created. */
  createdAt?: Date;
  /** The timestamp of when the Amazon DataZone domain was last updated. */
  lastUpdatedAt?: Date;
  /** The tags specified for the Amazon DataZone domain. */
  tags?: Record<string, string>;
  /** The version of the domain. */
  domainVersion?: DomainVersionGetDomainOutput;
  /** The service role of the domain. */
  serviceRole?: string;
  /**
   * The list of failure reasons for resources that Amazon DataZone could not delete during a
   * cascade deletion of the domain.
   */
  failureReasons?: FailureReason[];
  deleteProgress?: DeleteProgress;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDomainOutputSchema: Schema<GetDomainOutput> = s.object<GetDomainOutput>(
  {
    id: s.string(),
    rootDomainUnitId: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    singleSignOn: s.optional(s.lazy(() => singleSignOnSchema)),
    domainExecutionRole: s.string(),
    arn: s.optional(s.string()),
    kmsKeyIdentifier: s.optional(s.string()),
    status: statusGetDomainOutputSchema,
    portalUrl: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    lastUpdatedAt: s.optional(s.dateTime()),
    tags: s.optional(s.record(s.string(), s.string())),
    domainVersion: s.optional(s.lazy(() => domainVersionGetDomainOutputSchema)),
    serviceRole: s.optional(s.string()),
    failureReasons: s.optional(s.array(s.lazy(() => failureReasonSchema))),
    deleteProgress: s.optional(s.lazy(() => deleteProgressSchema)),
  },
  { additionalProperties: s.json() },
);
