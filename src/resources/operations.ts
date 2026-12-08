import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  acceptPredictionsOutputSchema,
  type AcceptPredictionsOutput,
} from "../models/accept-predictions-output.js";
import {
  acceptSubscriptionRequestOutputSchema,
  type AcceptSubscriptionRequestOutput,
} from "../models/accept-subscription-request-output.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import { addPolicyGrantOutputSchema, type AddPolicyGrantOutput } from "../models/add-policy-grant-output.js";
import {
  batchGetAttributesMetadataOutputSchema,
  type BatchGetAttributesMetadataOutput,
} from "../models/batch-get-attributes-metadata-output.js";
import {
  batchPutAttributesMetadataOutputSchema,
  type BatchPutAttributesMetadataOutput,
} from "../models/batch-put-attributes-metadata-output.js";
import {
  cancelSubscriptionOutputSchema,
  type CancelSubscriptionOutput,
} from "../models/cancel-subscription-output.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import { directionSchema, type Direction } from "../models/direction.js";
import {
  entityTypeAmazonDataZoneOperationsApiSchema,
  type EntityTypeAmazonDataZoneOperationsApi,
} from "../models/entity-type-amazon-data-zone-operations-api.js";
import {
  entityTypeAssetListingSchema,
  type EntityTypeAssetListing,
} from "../models/entity-type-asset-listing.js";
import { entityTypeAssetSchema, type EntityTypeAsset } from "../models/entity-type-asset.js";
import {
  entityTypeEnvironmentblueprintconfigurationSchema,
  type EntityTypeEnvironmentblueprintconfiguration,
} from "../models/entity-type-environmentblueprintconfiguration.js";
import {
  getDataSourceRunOutputSchema,
  type GetDataSourceRunOutput,
} from "../models/get-data-source-run-output.js";
import {
  getEnvironmentCredentialsOutputSchema,
  type GetEnvironmentCredentialsOutput,
} from "../models/get-environment-credentials-output.js";
import {
  getIamPortalLoginUrlOutputSchema,
  type GetIamPortalLoginUrlOutput,
} from "../models/get-iam-portal-login-url-output.js";
import { getJobRunOutputSchema, type GetJobRunOutput } from "../models/get-job-run-output.js";
import {
  getNotebookExportOutputSchema,
  type GetNotebookExportOutput,
} from "../models/get-notebook-export-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listAccountsInAccountPoolOutputSchema,
  type ListAccountsInAccountPoolOutput,
} from "../models/list-accounts-in-account-pool-output.js";
import {
  listDataSourceRunActivitiesOutputSchema,
  type ListDataSourceRunActivitiesOutput,
} from "../models/list-data-source-run-activities-output.js";
import {
  listEntityOwnersOutputSchema,
  type ListEntityOwnersOutput,
} from "../models/list-entity-owners-output.js";
import {
  listLineageNodeHistoryOutputSchema,
  type ListLineageNodeHistoryOutput,
} from "../models/list-lineage-node-history-output.js";
import {
  listNotificationsOutputSchema,
  type ListNotificationsOutput,
} from "../models/list-notifications-output.js";
import {
  listPolicyGrantsOutputSchema,
  type ListPolicyGrantsOutput,
} from "../models/list-policy-grants-output.js";
import {
  listProjectMembershipsOutputSchema,
  type ListProjectMembershipsOutput,
} from "../models/list-project-memberships-output.js";
import { listRulesOutputSchema, type ListRulesOutput } from "../models/list-rules-output.js";
import {
  policyTypeListPolicyGrantsSchema,
  type PolicyTypeListPolicyGrants,
} from "../models/policy-type-list-policy-grants.js";
import { queryGraphOutputSchema, type QueryGraphOutput } from "../models/query-graph-output.js";
import {
  rejectPredictionsOutputSchema,
  type RejectPredictionsOutput,
} from "../models/reject-predictions-output.js";
import {
  rejectSubscriptionRequestOutputSchema,
  type RejectSubscriptionRequestOutput,
} from "../models/reject-subscription-request-output.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  revokeSubscriptionOutputSchema,
  type RevokeSubscriptionOutput,
} from "../models/revoke-subscription-output.js";
import { ruleActionSchema, type RuleAction } from "../models/rule-action.js";
import { ruleTypeListRulesSchema, type RuleTypeListRules } from "../models/rule-type-list-rules.js";
import {
  searchGroupProfilesOutputSchema,
  type SearchGroupProfilesOutput,
} from "../models/search-group-profiles-output.js";
import { searchOutputSchema, type SearchOutput } from "../models/search-output.js";
import { searchTypesOutputSchema, type SearchTypesOutput } from "../models/search-types-output.js";
import {
  searchUserProfilesOutputSchema,
  type SearchUserProfilesOutput,
} from "../models/search-user-profiles-output.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { sortBySchema, type SortBy } from "../models/sort-by.js";
import { sortOrderSchema, type SortOrder } from "../models/sort-order.js";
import {
  startNotebookExportOutputSchema,
  type StartNotebookExportOutput,
} from "../models/start-notebook-export-output.js";
import {
  startNotebookImportOutputSchema,
  type StartNotebookImportOutput,
} from "../models/start-notebook-import-output.js";
import {
  startNotebookSyncOutputSchema,
  type StartNotebookSyncOutput,
} from "../models/start-notebook-sync-output.js";
import {
  statusListDataSourceRunActivitiesSchema,
  type StatusListDataSourceRunActivities,
} from "../models/status-list-data-source-run-activities.js";
import {
  stopNotebookRunOutputSchema,
  type StopNotebookRunOutput,
} from "../models/stop-notebook-run-output.js";
import { targetTypeListRulesSchema, type TargetTypeListRules } from "../models/target-type-list-rules.js";
import { taskStatusSchema, type TaskStatus } from "../models/task-status.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  typeListNotificationsSchema,
  type TypeListNotifications,
} from "../models/type-list-notifications.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import {
  updateSubscriptionGrantStatusOutputSchema,
  type UpdateSubscriptionGrantStatusOutput,
} from "../models/update-subscription-grant-status-output.js";
import {
  v2DomainsAssetsAcceptPredictionsRequestSchema,
  type V2DomainsAssetsAcceptPredictionsRequest,
} from "../models/v2-domains-assets-accept-predictions-request.js";
import {
  v2DomainsAssetsRejectPredictionsRequestSchema,
  type V2DomainsAssetsRejectPredictionsRequest,
} from "../models/v2-domains-assets-reject-predictions-request.js";
import {
  v2DomainsEntitiesEntityIdentifierAddOwnerRequestSchema,
  type V2DomainsEntitiesEntityIdentifierAddOwnerRequest,
} from "../models/v2-domains-entities-entity-identifier-add-owner-request.js";
import {
  v2DomainsEntitiesEntityIdentifierAssociateGovernedTermsRequestSchema,
  type V2DomainsEntitiesEntityIdentifierAssociateGovernedTermsRequest,
} from "../models/v2-domains-entities-entity-identifier-associate-governed-terms-request.js";
import {
  v2DomainsEntitiesEntityIdentifierAttributesMetadataRequestSchema,
  type V2DomainsEntitiesEntityIdentifierAttributesMetadataRequest,
} from "../models/v2-domains-entities-entity-identifier-attributes-metadata-request.js";
import {
  v2DomainsEntitiesEntityIdentifierDisassociateGovernedTermsRequestSchema,
  type V2DomainsEntitiesEntityIdentifierDisassociateGovernedTermsRequest,
} from "../models/v2-domains-entities-entity-identifier-disassociate-governed-terms-request.js";
import {
  v2DomainsEntitiesEntityIdentifierRemoveOwnerRequestSchema,
  type V2DomainsEntitiesEntityIdentifierRemoveOwnerRequest,
} from "../models/v2-domains-entities-entity-identifier-remove-owner-request.js";
import {
  v2DomainsGraphQueryRequestSchema,
  type V2DomainsGraphQueryRequest,
} from "../models/v2-domains-graph-query-request.js";
import {
  v2DomainsNotebookExportsRequestSchema,
  type V2DomainsNotebookExportsRequest,
} from "../models/v2-domains-notebook-exports-request.js";
import {
  v2DomainsNotebookImportsRequestSchema,
  type V2DomainsNotebookImportsRequest,
} from "../models/v2-domains-notebook-imports-request.js";
import {
  v2DomainsNotebookRunsStopRequestSchema,
  type V2DomainsNotebookRunsStopRequest,
} from "../models/v2-domains-notebook-runs-stop-request.js";
import {
  v2DomainsNotebookSyncsRequestSchema,
  type V2DomainsNotebookSyncsRequest,
} from "../models/v2-domains-notebook-syncs-request.js";
import {
  v2DomainsPoliciesManagedEntityIdentifierAddGrantRequestSchema,
  type V2DomainsPoliciesManagedEntityIdentifierAddGrantRequest,
} from "../models/v2-domains-policies-managed-entity-identifier-add-grant-request.js";
import {
  v2DomainsPoliciesManagedEntityIdentifierRemoveGrantRequestSchema,
  type V2DomainsPoliciesManagedEntityIdentifierRemoveGrantRequest,
} from "../models/v2-domains-policies-managed-entity-identifier-remove-grant-request.js";
import {
  v2DomainsProjectsCreateMembershipRequestSchema,
  type V2DomainsProjectsCreateMembershipRequest,
} from "../models/v2-domains-projects-create-membership-request.js";
import {
  v2DomainsProjectsDeleteMembershipRequestSchema,
  type V2DomainsProjectsDeleteMembershipRequest,
} from "../models/v2-domains-projects-delete-membership-request.js";
import {
  v2DomainsRootDomainUnitOwnerRequestSchema,
  type V2DomainsRootDomainUnitOwnerRequest,
} from "../models/v2-domains-root-domain-unit-owner-request.js";
import {
  v2DomainsSearchGroupProfilesRequestSchema,
  type V2DomainsSearchGroupProfilesRequest,
} from "../models/v2-domains-search-group-profiles-request.js";
import {
  v2DomainsSearchRequestSchema,
  type V2DomainsSearchRequest,
} from "../models/v2-domains-search-request.js";
import {
  v2DomainsSearchUserProfilesRequestSchema,
  type V2DomainsSearchUserProfilesRequest,
} from "../models/v2-domains-search-user-profiles-request.js";
import {
  v2DomainsSubscriptionGrantsStatusAssetIdentifierRequestSchema,
  type V2DomainsSubscriptionGrantsStatusAssetIdentifierRequest,
} from "../models/v2-domains-subscription-grants-status-asset-identifier-request.js";
import {
  v2DomainsSubscriptionRequestsAcceptRequestSchema,
  type V2DomainsSubscriptionRequestsAcceptRequest,
} from "../models/v2-domains-subscription-requests-accept-request.js";
import {
  v2DomainsSubscriptionRequestsRejectRequestSchema,
  type V2DomainsSubscriptionRequestsRejectRequest,
} from "../models/v2-domains-subscription-requests-reject-request.js";
import {
  v2DomainsSubscriptionsRevokeRequestSchema,
  type V2DomainsSubscriptionsRevokeRequest,
} from "../models/v2-domains-subscriptions-revoke-request.js";
import {
  v2DomainsTypesSearchRequestSchema,
  type V2DomainsTypesSearchRequest,
} from "../models/v2-domains-types-search-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Accept Predictions
   *
   * @remarks
   * Accepts automatically generated business-friendly metadata for your Amazon DataZone assets.
   *
   * @returns Success
   *
   * @throws {@link Operations.AcceptPredictionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  acceptPredictions(
    request: Operations.AcceptPredictionsRequest,
    options?: RequestOptions,
  ): ApiPromise<AcceptPredictionsOutput, Operations.AcceptPredictionsError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/assets/{identifier}/accept-predictions",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "identifier", value: request.identifier, schema: s.string() },
        ],
        query: [{ name: "revision", value: request.revision, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsAssetsAcceptPredictionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: acceptPredictionsOutputSchema },
        errorFactory: Operations.AcceptPredictionsError,
      },
      options,
    );
  }

  /**
   * Accept Subscription Request
   *
   * @remarks
   * Accepts a subscription request to a specific asset.
   *
   * @returns Success
   *
   * @throws {@link Operations.AcceptSubscriptionRequestError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  acceptSubscriptionRequest(
    request: Operations.AcceptSubscriptionRequestRequest,
    options?: RequestOptions,
  ): ApiPromise<AcceptSubscriptionRequestOutput, Operations.AcceptSubscriptionRequestError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/subscription-requests/{identifier}/accept",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "identifier", value: request.identifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsSubscriptionRequestsAcceptRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: acceptSubscriptionRequestOutputSchema },
        errorFactory: Operations.AcceptSubscriptionRequestError,
      },
      options,
    );
  }

  /**
   * Add Entity Owner
   *
   * @remarks
   * Adds the owner of an entity (a domain unit).
   *
   * @returns Success
   *
   * @throws {@link Operations.AddEntityOwnerError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  addEntityOwner(
    request: Operations.AddEntityOwnerRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.AddEntityOwnerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/entities/{entityType}/{entityIdentifier}/addOwner",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          {
            name: "entityType",
            value: request.entityType,
            schema: entityTypeAmazonDataZoneOperationsApiSchema,
          },
          { name: "entityIdentifier", value: request.entityIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsEntitiesEntityIdentifierAddOwnerRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.AddEntityOwnerError,
      },
      options,
    );
  }

  /**
   * Add Policy Grant
   *
   * @remarks
   * Adds a policy grant (an authorization policy) to a specified entity, including domain units,
   * environment blueprint configurations, or environment profiles.
   *
   * @returns Success
   *
   * @throws {@link Operations.AddPolicyGrantError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  addPolicyGrant(
    request: Operations.AddPolicyGrantRequest,
    options?: RequestOptions,
  ): ApiPromise<AddPolicyGrantOutput, Operations.AddPolicyGrantError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/policies/managed/{entityType}/{entityIdentifier}/addGrant",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          {
            name: "entityType",
            value: request.entityType,
            schema: entityTypeEnvironmentblueprintconfigurationSchema,
          },
          { name: "entityIdentifier", value: request.entityIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsPoliciesManagedEntityIdentifierAddGrantRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: addPolicyGrantOutputSchema },
        errorFactory: Operations.AddPolicyGrantError,
      },
      options,
    );
  }

  /**
   * Associate Environment Role
   *
   * @remarks
   * Associates the environment role in Amazon DataZone.
   *
   * @returns Success
   *
   * @throws {@link Operations.AssociateEnvironmentRoleError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateEnvironmentRole(
    request: Operations.AssociateEnvironmentRoleRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.AssociateEnvironmentRoleError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/environments/{environmentIdentifier}/roles/{environmentRoleArn}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "environmentIdentifier", value: request.environmentIdentifier, schema: s.string() },
          { name: "environmentRoleArn", value: request.environmentRoleArn, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.AssociateEnvironmentRoleError,
      },
      options,
    );
  }

  /**
   * Associate Governed Terms
   *
   * @remarks
   * Associates governed terms with an asset.
   *
   * @returns Success
   *
   * @throws {@link Operations.AssociateGovernedTermsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateGovernedTerms(
    request: Operations.AssociateGovernedTermsRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.AssociateGovernedTermsError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/entities/{entityType}/{entityIdentifier}/associate-governed-terms",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "entityIdentifier", value: request.entityIdentifier, schema: s.string() },
          { name: "entityType", value: request.entityType, schema: entityTypeAssetSchema },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => v2DomainsEntitiesEntityIdentifierAssociateGovernedTermsRequestSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.AssociateGovernedTermsError,
      },
      options,
    );
  }

  /**
   * Batch Get Attributes Metadata
   *
   * @remarks
   * Gets the attribute metadata.
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchGetAttributesMetadataError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchGetAttributesMetadata(
    request: Operations.BatchGetAttributesMetadataRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchGetAttributesMetadataOutput, Operations.BatchGetAttributesMetadataError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/entities/{entityType}/{entityIdentifier}/attributes-metadata",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "entityType", value: request.entityType, schema: entityTypeAssetListingSchema },
          { name: "entityIdentifier", value: request.entityIdentifier, schema: s.string() },
        ],
        query: [
          { name: "attributeIdentifier", value: request.attributeIdentifier, schema: s.array(s.string()) },
          { name: "entityRevision", value: request.entityRevision, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: batchGetAttributesMetadataOutputSchema },
        errorFactory: Operations.BatchGetAttributesMetadataError,
      },
      options,
    );
  }

  /**
   * Batch Put Attributes Metadata
   *
   * @remarks
   * Writes the attribute metadata.
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchPutAttributesMetadataError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchPutAttributesMetadata(
    request: Operations.BatchPutAttributesMetadataRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchPutAttributesMetadataOutput, Operations.BatchPutAttributesMetadataError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/entities/{entityType}/{entityIdentifier}/attributes-metadata",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "entityType", value: request.entityType, schema: entityTypeAssetListingSchema },
          { name: "entityIdentifier", value: request.entityIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsEntitiesEntityIdentifierAttributesMetadataRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchPutAttributesMetadataOutputSchema },
        errorFactory: Operations.BatchPutAttributesMetadataError,
      },
      options,
    );
  }

  /**
   * Cancel Metadata Generation Run
   *
   * @remarks
   * Cancels the metadata generation run. Prerequisites: The run must exist and be in a cancelable
   * status (e.g., SUBMITTED, IN_PROGRESS). Runs in SUCCEEDED status cannot be cancelled. User must
   * have access to the run and cancel permissions.
   *
   * @returns Success
   *
   * @throws {@link Operations.CancelMetadataGenerationRunError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelMetadataGenerationRun(
    request: Operations.CancelMetadataGenerationRunRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.CancelMetadataGenerationRunError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/metadata-generation-runs/{identifier}/cancel",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "identifier", value: request.identifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.CancelMetadataGenerationRunError,
      },
      options,
    );
  }

  /**
   * Cancel Subscription
   *
   * @remarks
   * Cancels the subscription to the specified asset.
   *
   * @returns Success
   *
   * @throws {@link Operations.CancelSubscriptionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelSubscription(
    request: Operations.CancelSubscriptionRequest,
    options?: RequestOptions,
  ): ApiPromise<CancelSubscriptionOutput, Operations.CancelSubscriptionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/subscriptions/{identifier}/cancel",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "identifier", value: request.identifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: cancelSubscriptionOutputSchema },
        errorFactory: Operations.CancelSubscriptionError,
      },
      options,
    );
  }

  /**
   * Create Project Membership
   *
   * @remarks
   * Creates a project membership in Amazon DataZone.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateProjectMembershipError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createProjectMembership(
    request: Operations.CreateProjectMembershipRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.CreateProjectMembershipError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/projects/{projectIdentifier}/createMembership",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "projectIdentifier", value: request.projectIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsProjectsCreateMembershipRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.CreateProjectMembershipError,
      },
      options,
    );
  }

  /**
   * Delete Project Membership
   *
   * @remarks
   * Deletes project membership in Amazon DataZone.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteProjectMembershipError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteProjectMembership(
    request: Operations.DeleteProjectMembershipRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.DeleteProjectMembershipError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/projects/{projectIdentifier}/deleteMembership",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "projectIdentifier", value: request.projectIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsProjectsDeleteMembershipRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.DeleteProjectMembershipError,
      },
      options,
    );
  }

  /**
   * Disassociate Environment Role
   *
   * @remarks
   * Disassociates the environment role in Amazon DataZone.
   *
   * @returns Success
   *
   * @throws {@link Operations.DisassociateEnvironmentRoleError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateEnvironmentRole(
    request: Operations.DisassociateEnvironmentRoleRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.DisassociateEnvironmentRoleError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/environments/{environmentIdentifier}/roles/{environmentRoleArn}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "environmentIdentifier", value: request.environmentIdentifier, schema: s.string() },
          { name: "environmentRoleArn", value: request.environmentRoleArn, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.DisassociateEnvironmentRoleError,
      },
      options,
    );
  }

  /**
   * Disassociate Governed Terms
   *
   * @remarks
   * Disassociates restricted terms from an asset.
   *
   * @returns Success
   *
   * @throws {@link Operations.DisassociateGovernedTermsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateGovernedTerms(
    request: Operations.DisassociateGovernedTermsRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.DisassociateGovernedTermsError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/entities/{entityType}/{entityIdentifier}/disassociate-governed-terms",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "entityIdentifier", value: request.entityIdentifier, schema: s.string() },
          { name: "entityType", value: request.entityType, schema: entityTypeAssetSchema },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => v2DomainsEntitiesEntityIdentifierDisassociateGovernedTermsRequestSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.DisassociateGovernedTermsError,
      },
      options,
    );
  }

  /**
   * Get Data Source Run
   *
   * @remarks
   * Gets an Amazon DataZone data source run.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetDataSourceRunError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDataSourceRun(
    request: Operations.GetDataSourceRunRequest,
    options?: RequestOptions,
  ): ApiPromise<GetDataSourceRunOutput, Operations.GetDataSourceRunError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/data-source-runs/{identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "identifier", value: request.identifier, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getDataSourceRunOutputSchema },
        errorFactory: Operations.GetDataSourceRunError,
      },
      options,
    );
  }

  /**
   * Get Environment Credentials
   *
   * @remarks
   * Gets the credentials of an environment in Amazon DataZone.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetEnvironmentCredentialsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getEnvironmentCredentials(
    request: Operations.GetEnvironmentCredentialsRequest,
    options?: RequestOptions,
  ): ApiPromise<GetEnvironmentCredentialsOutput, Operations.GetEnvironmentCredentialsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/environments/{environmentIdentifier}/credentials",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "environmentIdentifier", value: request.environmentIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getEnvironmentCredentialsOutputSchema },
        errorFactory: Operations.GetEnvironmentCredentialsError,
      },
      options,
    );
  }

  /**
   * Get Iam Portal Login Url
   *
   * @remarks
   * Gets the data portal URL for the specified Amazon DataZone domain.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetIamPortalLoginUrlError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getIamPortalLoginUrl(
    request: Operations.GetIamPortalLoginUrlRequest,
    options?: RequestOptions,
  ): ApiPromise<GetIamPortalLoginUrlOutput, Operations.GetIamPortalLoginUrlError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/get-portal-login-url"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getIamPortalLoginUrlOutputSchema },
        errorFactory: Operations.GetIamPortalLoginUrlError,
      },
      options,
    );
  }

  /**
   * Get Job Run
   *
   * @remarks
   * The details of the job run.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetJobRunError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getJobRun(
    request: Operations.GetJobRunRequest,
    options?: RequestOptions,
  ): ApiPromise<GetJobRunOutput, Operations.GetJobRunError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/jobRuns/{identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "identifier", value: request.identifier, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getJobRunOutputSchema },
        errorFactory: Operations.GetJobRunError,
      },
      options,
    );
  }

  /**
   * Get Notebook Export
   *
   * @remarks
   * Gets the details of a notebook export in Amazon SageMaker Unified Studio.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetNotebookExportError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getNotebookExport(
    request: Operations.GetNotebookExportRequest,
    options?: RequestOptions,
  ): ApiPromise<GetNotebookExportOutput, Operations.GetNotebookExportError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/notebook-exports/{identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "identifier", value: request.identifier, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getNotebookExportOutputSchema },
        errorFactory: Operations.GetNotebookExportError,
      },
      options,
    );
  }

  /**
   * List Accounts In Account Pool
   *
   * @remarks
   * Lists the accounts in the specified account pool.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListAccountsInAccountPoolError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAccountsInAccountPool(
    request: Operations.ListAccountsInAccountPoolRequest,
    options?: RequestOptions,
  ): ApiPromise<ListAccountsInAccountPoolOutput, Operations.ListAccountsInAccountPoolError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/account-pools/{identifier}/accounts",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "identifier", value: request.identifier, schema: s.string() },
        ],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAccountsInAccountPoolOutputSchema },
        errorFactory: Operations.ListAccountsInAccountPoolError,
      },
      options,
    );
  }

  /**
   * List Data Source Run Activities
   *
   * @remarks
   * Lists data source run activities.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListDataSourceRunActivitiesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDataSourceRunActivities(
    request: Operations.ListDataSourceRunActivitiesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListDataSourceRunActivitiesOutput, Operations.ListDataSourceRunActivitiesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/data-source-runs/{identifier}/activities",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "identifier", value: request.identifier, schema: s.string() },
        ],
        query: [
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusListDataSourceRunActivitiesSchema)),
          },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listDataSourceRunActivitiesOutputSchema },
        errorFactory: Operations.ListDataSourceRunActivitiesError,
      },
      options,
    );
  }

  /**
   * List Entity Owners
   *
   * @remarks
   * Lists the entity (domain units) owners.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListEntityOwnersError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listEntityOwners(
    request: Operations.ListEntityOwnersRequest,
    options?: RequestOptions,
  ): ApiPromise<ListEntityOwnersOutput, Operations.ListEntityOwnersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/entities/{entityType}/{entityIdentifier}/owners",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          {
            name: "entityType",
            value: request.entityType,
            schema: entityTypeAmazonDataZoneOperationsApiSchema,
          },
          { name: "entityIdentifier", value: request.entityIdentifier, schema: s.string() },
        ],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listEntityOwnersOutputSchema },
        errorFactory: Operations.ListEntityOwnersError,
      },
      options,
    );
  }

  /**
   * List Lineage Node History
   *
   * @remarks
   * Lists the history of the specified data lineage node.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListLineageNodeHistoryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listLineageNodeHistory(
    request: Operations.ListLineageNodeHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<ListLineageNodeHistoryOutput, Operations.ListLineageNodeHistoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/lineage/nodes/{identifier}/history",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "identifier", value: request.identifier, schema: s.string() },
        ],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "direction", value: request.direction, schema: s.optional(s.lazy(() => directionSchema)) },
          { name: "timestampGTE", value: request.timestampGte, schema: s.optional(s.string()) },
          { name: "timestampLTE", value: request.timestampLte, schema: s.optional(s.string()) },
          { name: "sortOrder", value: request.sortOrder, schema: s.optional(s.lazy(() => sortOrderSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listLineageNodeHistoryOutputSchema },
        errorFactory: Operations.ListLineageNodeHistoryError,
      },
      options,
    );
  }

  /**
   * List Notifications
   *
   * @remarks
   * Lists all Amazon DataZone notifications.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListNotificationsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listNotifications(
    request: Operations.ListNotificationsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListNotificationsOutput, Operations.ListNotificationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/notifications"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [
          { name: "type", value: request.type, schema: typeListNotificationsSchema },
          { name: "afterTimestamp", value: request.afterTimestamp, schema: s.optional(s.string()) },
          { name: "beforeTimestamp", value: request.beforeTimestamp, schema: s.optional(s.string()) },
          { name: "subjects", value: request.subjects, schema: s.optional(s.array(s.string())) },
          {
            name: "taskStatus",
            value: request.taskStatus,
            schema: s.optional(s.lazy(() => taskStatusSchema)),
          },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listNotificationsOutputSchema },
        errorFactory: Operations.ListNotificationsError,
      },
      options,
    );
  }

  /**
   * List Policy Grants
   *
   * @remarks
   * Lists policy grants.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListPolicyGrantsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPolicyGrants(
    request: Operations.ListPolicyGrantsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListPolicyGrantsOutput, Operations.ListPolicyGrantsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/policies/managed/{entityType}/{entityIdentifier}/grants",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          {
            name: "entityType",
            value: request.entityType,
            schema: entityTypeEnvironmentblueprintconfigurationSchema,
          },
          { name: "entityIdentifier", value: request.entityIdentifier, schema: s.string() },
        ],
        query: [
          { name: "policyType", value: request.policyType, schema: policyTypeListPolicyGrantsSchema },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPolicyGrantsOutputSchema },
        errorFactory: Operations.ListPolicyGrantsError,
      },
      options,
    );
  }

  /**
   * List Project Memberships
   *
   * @remarks
   * Lists all members of the specified project.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListProjectMembershipsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listProjectMemberships(
    request: Operations.ListProjectMembershipsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListProjectMembershipsOutput, Operations.ListProjectMembershipsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/projects/{projectIdentifier}/memberships",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "projectIdentifier", value: request.projectIdentifier, schema: s.string() },
        ],
        query: [
          { name: "sortBy", value: request.sortBy, schema: s.optional(s.lazy(() => sortBySchema)) },
          { name: "sortOrder", value: request.sortOrder, schema: s.optional(s.lazy(() => sortOrderSchema)) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listProjectMembershipsOutputSchema },
        errorFactory: Operations.ListProjectMembershipsError,
      },
      options,
    );
  }

  /**
   * List Rules
   *
   * @remarks
   * Lists existing rules. In Amazon DataZone, a rule is a formal agreement that enforces specific
   * requirements across user workflows (e.g., publishing assets to the catalog, requesting
   * subscriptions, creating projects) within the Amazon DataZone data portal. These rules help
   * maintain consistency, ensure compliance, and uphold governance standards in data management
   * processes. For instance, a metadata enforcement rule can specify the required information for
   * creating a subscription request or publishing a data asset to the catalog, ensuring alignment
   * with organizational standards.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListRulesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listRules(
    request: Operations.ListRulesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListRulesOutput, Operations.ListRulesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/list-rules/{targetType}/{targetIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "targetType", value: request.targetType, schema: targetTypeListRulesSchema },
          { name: "targetIdentifier", value: request.targetIdentifier, schema: s.string() },
        ],
        query: [
          {
            name: "ruleType",
            value: request.ruleType,
            schema: s.optional(s.lazy(() => ruleTypeListRulesSchema)),
          },
          {
            name: "ruleAction",
            value: request.ruleAction,
            schema: s.optional(s.lazy(() => ruleActionSchema)),
          },
          { name: "projectIds", value: request.projectIds, schema: s.optional(s.array(s.string())) },
          { name: "assetTypes", value: request.assetTypes, schema: s.optional(s.array(s.string())) },
          { name: "dataProduct", value: request.dataProduct, schema: s.optional(s.boolean()) },
          { name: "includeCascaded", value: request.includeCascaded, schema: s.optional(s.boolean()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listRulesOutputSchema },
        errorFactory: Operations.ListRulesError,
      },
      options,
    );
  }

  /**
   * Query Graph
   *
   * @remarks
   * Queries entities in the graph store.
   *
   * @returns Success
   *
   * @throws {@link Operations.QueryGraphError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  queryGraph(
    request: Operations.QueryGraphRequest,
    options?: RequestOptions,
  ): ApiPromise<QueryGraphOutput, Operations.QueryGraphError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/graph/query"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsGraphQueryRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: queryGraphOutputSchema },
        errorFactory: Operations.QueryGraphError,
      },
      options,
    );
  }

  /**
   * Reject Predictions
   *
   * @remarks
   * Rejects automatically generated business-friendly metadata for your Amazon DataZone assets.
   *
   * @returns Success
   *
   * @throws {@link Operations.RejectPredictionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  rejectPredictions(
    request: Operations.RejectPredictionsRequest,
    options?: RequestOptions,
  ): ApiPromise<RejectPredictionsOutput, Operations.RejectPredictionsError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/assets/{identifier}/reject-predictions",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "identifier", value: request.identifier, schema: s.string() },
        ],
        query: [{ name: "revision", value: request.revision, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsAssetsRejectPredictionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: rejectPredictionsOutputSchema },
        errorFactory: Operations.RejectPredictionsError,
      },
      options,
    );
  }

  /**
   * Reject Subscription Request
   *
   * @remarks
   * Rejects the specified subscription request.
   *
   * @returns Success
   *
   * @throws {@link Operations.RejectSubscriptionRequestError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  rejectSubscriptionRequest(
    request: Operations.RejectSubscriptionRequestRequest,
    options?: RequestOptions,
  ): ApiPromise<RejectSubscriptionRequestOutput, Operations.RejectSubscriptionRequestError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/subscription-requests/{identifier}/reject",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "identifier", value: request.identifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsSubscriptionRequestsRejectRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: rejectSubscriptionRequestOutputSchema },
        errorFactory: Operations.RejectSubscriptionRequestError,
      },
      options,
    );
  }

  /**
   * Remove Entity Owner
   *
   * @remarks
   * Removes an owner from an entity.
   *
   * @returns Success
   *
   * @throws {@link Operations.RemoveEntityOwnerError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  removeEntityOwner(
    request: Operations.RemoveEntityOwnerRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.RemoveEntityOwnerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/entities/{entityType}/{entityIdentifier}/removeOwner",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          {
            name: "entityType",
            value: request.entityType,
            schema: entityTypeAmazonDataZoneOperationsApiSchema,
          },
          { name: "entityIdentifier", value: request.entityIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsEntitiesEntityIdentifierRemoveOwnerRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.RemoveEntityOwnerError,
      },
      options,
    );
  }

  /**
   * Remove Policy Grant
   *
   * @remarks
   * Removes a policy grant.
   *
   * @returns Success
   *
   * @throws {@link Operations.RemovePolicyGrantError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  removePolicyGrant(
    request: Operations.RemovePolicyGrantRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.RemovePolicyGrantError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/policies/managed/{entityType}/{entityIdentifier}/removeGrant",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          {
            name: "entityType",
            value: request.entityType,
            schema: entityTypeEnvironmentblueprintconfigurationSchema,
          },
          { name: "entityIdentifier", value: request.entityIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsPoliciesManagedEntityIdentifierRemoveGrantRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.RemovePolicyGrantError,
      },
      options,
    );
  }

  /**
   * Revoke Subscription
   *
   * @remarks
   * Revokes a specified subscription in Amazon DataZone.
   *
   * @returns Success
   *
   * @throws {@link Operations.RevokeSubscriptionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  revokeSubscription(
    request: Operations.RevokeSubscriptionRequest,
    options?: RequestOptions,
  ): ApiPromise<RevokeSubscriptionOutput, Operations.RevokeSubscriptionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/subscriptions/{identifier}/revoke",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "identifier", value: request.identifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsSubscriptionsRevokeRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: revokeSubscriptionOutputSchema },
        errorFactory: Operations.RevokeSubscriptionError,
      },
      options,
    );
  }

  /**
   * Search
   *
   * @remarks
   * Searches for assets in Amazon DataZone. Search in Amazon DataZone is a powerful capability that
   * enables users to discover and explore data assets, glossary terms, and data products across
   * their organization. It provides both basic and advanced search functionality, allowing users to
   * find resources based on names, descriptions, metadata, and other attributes. Search can be
   * scoped to specific types of resources (like assets, glossary terms, or data products) and can
   * be filtered using various criteria such as creation date, owner, or status. The search
   * functionality is essential for making the wealth of data resources in an organization
   * discoverable and usable, helping users find the right data for their needs quickly and
   * efficiently. Many search commands in Amazon DataZone are paginated, including search and
   * search-types. When the result set is large, Amazon DataZone returns a nextToken in the
   * response. This token can be used to retrieve the next page of results. Prerequisites: The
   * --domain-identifier must refer to an existing Amazon DataZone domain. --search-scope must be
   * one of: ASSET, GLOSSARY_TERM, DATA_PRODUCT, or GLOSSARY. The user must have search permissions
   * in the specified
   *
   * @returns Success
   *
   * @throws {@link Operations.SearchError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  search(
    request: Operations.SearchRequest,
    options?: RequestOptions,
  ): ApiPromise<SearchOutput, Operations.SearchError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/search"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsSearchRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchOutputSchema },
        errorFactory: Operations.SearchError,
      },
      options,
    );
  }

  /**
   * Search Group Profiles
   *
   * @remarks
   * Searches group profiles in Amazon DataZone.
   *
   * @returns Success
   *
   * @throws {@link Operations.SearchGroupProfilesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchGroupProfiles(
    request: Operations.SearchGroupProfilesRequest,
    options?: RequestOptions,
  ): ApiPromise<SearchGroupProfilesOutput, Operations.SearchGroupProfilesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/search-group-profiles"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsSearchGroupProfilesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchGroupProfilesOutputSchema },
        errorFactory: Operations.SearchGroupProfilesError,
      },
      options,
    );
  }

  /**
   * Search Types
   *
   * @remarks
   * Searches for types in Amazon DataZone. Prerequisites: The --domain-identifier must refer to an
   * existing Amazon DataZone domain. --search-scope must be one of the valid values including:
   * ASSET_TYPE, GLOSSARY_TERM_TYPE, DATA_PRODUCT_TYPE. The --managed flag must be present without a
   * value. The user must have permissions for form or asset types in the domain. If using
   * --filters, ensure that the JSON is valid. Filters contain correct structure (attribute, value,
   * operator).
   *
   * @returns Success
   *
   * @throws {@link Operations.SearchTypesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchTypes(
    request: Operations.SearchTypesRequest,
    options?: RequestOptions,
  ): ApiPromise<SearchTypesOutput, Operations.SearchTypesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/types-search"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsTypesSearchRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchTypesOutputSchema },
        errorFactory: Operations.SearchTypesError,
      },
      options,
    );
  }

  /**
   * Search User Profiles
   *
   * @remarks
   * Searches user profiles in Amazon DataZone.
   *
   * @returns Success
   *
   * @throws {@link Operations.SearchUserProfilesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchUserProfiles(
    request: Operations.SearchUserProfilesRequest,
    options?: RequestOptions,
  ): ApiPromise<SearchUserProfilesOutput, Operations.SearchUserProfilesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/search-user-profiles"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsSearchUserProfilesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchUserProfilesOutputSchema },
        errorFactory: Operations.SearchUserProfilesError,
      },
      options,
    );
  }

  /**
   * Start Notebook Export
   *
   * @remarks
   * Starts a notebook export in Amazon SageMaker Unified Studio. This operation exports a notebook
   * to a specified file format and stores the output in Amazon Simple Storage Service.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartNotebookExportError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startNotebookExport(
    request: Operations.StartNotebookExportRequest,
    options?: RequestOptions,
  ): ApiPromise<StartNotebookExportOutput, Operations.StartNotebookExportError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/notebook-exports"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsNotebookExportsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startNotebookExportOutputSchema },
        errorFactory: Operations.StartNotebookExportError,
      },
      options,
    );
  }

  /**
   * Start Notebook Import
   *
   * @remarks
   * Starts a notebook import in Amazon SageMaker Unified Studio. This operation imports a notebook
   * from an Amazon Simple Storage Service location into a project.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartNotebookImportError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startNotebookImport(
    request: Operations.StartNotebookImportRequest,
    options?: RequestOptions,
  ): ApiPromise<StartNotebookImportOutput, Operations.StartNotebookImportError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/notebook-imports"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsNotebookImportsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startNotebookImportOutputSchema },
        errorFactory: Operations.StartNotebookImportError,
      },
      options,
    );
  }

  /**
   * Start Notebook Sync
   *
   * @remarks
   * Starts a notebook sync in Amazon SageMaker Unified Studio. This operation syncs a notebook from
   * a Git repository into a project.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartNotebookSyncError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startNotebookSync(
    request: Operations.StartNotebookSyncRequest,
    options?: RequestOptions,
  ): ApiPromise<StartNotebookSyncOutput, Operations.StartNotebookSyncError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/notebook-syncs"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsNotebookSyncsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startNotebookSyncOutputSchema },
        errorFactory: Operations.StartNotebookSyncError,
      },
      options,
    );
  }

  /**
   * Stop Notebook Run
   *
   * @remarks
   * Stops a running notebook run in Amazon SageMaker Unified Studio.
   *
   * @returns Success
   *
   * @throws {@link Operations.StopNotebookRunError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopNotebookRun(
    request: Operations.StopNotebookRunRequest,
    options?: RequestOptions,
  ): ApiPromise<StopNotebookRunOutput, Operations.StopNotebookRunError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/notebook-runs/{identifier}/stop"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "identifier", value: request.identifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsNotebookRunsStopRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: stopNotebookRunOutputSchema },
        errorFactory: Operations.StopNotebookRunError,
      },
      options,
    );
  }

  /**
   * Update Root Domain Unit Owner
   *
   * @remarks
   * Updates the owner of the root domain unit.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateRootDomainUnitOwnerError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateRootDomainUnitOwner(
    request: Operations.UpdateRootDomainUnitOwnerRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.UpdateRootDomainUnitOwnerError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/root-domain-unit-owner"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsRootDomainUnitOwnerRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.UpdateRootDomainUnitOwnerError,
      },
      options,
    );
  }

  /**
   * Update Subscription Grant Status
   *
   * @remarks
   * Updates the status of the specified subscription grant status in Amazon DataZone.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateSubscriptionGrantStatusError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateSubscriptionGrantStatus(
    request: Operations.UpdateSubscriptionGrantStatusRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateSubscriptionGrantStatusOutput, Operations.UpdateSubscriptionGrantStatusError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/subscription-grants/{identifier}/status/{assetIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "identifier", value: request.identifier, schema: s.string() },
          { name: "assetIdentifier", value: request.assetIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsSubscriptionGrantsStatusAssetIdentifierRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateSubscriptionGrantStatusOutputSchema },
        errorFactory: Operations.UpdateSubscriptionGrantStatusError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type AcceptPredictionsRequest = {
    /** The identifier of the Amazon DataZone domain. */
    domainIdentifier: string;
    /** The identifier of the asset. */
    identifier: string;
    /** The revision that is to be made to the asset. */
    revision?: string;
    body?: V2DomainsAssetsAcceptPredictionsRequest;
  };

  export class AcceptPredictionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AcceptPredictionsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type AcceptSubscriptionRequestRequest = {
    /** The Amazon DataZone domain where the specified subscription request is being accepted. */
    domainIdentifier: string;
    /** The unique identifier of the subscription request that is to be accepted. */
    identifier: string;
    body?: V2DomainsSubscriptionRequestsAcceptRequest;
  };

  export class AcceptSubscriptionRequestError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AcceptSubscriptionRequestError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type AddEntityOwnerRequest = {
    /** The ID of the domain in which you want to add the entity owner. */
    domainIdentifier: string;
    /** The type of an entity. */
    entityType: EntityTypeAmazonDataZoneOperationsApi;
    /** The ID of the entity to which you want to add an owner. */
    entityIdentifier: string;
    body?: V2DomainsEntitiesEntityIdentifierAddOwnerRequest;
  };

  export class AddEntityOwnerError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddEntityOwnerError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type AddPolicyGrantRequest = {
    /** The ID of the domain where you want to add a policy grant. */
    domainIdentifier: string;
    /** The type of entity (resource) to which the grant is added. */
    entityType: EntityTypeEnvironmentblueprintconfiguration;
    /** The ID of the entity (resource) to which you want to add a policy grant. */
    entityIdentifier: string;
    body?: V2DomainsPoliciesManagedEntityIdentifierAddGrantRequest;
  };

  export class AddPolicyGrantError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddPolicyGrantError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type AssociateEnvironmentRoleRequest = {
    /** The ID of the Amazon DataZone domain in which the environment role is associated. */
    domainIdentifier: string;
    /** The ID of the Amazon DataZone environment. */
    environmentIdentifier: string;
    /** The ARN of the environment role. */
    environmentRoleArn: string;
  };

  export class AssociateEnvironmentRoleError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateEnvironmentRoleError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type AssociateGovernedTermsRequest = {
    /** The ID of the domain where governed terms are to be associated with an asset. */
    domainIdentifier: string;
    /** The ID of the asset with which you want to associate a governed term. */
    entityIdentifier: string;
    /** The type of the asset with which you want to associate a governed term. */
    entityType: EntityTypeAsset;
    body?: V2DomainsEntitiesEntityIdentifierAssociateGovernedTermsRequest;
  };

  export class AssociateGovernedTermsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateGovernedTermsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type BatchGetAttributesMetadataRequest = {
    /** The domain ID where you want to get the attribute metadata. */
    domainIdentifier: string;
    /** The entity type for which you want to get attribute metadata. */
    entityType: EntityTypeAssetListing;
    /** The entity ID for which you want to get attribute metadata. */
    entityIdentifier: string;
    /** The attribute identifier. */
    attributeIdentifier: string[];
    /** The entity revision for which you want to get attribute metadata. */
    entityRevision?: string;
  };

  export class BatchGetAttributesMetadataError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetAttributesMetadataError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type BatchPutAttributesMetadataRequest = {
    /** The domain ID where you want to write the attribute metadata. */
    domainIdentifier: string;
    /** The entity type for which you want to write the attribute metadata. */
    entityType: EntityTypeAssetListing;
    /** The entity ID for which you want to write the attribute metadata. */
    entityIdentifier: string;
    body?: V2DomainsEntitiesEntityIdentifierAttributesMetadataRequest;
  };

  export class BatchPutAttributesMetadataError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchPutAttributesMetadataError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type CancelMetadataGenerationRunRequest = {
    /**
     * The ID of the Amazon DataZone domain in which the metadata generation run is to be cancelled.
     */
    domainIdentifier: string;
    /** The ID of the metadata generation run. */
    identifier: string;
  };

  export class CancelMetadataGenerationRunError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelMetadataGenerationRunError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type CancelSubscriptionRequest = {
    /**
     * The unique identifier of the Amazon DataZone domain where the subscription request is being
     * cancelled.
     */
    domainIdentifier: string;
    /** The unique identifier of the subscription that is being cancelled. */
    identifier: string;
  };

  export class CancelSubscriptionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelSubscriptionError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type CreateProjectMembershipRequest = {
    /** The ID of the Amazon DataZone domain in which project membership is created. */
    domainIdentifier: string;
    /** The ID of the project for which this project membership was created. */
    projectIdentifier: string;
    body?: V2DomainsProjectsCreateMembershipRequest;
  };

  export class CreateProjectMembershipError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateProjectMembershipError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type DeleteProjectMembershipRequest = {
    /** The ID of the Amazon DataZone domain where project membership is deleted. */
    domainIdentifier: string;
    /** The ID of the Amazon DataZone project the membership to which is deleted. */
    projectIdentifier: string;
    body?: V2DomainsProjectsDeleteMembershipRequest;
  };

  export class DeleteProjectMembershipError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteProjectMembershipError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type DisassociateEnvironmentRoleRequest = {
    /** The ID of the Amazon DataZone domain in which an environment role is disassociated. */
    domainIdentifier: string;
    /** The ID of the environment. */
    environmentIdentifier: string;
    /** The ARN of the environment role. */
    environmentRoleArn: string;
  };

  export class DisassociateEnvironmentRoleError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateEnvironmentRoleError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type DisassociateGovernedTermsRequest = {
    /** The ID of the domain where you want to disassociate restricted terms from an asset. */
    domainIdentifier: string;
    /** The ID of an asset from which you want to disassociate restricted terms. */
    entityIdentifier: string;
    /** The type of the asset from which you want to disassociate restricted terms. */
    entityType: EntityTypeAsset;
    body?: V2DomainsEntitiesEntityIdentifierDisassociateGovernedTermsRequest;
  };

  export class DisassociateGovernedTermsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateGovernedTermsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type GetDataSourceRunRequest = {
    /** The ID of the domain in which this data source run was performed. */
    domainIdentifier: string;
    /** The ID of the data source run. */
    identifier: string;
  };

  export class GetDataSourceRunError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDataSourceRunError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type GetEnvironmentCredentialsRequest = {
    /** The ID of the Amazon DataZone domain in which this environment and its credentials exist. */
    domainIdentifier: string;
    /** The ID of the environment whose credentials this operation gets. */
    environmentIdentifier: string;
  };

  export class GetEnvironmentCredentialsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEnvironmentCredentialsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type GetIamPortalLoginUrlRequest = {
    /** the ID of the Amazon DataZone domain the data portal of which you want to get. */
    domainIdentifier: string;
  };

  export class GetIamPortalLoginUrlError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetIamPortalLoginUrlError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type GetJobRunRequest = {
    /** The ID of the domain. */
    domainIdentifier: string;
    /** The ID of the job run. */
    identifier: string;
  };

  export class GetJobRunError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetJobRunError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type GetNotebookExportRequest = {
    /**
     * The identifier of the Amazon SageMaker Unified Studio domain in which the notebook export
     * exists.
     */
    domainIdentifier: string;
    /** The identifier of the notebook export. */
    identifier: string;
  };

  export class GetNotebookExportError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetNotebookExportError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type ListAccountsInAccountPoolRequest = {
    /**
     * The ID of the domain in which the accounts in the specified account pool are to be listed.
     */
    domainIdentifier: string;
    /** The ID of the account pool whose accounts are to be listed. */
    identifier: string;
    /**
     * When the number of accounts is greater than the default value for the MaxResults parameter,
     * or if you explicitly specify a value for MaxResults that is less than the number of accounts,
     * the response includes a pagination token named NextToken. You can specify this NextToken
     * value in a subsequent call to ListAccountsInAccountPool to list the next set of accounts.
     */
    nextToken?: string;
    /**
     * The maximum number of accounts to return in a single call to ListAccountsInAccountPool. When
     * the number of accounts to be listed is greater than the value of MaxResults, the response
     * contains a NextToken value that you can use in a subsequent call to ListAccountsInAccountPool
     * to list the next set of accounts.
     */
    maxResults?: number;
  };

  export class ListAccountsInAccountPoolError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAccountsInAccountPoolError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type ListDataSourceRunActivitiesRequest = {
    /** The identifier of the Amazon DataZone domain in which to list data source run activities. */
    domainIdentifier: string;
    /** The identifier of the data source run. */
    identifier: string;
    /** The status of the data source run. */
    status?: StatusListDataSourceRunActivities;
    /**
     * When the number of activities is greater than the default value for the MaxResults parameter,
     * or if you explicitly specify a value for MaxResults that is less than the number of
     * activities, the response includes a pagination token named NextToken. You can specify this
     * NextToken value in a subsequent call to ListDataSourceRunActivities to list the next set of
     * activities.
     */
    nextToken?: string;
    /**
     * The maximum number of activities to return in a single call to ListDataSourceRunActivities.
     * When the number of activities to be listed is greater than the value of MaxResults, the
     * response contains a NextToken value that you can use in a subsequent call to
     * ListDataSourceRunActivities to list the next set of activities.
     */
    maxResults?: number;
  };

  export class ListDataSourceRunActivitiesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDataSourceRunActivitiesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type ListEntityOwnersRequest = {
    /** The ID of the domain where you want to list entity owners. */
    domainIdentifier: string;
    /** The type of the entity that you want to list. */
    entityType: EntityTypeAmazonDataZoneOperationsApi;
    /** The ID of the entity that you want to list. */
    entityIdentifier: string;
    /**
     * The maximum number of entities to return in a single call to ListEntityOwners. When the
     * number of entities to be listed is greater than the value of MaxResults, the response
     * contains a NextToken value that you can use in a subsequent call to ListEntityOwners to list
     * the next set of entities.
     */
    maxResults?: number;
    /**
     * When the number of entities is greater than the default value for the MaxResults parameter,
     * or if you explicitly specify a value for MaxResults that is less than the number of entities,
     * the response includes a pagination token named NextToken. You can specify this NextToken
     * value in a subsequent call to ListEntityOwners to list the next set of entities.
     */
    nextToken?: string;
  };

  export class ListEntityOwnersError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEntityOwnersError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type ListLineageNodeHistoryRequest = {
    /**
     * The ID of the domain where you want to list the history of the specified data lineage node.
     */
    domainIdentifier: string;
    /** The ID of the data lineage node whose history you want to list. */
    identifier: string;
    /**
     * The maximum number of history items to return in a single call to ListLineageNodeHistory.
     * When the number of memberships to be listed is greater than the value of MaxResults, the
     * response contains a NextToken value that you can use in a subsequent call to
     * ListLineageNodeHistory to list the next set of items.
     */
    maxResults?: number;
    /**
     * When the number of history items is greater than the default value for the MaxResults
     * parameter, or if you explicitly specify a value for MaxResults that is less than the number
     * of items, the response includes a pagination token named NextToken. You can specify this
     * NextToken value in a subsequent call to ListLineageNodeHistory to list the next set of items.
     */
    nextToken?: string;
    /**
     * The direction of the data lineage node refers to the lineage node having neighbors in that
     * direction. For example, if direction is UPSTREAM, the ListLineageNodeHistory API responds
     * with historical versions with upstream neighbors only.
     */
    direction?: Direction;
    /**
     * Specifies whether the action is to return data lineage node history from the time after the
     * event timestamp.
     */
    timestampGte?: string;
    /**
     * Specifies whether the action is to return data lineage node history from the time prior of
     * the event timestamp.
     */
    timestampLte?: string;
    /** The order by which you want data lineage node history to be sorted. */
    sortOrder?: SortOrder;
  };

  export class ListLineageNodeHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListLineageNodeHistoryError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type ListNotificationsRequest = {
    /** The identifier of the Amazon DataZone domain. */
    domainIdentifier: string;
    /** The type of notifications. */
    type: TypeListNotifications;
    /** The time after which you want to list notifications. */
    afterTimestamp?: string;
    /** The time before which you want to list notifications. */
    beforeTimestamp?: string;
    /** The subjects of notifications. */
    subjects?: string[];
    /** The task status of notifications. */
    taskStatus?: TaskStatus;
    /**
     * The maximum number of notifications to return in a single call to ListNotifications. When the
     * number of notifications to be listed is greater than the value of MaxResults, the response
     * contains a NextToken value that you can use in a subsequent call to ListNotifications to list
     * the next set of notifications.
     */
    maxResults?: number;
    /**
     * When the number of notifications is greater than the default value for the MaxResults
     * parameter, or if you explicitly specify a value for MaxResults that is less than the number
     * of notifications, the response includes a pagination token named NextToken. You can specify
     * this NextToken value in a subsequent call to ListNotifications to list the next set of
     * notifications.
     */
    nextToken?: string;
  };

  export class ListNotificationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListNotificationsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type ListPolicyGrantsRequest = {
    /** The ID of the domain where you want to list policy grants. */
    domainIdentifier: string;
    /** The type of entity for which you want to list policy grants. */
    entityType: EntityTypeEnvironmentblueprintconfiguration;
    /** The ID of the entity for which you want to list policy grants. */
    entityIdentifier: string;
    /** The type of policy that you want to list. */
    policyType: PolicyTypeListPolicyGrants;
    /**
     * The maximum number of grants to return in a single call to ListPolicyGrants. When the number
     * of grants to be listed is greater than the value of MaxResults, the response contains a
     * NextToken value that you can use in a subsequent call to ListPolicyGrants to list the next
     * set of grants.
     */
    maxResults?: number;
    /**
     * When the number of grants is greater than the default value for the MaxResults parameter, or
     * if you explicitly specify a value for MaxResults that is less than the number of grants, the
     * response includes a pagination token named NextToken. You can specify this NextToken value in
     * a subsequent call to ListPolicyGrants to list the next set of grants.
     */
    nextToken?: string;
  };

  export class ListPolicyGrantsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPolicyGrantsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type ListProjectMembershipsRequest = {
    /**
     * The identifier of the Amazon DataZone domain in which you want to list project memberships.
     */
    domainIdentifier: string;
    /** The identifier of the project whose memberships you want to list. */
    projectIdentifier: string;
    /** The method by which you want to sort the project memberships. */
    sortBy?: SortBy;
    /** The sort order of the project memberships. */
    sortOrder?: SortOrder;
    /**
     * When the number of memberships is greater than the default value for the MaxResults
     * parameter, or if you explicitly specify a value for MaxResults that is less than the number
     * of memberships, the response includes a pagination token named NextToken. You can specify
     * this NextToken value in a subsequent call to ListProjectMemberships to list the next set of
     * memberships.
     */
    nextToken?: string;
    /**
     * The maximum number of memberships to return in a single call to ListProjectMemberships. When
     * the number of memberships to be listed is greater than the value of MaxResults, the response
     * contains a NextToken value that you can use in a subsequent call to ListProjectMemberships to
     * list the next set of memberships.
     */
    maxResults?: number;
  };

  export class ListProjectMembershipsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListProjectMembershipsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type ListRulesRequest = {
    /** The ID of the domain in which the rules are to be listed. */
    domainIdentifier: string;
    /** The target type of the rule. */
    targetType: TargetTypeListRules;
    /** The target ID of the rule. */
    targetIdentifier: string;
    /** The type of the rule. */
    ruleType?: RuleTypeListRules;
    /** The action of the rule. */
    ruleAction?: RuleAction;
    /** The IDs of projects in which rules are to be listed. */
    projectIds?: string[];
    /** The asset types of the rule. */
    assetTypes?: string[];
    /** The data product of the rule. */
    dataProduct?: boolean;
    /** Specifies whether to include cascading rules in the results. */
    includeCascaded?: boolean;
    /**
     * The maximum number of rules to return in a single call to ListRules. When the number of rules
     * to be listed is greater than the value of MaxResults, the response contains a NextToken value
     * that you can use in a subsequent call to ListRules to list the next set of rules.
     */
    maxResults?: number;
    /**
     * When the number of rules is greater than the default value for the MaxResults parameter, or
     * if you explicitly specify a value for MaxResults that is less than the number of rules, the
     * response includes a pagination token named NextToken. You can specify this NextToken value in
     * a subsequent call to ListRules to list the next set of rules.
     */
    nextToken?: string;
  };

  export class ListRulesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRulesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type QueryGraphRequest = {
    /** The identifier of the Amazon DataZone domain. */
    domainIdentifier: string;
    /**
     * The maximum number of entities to return in a single call to QueryGraph. When the number of
     * entities to be listed is greater than the value of MaxResults, the response contains a
     * NextToken value that you can use in a subsequent call to QueryGraph to list the next set of
     * entities.
     */
    maxResults?: number;
    /**
     * When the number of entities is greater than the default value for the MaxResults parameter,
     * or if you explicitly specify a value for MaxResults that is less than the number of entities,
     * the response includes a pagination token named NextToken. You can specify this NextToken
     * value in a subsequent call to QueryGraph to list the next set of entities.
     */
    nextToken?: string;
    body?: V2DomainsGraphQueryRequest;
  };

  export class QueryGraphError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<QueryGraphError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type RejectPredictionsRequest = {
    /** The identifier of the Amazon DataZone domain. */
    domainIdentifier: string;
    /** The identifier of the prediction. */
    identifier: string;
    /** The revision that is to be made to the asset. */
    revision?: string;
    body?: V2DomainsAssetsRejectPredictionsRequest;
  };

  export class RejectPredictionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RejectPredictionsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type RejectSubscriptionRequestRequest = {
    /**
     * The identifier of the Amazon DataZone domain in which the subscription request was rejected.
     */
    domainIdentifier: string;
    /** The identifier of the subscription request that was rejected. */
    identifier: string;
    body?: V2DomainsSubscriptionRequestsRejectRequest;
  };

  export class RejectSubscriptionRequestError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RejectSubscriptionRequestError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type RemoveEntityOwnerRequest = {
    /** The ID of the domain where you want to remove an owner from an entity. */
    domainIdentifier: string;
    /** The type of the entity from which you want to remove an owner. */
    entityType: EntityTypeAmazonDataZoneOperationsApi;
    /** The ID of the entity from which you want to remove an owner. */
    entityIdentifier: string;
    body?: V2DomainsEntitiesEntityIdentifierRemoveOwnerRequest;
  };

  export class RemoveEntityOwnerError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RemoveEntityOwnerError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type RemovePolicyGrantRequest = {
    /** The ID of the domain where you want to remove a policy grant. */
    domainIdentifier: string;
    /** The type of the entity from which you want to remove a policy grant. */
    entityType: EntityTypeEnvironmentblueprintconfiguration;
    /** The ID of the entity from which you want to remove a policy grant. */
    entityIdentifier: string;
    body?: V2DomainsPoliciesManagedEntityIdentifierRemoveGrantRequest;
  };

  export class RemovePolicyGrantError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RemovePolicyGrantError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type RevokeSubscriptionRequest = {
    /** The identifier of the Amazon DataZone domain where you want to revoke a subscription. */
    domainIdentifier: string;
    /** The identifier of the revoked subscription. */
    identifier: string;
    body?: V2DomainsSubscriptionsRevokeRequest;
  };

  export class RevokeSubscriptionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RevokeSubscriptionError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type SearchRequest = {
    /** The identifier of the Amazon DataZone domain. */
    domainIdentifier: string;
    body?: V2DomainsSearchRequest;
  };

  export class SearchError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type SearchGroupProfilesRequest = {
    /** The identifier of the Amazon DataZone domain in which you want to search group profiles. */
    domainIdentifier: string;
    body?: V2DomainsSearchGroupProfilesRequest;
  };

  export class SearchGroupProfilesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchGroupProfilesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type SearchTypesRequest = {
    /** The identifier of the Amazon DataZone domain in which to invoke the SearchTypes action. */
    domainIdentifier: string;
    body?: V2DomainsTypesSearchRequest;
  };

  export class SearchTypesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchTypesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type SearchUserProfilesRequest = {
    /** The identifier of the Amazon DataZone domain in which you want to search user profiles. */
    domainIdentifier: string;
    body?: V2DomainsSearchUserProfilesRequest;
  };

  export class SearchUserProfilesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchUserProfilesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type StartNotebookExportRequest = {
    /**
     * The identifier of the Amazon SageMaker Unified Studio domain in which to export the notebook.
     */
    domainIdentifier: string;
    body?: V2DomainsNotebookExportsRequest;
  };

  export class StartNotebookExportError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartNotebookExportError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type StartNotebookImportRequest = {
    /**
     * The identifier of the Amazon SageMaker Unified Studio domain in which to import the notebook.
     */
    domainIdentifier: string;
    body?: V2DomainsNotebookImportsRequest;
  };

  export class StartNotebookImportError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartNotebookImportError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type StartNotebookSyncRequest = {
    /**
     * The identifier of the Amazon SageMaker Unified Studio domain in which to sync the notebook.
     */
    domainIdentifier: string;
    body?: V2DomainsNotebookSyncsRequest;
  };

  export class StartNotebookSyncError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartNotebookSyncError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type StopNotebookRunRequest = {
    /**
     * The identifier of the Amazon SageMaker Unified Studio domain in which the notebook run is
     * stopped.
     */
    domainIdentifier: string;
    /** The identifier of the notebook run to stop. */
    identifier: string;
    body?: V2DomainsNotebookRunsStopRequest;
  };

  export class StopNotebookRunError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopNotebookRunError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type UpdateRootDomainUnitOwnerRequest = {
    /** The ID of the domain where the root domain unit owner is to be updated. */
    domainIdentifier: string;
    body?: V2DomainsRootDomainUnitOwnerRequest;
  };

  export class UpdateRootDomainUnitOwnerError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateRootDomainUnitOwnerError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type UpdateSubscriptionGrantStatusRequest = {
    /**
     * The identifier of the Amazon DataZone domain in which a subscription grant status is to be
     * updated.
     */
    domainIdentifier: string;
    /** The identifier of the subscription grant the status of which is to be updated. */
    identifier: string;
    /** The identifier of the asset the subscription grant status of which is to be updated. */
    assetIdentifier: string;
    body?: V2DomainsSubscriptionGrantsStatusAssetIdentifierRequest;
  };

  export class UpdateSubscriptionGrantStatusError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateSubscriptionGrantStatusError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }
}
