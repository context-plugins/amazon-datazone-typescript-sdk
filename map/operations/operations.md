<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 43 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-datazone`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### acceptPredictions

- **Signature**: `acceptPredictions(request: Operations.AcceptPredictionsRequest, options?: RequestOptions): ApiPromise<AcceptPredictionsOutput, Operations.AcceptPredictionsError>`
- **Wire**: `PUT /v2/domains/{domainIdentifier}/assets/{identifier}/accept-predictions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AcceptPredictionsOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Operations.AcceptPredictionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AcceptPredictionsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |
| `revision` | `query` | `string` | no |
| `body` | `body` | `V2DomainsAssetsAcceptPredictionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsAssetsAcceptPredictionsRequest` | `v2DomainsAssetsAcceptPredictionsRequestSchema` | `src/models/v2-domains-assets-accept-predictions-request.ts` |
| `AcceptPredictionsOutput` | `acceptPredictionsOutputSchema` | `src/models/accept-predictions-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### acceptSubscriptionRequest

- **Signature**: `acceptSubscriptionRequest(request: Operations.AcceptSubscriptionRequestRequest, options?: RequestOptions): ApiPromise<AcceptSubscriptionRequestOutput, Operations.AcceptSubscriptionRequestError>`
- **Wire**: `PUT /v2/domains/{domainIdentifier}/subscription-requests/{identifier}/accept`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AcceptSubscriptionRequestOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Operations.AcceptSubscriptionRequestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AcceptSubscriptionRequestRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsSubscriptionRequestsAcceptRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsSubscriptionRequestsAcceptRequest` | `v2DomainsSubscriptionRequestsAcceptRequestSchema` | `src/models/v2-domains-subscription-requests-accept-request.ts` |
| `AcceptSubscriptionRequestOutput` | `acceptSubscriptionRequestOutputSchema` | `src/models/accept-subscription-request-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### addEntityOwner

- **Signature**: `addEntityOwner(request: Operations.AddEntityOwnerRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.AddEntityOwnerError>`
- **Wire**: `POST /v2/domains/{domainIdentifier}/entities/{entityType}/{entityIdentifier}/addOwner`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Operations.AddEntityOwnerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AddEntityOwnerRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `entityType` | `path` | `EntityTypeAmazonDataZoneOperationsApi` | yes |
| `entityIdentifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsEntitiesEntityIdentifierAddOwnerRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EntityTypeAmazonDataZoneOperationsApi` | `entityTypeAmazonDataZoneOperationsApiSchema` | `src/models/entity-type-amazon-data-zone-operations-api.ts` |
| `V2DomainsEntitiesEntityIdentifierAddOwnerRequest` | `v2DomainsEntitiesEntityIdentifierAddOwnerRequestSchema` | `src/models/v2-domains-entities-entity-identifier-add-owner-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### addPolicyGrant

- **Signature**: `addPolicyGrant(request: Operations.AddPolicyGrantRequest, options?: RequestOptions): ApiPromise<AddPolicyGrantOutput, Operations.AddPolicyGrantError>`
- **Wire**: `POST /v2/domains/{domainIdentifier}/policies/managed/{entityType}/{entityIdentifier}/addGrant`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AddPolicyGrantOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Operations.AddPolicyGrantError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AddPolicyGrantRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `entityType` | `path` | `EntityTypeEnvironmentblueprintconfiguration` | yes |
| `entityIdentifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsPoliciesManagedEntityIdentifierAddGrantRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EntityTypeEnvironmentblueprintconfiguration` | `entityTypeEnvironmentblueprintconfigurationSchema` | `src/models/entity-type-environmentblueprintconfiguration.ts` |
| `V2DomainsPoliciesManagedEntityIdentifierAddGrantRequest` | `v2DomainsPoliciesManagedEntityIdentifierAddGrantRequestSchema` | `src/models/v2-domains-policies-managed-entity-identifier-add-grant-request.ts` |
| `AddPolicyGrantOutput` | `addPolicyGrantOutputSchema` | `src/models/add-policy-grant-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### associateEnvironmentRole

- **Signature**: `associateEnvironmentRole(request: Operations.AssociateEnvironmentRoleRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.AssociateEnvironmentRoleError>`
- **Wire**: `PUT /v2/domains/{domainIdentifier}/environments/{environmentIdentifier}/roles/{environmentRoleArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Operations.AssociateEnvironmentRoleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AssociateEnvironmentRoleRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `environmentIdentifier` | `path` | `string` | yes |
| `environmentRoleArn` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### associateGovernedTerms

- **Signature**: `associateGovernedTerms(request: Operations.AssociateGovernedTermsRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.AssociateGovernedTermsError>`
- **Wire**: `PATCH /v2/domains/{domainIdentifier}/entities/{entityType}/{entityIdentifier}/associate-governed-terms`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Operations.AssociateGovernedTermsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AssociateGovernedTermsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `entityIdentifier` | `path` | `string` | yes |
| `entityType` | `path` | `EntityTypeAsset` | yes |
| `body` | `body` | `V2DomainsEntitiesEntityIdentifierAssociateGovernedTermsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EntityTypeAsset` | `entityTypeAssetSchema` | `src/models/entity-type-asset.ts` |
| `V2DomainsEntitiesEntityIdentifierAssociateGovernedTermsRequest` | `v2DomainsEntitiesEntityIdentifierAssociateGovernedTermsRequestSchema` | `src/models/v2-domains-entities-entity-identifier-associate-governed-terms-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### batchGetAttributesMetadata

- **Signature**: `batchGetAttributesMetadata(request: Operations.BatchGetAttributesMetadataRequest, options?: RequestOptions): ApiPromise<BatchGetAttributesMetadataOutput, Operations.BatchGetAttributesMetadataError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/entities/{entityType}/{entityIdentifier}/attributes-metadata`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `BatchGetAttributesMetadataOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Operations.BatchGetAttributesMetadataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchGetAttributesMetadataRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `entityType` | `path` | `EntityTypeAssetListing` | yes |
| `entityIdentifier` | `path` | `string` | yes |
| `attributeIdentifier` | `query` | `string[]` | yes |
| `entityRevision` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EntityTypeAssetListing` | `entityTypeAssetListingSchema` | `src/models/entity-type-asset-listing.ts` |
| `BatchGetAttributesMetadataOutput` | `batchGetAttributesMetadataOutputSchema` | `src/models/batch-get-attributes-metadata-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### batchPutAttributesMetadata

- **Signature**: `batchPutAttributesMetadata(request: Operations.BatchPutAttributesMetadataRequest, options?: RequestOptions): ApiPromise<BatchPutAttributesMetadataOutput, Operations.BatchPutAttributesMetadataError>`
- **Wire**: `PUT /v2/domains/{domainIdentifier}/entities/{entityType}/{entityIdentifier}/attributes-metadata`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchPutAttributesMetadataOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Operations.BatchPutAttributesMetadataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchPutAttributesMetadataRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `entityType` | `path` | `EntityTypeAssetListing` | yes |
| `entityIdentifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsEntitiesEntityIdentifierAttributesMetadataRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EntityTypeAssetListing` | `entityTypeAssetListingSchema` | `src/models/entity-type-asset-listing.ts` |
| `V2DomainsEntitiesEntityIdentifierAttributesMetadataRequest` | `v2DomainsEntitiesEntityIdentifierAttributesMetadataRequestSchema` | `src/models/v2-domains-entities-entity-identifier-attributes-metadata-request.ts` |
| `BatchPutAttributesMetadataOutput` | `batchPutAttributesMetadataOutputSchema` | `src/models/batch-put-attributes-metadata-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### cancelMetadataGenerationRun

- **Signature**: `cancelMetadataGenerationRun(request: Operations.CancelMetadataGenerationRunRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.CancelMetadataGenerationRunError>`
- **Wire**: `POST /v2/domains/{domainIdentifier}/metadata-generation-runs/{identifier}/cancel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Operations.CancelMetadataGenerationRunError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CancelMetadataGenerationRunRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### cancelSubscription

- **Signature**: `cancelSubscription(request: Operations.CancelSubscriptionRequest, options?: RequestOptions): ApiPromise<CancelSubscriptionOutput, Operations.CancelSubscriptionError>`
- **Wire**: `PUT /v2/domains/{domainIdentifier}/subscriptions/{identifier}/cancel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CancelSubscriptionOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Operations.CancelSubscriptionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CancelSubscriptionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CancelSubscriptionOutput` | `cancelSubscriptionOutputSchema` | `src/models/cancel-subscription-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### createProjectMembership

- **Signature**: `createProjectMembership(request: Operations.CreateProjectMembershipRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.CreateProjectMembershipError>`
- **Wire**: `POST /v2/domains/{domainIdentifier}/projects/{projectIdentifier}/createMembership`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Operations.CreateProjectMembershipError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateProjectMembershipRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `projectIdentifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsProjectsCreateMembershipRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsProjectsCreateMembershipRequest` | `v2DomainsProjectsCreateMembershipRequestSchema` | `src/models/v2-domains-projects-create-membership-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteProjectMembership

- **Signature**: `deleteProjectMembership(request: Operations.DeleteProjectMembershipRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.DeleteProjectMembershipError>`
- **Wire**: `POST /v2/domains/{domainIdentifier}/projects/{projectIdentifier}/deleteMembership`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Operations.DeleteProjectMembershipError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteProjectMembershipRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `projectIdentifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsProjectsDeleteMembershipRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsProjectsDeleteMembershipRequest` | `v2DomainsProjectsDeleteMembershipRequestSchema` | `src/models/v2-domains-projects-delete-membership-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### disassociateEnvironmentRole

- **Signature**: `disassociateEnvironmentRole(request: Operations.DisassociateEnvironmentRoleRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.DisassociateEnvironmentRoleError>`
- **Wire**: `DELETE /v2/domains/{domainIdentifier}/environments/{environmentIdentifier}/roles/{environmentRoleArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Operations.DisassociateEnvironmentRoleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DisassociateEnvironmentRoleRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `environmentIdentifier` | `path` | `string` | yes |
| `environmentRoleArn` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### disassociateGovernedTerms

- **Signature**: `disassociateGovernedTerms(request: Operations.DisassociateGovernedTermsRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.DisassociateGovernedTermsError>`
- **Wire**: `PATCH /v2/domains/{domainIdentifier}/entities/{entityType}/{entityIdentifier}/disassociate-governed-terms`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Operations.DisassociateGovernedTermsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DisassociateGovernedTermsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `entityIdentifier` | `path` | `string` | yes |
| `entityType` | `path` | `EntityTypeAsset` | yes |
| `body` | `body` | `V2DomainsEntitiesEntityIdentifierDisassociateGovernedTermsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EntityTypeAsset` | `entityTypeAssetSchema` | `src/models/entity-type-asset.ts` |
| `V2DomainsEntitiesEntityIdentifierDisassociateGovernedTermsRequest` | `v2DomainsEntitiesEntityIdentifierDisassociateGovernedTermsRequestSchema` | `src/models/v2-domains-entities-entity-identifier-disassociate-governed-terms-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getDataSourceRun

- **Signature**: `getDataSourceRun(request: Operations.GetDataSourceRunRequest, options?: RequestOptions): ApiPromise<GetDataSourceRunOutput, Operations.GetDataSourceRunError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/data-source-runs/{identifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetDataSourceRunOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Operations.GetDataSourceRunError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetDataSourceRunRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetDataSourceRunOutput` | `getDataSourceRunOutputSchema` | `src/models/get-data-source-run-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getEnvironmentCredentials

- **Signature**: `getEnvironmentCredentials(request: Operations.GetEnvironmentCredentialsRequest, options?: RequestOptions): ApiPromise<GetEnvironmentCredentialsOutput, Operations.GetEnvironmentCredentialsError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/environments/{environmentIdentifier}/credentials`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetEnvironmentCredentialsOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Operations.GetEnvironmentCredentialsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetEnvironmentCredentialsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `environmentIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetEnvironmentCredentialsOutput` | `getEnvironmentCredentialsOutputSchema` | `src/models/get-environment-credentials-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getIamPortalLoginUrl

- **Signature**: `getIamPortalLoginUrl(request: Operations.GetIamPortalLoginUrlRequest, options?: RequestOptions): ApiPromise<GetIamPortalLoginUrlOutput, Operations.GetIamPortalLoginUrlError>`
- **Wire**: `POST /v2/domains/{domainIdentifier}/get-portal-login-url`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetIamPortalLoginUrlOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Operations.GetIamPortalLoginUrlError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetIamPortalLoginUrlRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetIamPortalLoginUrlOutput` | `getIamPortalLoginUrlOutputSchema` | `src/models/get-iam-portal-login-url-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getJobRun

- **Signature**: `getJobRun(request: Operations.GetJobRunRequest, options?: RequestOptions): ApiPromise<GetJobRunOutput, Operations.GetJobRunError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/jobRuns/{identifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetJobRunOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Operations.GetJobRunError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetJobRunRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetJobRunOutput` | `getJobRunOutputSchema` | `src/models/get-job-run-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getNotebookExport

- **Signature**: `getNotebookExport(request: Operations.GetNotebookExportRequest, options?: RequestOptions): ApiPromise<GetNotebookExportOutput, Operations.GetNotebookExportError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/notebook-exports/{identifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetNotebookExportOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Operations.GetNotebookExportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetNotebookExportRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetNotebookExportOutput` | `getNotebookExportOutputSchema` | `src/models/get-notebook-export-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listAccountsInAccountPool

- **Signature**: `listAccountsInAccountPool(request: Operations.ListAccountsInAccountPoolRequest, options?: RequestOptions): ApiPromise<ListAccountsInAccountPoolOutput, Operations.ListAccountsInAccountPoolError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/account-pools/{identifier}/accounts`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAccountsInAccountPoolOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Operations.ListAccountsInAccountPoolError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListAccountsInAccountPoolRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListAccountsInAccountPoolOutput` | `listAccountsInAccountPoolOutputSchema` | `src/models/list-accounts-in-account-pool-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listDataSourceRunActivities

- **Signature**: `listDataSourceRunActivities(request: Operations.ListDataSourceRunActivitiesRequest, options?: RequestOptions): ApiPromise<ListDataSourceRunActivitiesOutput, Operations.ListDataSourceRunActivitiesError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/data-source-runs/{identifier}/activities`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDataSourceRunActivitiesOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Operations.ListDataSourceRunActivitiesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListDataSourceRunActivitiesRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |
| `status` | `query` | `StatusListDataSourceRunActivities` | no |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusListDataSourceRunActivities` | `statusListDataSourceRunActivitiesSchema` | `src/models/status-list-data-source-run-activities.ts` |
| `ListDataSourceRunActivitiesOutput` | `listDataSourceRunActivitiesOutputSchema` | `src/models/list-data-source-run-activities-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listEntityOwners

- **Signature**: `listEntityOwners(request: Operations.ListEntityOwnersRequest, options?: RequestOptions): ApiPromise<ListEntityOwnersOutput, Operations.ListEntityOwnersError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/entities/{entityType}/{entityIdentifier}/owners`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListEntityOwnersOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Operations.ListEntityOwnersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListEntityOwnersRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `entityType` | `path` | `EntityTypeAmazonDataZoneOperationsApi` | yes |
| `entityIdentifier` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EntityTypeAmazonDataZoneOperationsApi` | `entityTypeAmazonDataZoneOperationsApiSchema` | `src/models/entity-type-amazon-data-zone-operations-api.ts` |
| `ListEntityOwnersOutput` | `listEntityOwnersOutputSchema` | `src/models/list-entity-owners-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listLineageNodeHistory

- **Signature**: `listLineageNodeHistory(request: Operations.ListLineageNodeHistoryRequest, options?: RequestOptions): ApiPromise<ListLineageNodeHistoryOutput, Operations.ListLineageNodeHistoryError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/lineage/nodes/{identifier}/history`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListLineageNodeHistoryOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Operations.ListLineageNodeHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListLineageNodeHistoryRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainIdentifier` | `path` | — | `string` | yes |
| `identifier` | `path` | — | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |
| `direction` | `query` | — | `Direction` | no |
| `timestampGte` | `query` | `timestampGTE` | `string` | no |
| `timestampLte` | `query` | `timestampLTE` | `string` | no |
| `sortOrder` | `query` | — | `SortOrder` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Direction` | `directionSchema` | `src/models/direction.ts` |
| `SortOrder` | `sortOrderSchema` | `src/models/sort-order.ts` |
| `ListLineageNodeHistoryOutput` | `listLineageNodeHistoryOutputSchema` | `src/models/list-lineage-node-history-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listNotifications

- **Signature**: `listNotifications(request: Operations.ListNotificationsRequest, options?: RequestOptions): ApiPromise<ListNotificationsOutput, Operations.ListNotificationsError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/notifications`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListNotificationsOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Operations.ListNotificationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListNotificationsRequest` (8):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `type` | `query` | `TypeListNotifications` | yes |
| `afterTimestamp` | `query` | `string` | no |
| `beforeTimestamp` | `query` | `string` | no |
| `subjects` | `query` | `string[]` | no |
| `taskStatus` | `query` | `TaskStatus` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TypeListNotifications` | `typeListNotificationsSchema` | `src/models/type-list-notifications.ts` |
| `TaskStatus` | `taskStatusSchema` | `src/models/task-status.ts` |
| `ListNotificationsOutput` | `listNotificationsOutputSchema` | `src/models/list-notifications-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listPolicyGrants

- **Signature**: `listPolicyGrants(request: Operations.ListPolicyGrantsRequest, options?: RequestOptions): ApiPromise<ListPolicyGrantsOutput, Operations.ListPolicyGrantsError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/policies/managed/{entityType}/{entityIdentifier}/grants`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPolicyGrantsOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Operations.ListPolicyGrantsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListPolicyGrantsRequest` (6):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `entityType` | `path` | `EntityTypeEnvironmentblueprintconfiguration` | yes |
| `entityIdentifier` | `path` | `string` | yes |
| `policyType` | `query` | `PolicyTypeListPolicyGrants` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EntityTypeEnvironmentblueprintconfiguration` | `entityTypeEnvironmentblueprintconfigurationSchema` | `src/models/entity-type-environmentblueprintconfiguration.ts` |
| `PolicyTypeListPolicyGrants` | `policyTypeListPolicyGrantsSchema` | `src/models/policy-type-list-policy-grants.ts` |
| `ListPolicyGrantsOutput` | `listPolicyGrantsOutputSchema` | `src/models/list-policy-grants-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listProjectMemberships

- **Signature**: `listProjectMemberships(request: Operations.ListProjectMembershipsRequest, options?: RequestOptions): ApiPromise<ListProjectMembershipsOutput, Operations.ListProjectMembershipsError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/projects/{projectIdentifier}/memberships`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListProjectMembershipsOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Operations.ListProjectMembershipsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListProjectMembershipsRequest` (6):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `projectIdentifier` | `path` | `string` | yes |
| `sortBy` | `query` | `SortBy` | no |
| `sortOrder` | `query` | `SortOrder` | no |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SortBy` | `sortBySchema` | `src/models/sort-by.ts` |
| `SortOrder` | `sortOrderSchema` | `src/models/sort-order.ts` |
| `ListProjectMembershipsOutput` | `listProjectMembershipsOutputSchema` | `src/models/list-project-memberships-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listRules

- **Signature**: `listRules(request: Operations.ListRulesRequest, options?: RequestOptions): ApiPromise<ListRulesOutput, Operations.ListRulesError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/list-rules/{targetType}/{targetIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListRulesOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Operations.ListRulesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListRulesRequest` (11):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `targetType` | `path` | `TargetTypeListRules` | yes |
| `targetIdentifier` | `path` | `string` | yes |
| `ruleType` | `query` | `RuleTypeListRules` | no |
| `ruleAction` | `query` | `RuleAction` | no |
| `projectIds` | `query` | `string[]` | no |
| `assetTypes` | `query` | `string[]` | no |
| `dataProduct` | `query` | `boolean` | no |
| `includeCascaded` | `query` | `boolean` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TargetTypeListRules` | `targetTypeListRulesSchema` | `src/models/target-type-list-rules.ts` |
| `RuleTypeListRules` | `ruleTypeListRulesSchema` | `src/models/rule-type-list-rules.ts` |
| `RuleAction` | `ruleActionSchema` | `src/models/rule-action.ts` |
| `ListRulesOutput` | `listRulesOutputSchema` | `src/models/list-rules-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### queryGraph

- **Signature**: `queryGraph(request: Operations.QueryGraphRequest, options?: RequestOptions): ApiPromise<QueryGraphOutput, Operations.QueryGraphError>`
- **Wire**: `POST /v2/domains/{domainIdentifier}/graph/query`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `QueryGraphOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Operations.QueryGraphError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.QueryGraphRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `body` | `body` | `V2DomainsGraphQueryRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsGraphQueryRequest` | `v2DomainsGraphQueryRequestSchema` | `src/models/v2-domains-graph-query-request.ts` |
| `QueryGraphOutput` | `queryGraphOutputSchema` | `src/models/query-graph-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### rejectPredictions

- **Signature**: `rejectPredictions(request: Operations.RejectPredictionsRequest, options?: RequestOptions): ApiPromise<RejectPredictionsOutput, Operations.RejectPredictionsError>`
- **Wire**: `PUT /v2/domains/{domainIdentifier}/assets/{identifier}/reject-predictions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RejectPredictionsOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Operations.RejectPredictionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RejectPredictionsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |
| `revision` | `query` | `string` | no |
| `body` | `body` | `V2DomainsAssetsRejectPredictionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsAssetsRejectPredictionsRequest` | `v2DomainsAssetsRejectPredictionsRequestSchema` | `src/models/v2-domains-assets-reject-predictions-request.ts` |
| `RejectPredictionsOutput` | `rejectPredictionsOutputSchema` | `src/models/reject-predictions-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### rejectSubscriptionRequest

- **Signature**: `rejectSubscriptionRequest(request: Operations.RejectSubscriptionRequestRequest, options?: RequestOptions): ApiPromise<RejectSubscriptionRequestOutput, Operations.RejectSubscriptionRequestError>`
- **Wire**: `PUT /v2/domains/{domainIdentifier}/subscription-requests/{identifier}/reject`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RejectSubscriptionRequestOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Operations.RejectSubscriptionRequestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RejectSubscriptionRequestRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsSubscriptionRequestsRejectRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsSubscriptionRequestsRejectRequest` | `v2DomainsSubscriptionRequestsRejectRequestSchema` | `src/models/v2-domains-subscription-requests-reject-request.ts` |
| `RejectSubscriptionRequestOutput` | `rejectSubscriptionRequestOutputSchema` | `src/models/reject-subscription-request-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### removeEntityOwner

- **Signature**: `removeEntityOwner(request: Operations.RemoveEntityOwnerRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.RemoveEntityOwnerError>`
- **Wire**: `POST /v2/domains/{domainIdentifier}/entities/{entityType}/{entityIdentifier}/removeOwner`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Operations.RemoveEntityOwnerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RemoveEntityOwnerRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `entityType` | `path` | `EntityTypeAmazonDataZoneOperationsApi` | yes |
| `entityIdentifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsEntitiesEntityIdentifierRemoveOwnerRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EntityTypeAmazonDataZoneOperationsApi` | `entityTypeAmazonDataZoneOperationsApiSchema` | `src/models/entity-type-amazon-data-zone-operations-api.ts` |
| `V2DomainsEntitiesEntityIdentifierRemoveOwnerRequest` | `v2DomainsEntitiesEntityIdentifierRemoveOwnerRequestSchema` | `src/models/v2-domains-entities-entity-identifier-remove-owner-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### removePolicyGrant

- **Signature**: `removePolicyGrant(request: Operations.RemovePolicyGrantRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.RemovePolicyGrantError>`
- **Wire**: `POST /v2/domains/{domainIdentifier}/policies/managed/{entityType}/{entityIdentifier}/removeGrant`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Operations.RemovePolicyGrantError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RemovePolicyGrantRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `entityType` | `path` | `EntityTypeEnvironmentblueprintconfiguration` | yes |
| `entityIdentifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsPoliciesManagedEntityIdentifierRemoveGrantRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EntityTypeEnvironmentblueprintconfiguration` | `entityTypeEnvironmentblueprintconfigurationSchema` | `src/models/entity-type-environmentblueprintconfiguration.ts` |
| `V2DomainsPoliciesManagedEntityIdentifierRemoveGrantRequest` | `v2DomainsPoliciesManagedEntityIdentifierRemoveGrantRequestSchema` | `src/models/v2-domains-policies-managed-entity-identifier-remove-grant-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### revokeSubscription

- **Signature**: `revokeSubscription(request: Operations.RevokeSubscriptionRequest, options?: RequestOptions): ApiPromise<RevokeSubscriptionOutput, Operations.RevokeSubscriptionError>`
- **Wire**: `PUT /v2/domains/{domainIdentifier}/subscriptions/{identifier}/revoke`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RevokeSubscriptionOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Operations.RevokeSubscriptionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RevokeSubscriptionRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsSubscriptionsRevokeRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsSubscriptionsRevokeRequest` | `v2DomainsSubscriptionsRevokeRequestSchema` | `src/models/v2-domains-subscriptions-revoke-request.ts` |
| `RevokeSubscriptionOutput` | `revokeSubscriptionOutputSchema` | `src/models/revoke-subscription-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### search

- **Signature**: `search(request: Operations.SearchRequest, options?: RequestOptions): ApiPromise<SearchOutput, Operations.SearchError>`
- **Wire**: `POST /v2/domains/{domainIdentifier}/search`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Operations.SearchError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SearchRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsSearchRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsSearchRequest` | `v2DomainsSearchRequestSchema` | `src/models/v2-domains-search-request.ts` |
| `SearchOutput` | `searchOutputSchema` | `src/models/search-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### searchGroupProfiles

- **Signature**: `searchGroupProfiles(request: Operations.SearchGroupProfilesRequest, options?: RequestOptions): ApiPromise<SearchGroupProfilesOutput, Operations.SearchGroupProfilesError>`
- **Wire**: `POST /v2/domains/{domainIdentifier}/search-group-profiles`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchGroupProfilesOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Operations.SearchGroupProfilesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SearchGroupProfilesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsSearchGroupProfilesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsSearchGroupProfilesRequest` | `v2DomainsSearchGroupProfilesRequestSchema` | `src/models/v2-domains-search-group-profiles-request.ts` |
| `SearchGroupProfilesOutput` | `searchGroupProfilesOutputSchema` | `src/models/search-group-profiles-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### searchTypes

- **Signature**: `searchTypes(request: Operations.SearchTypesRequest, options?: RequestOptions): ApiPromise<SearchTypesOutput, Operations.SearchTypesError>`
- **Wire**: `POST /v2/domains/{domainIdentifier}/types-search`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchTypesOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Operations.SearchTypesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SearchTypesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsTypesSearchRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsTypesSearchRequest` | `v2DomainsTypesSearchRequestSchema` | `src/models/v2-domains-types-search-request.ts` |
| `SearchTypesOutput` | `searchTypesOutputSchema` | `src/models/search-types-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### searchUserProfiles

- **Signature**: `searchUserProfiles(request: Operations.SearchUserProfilesRequest, options?: RequestOptions): ApiPromise<SearchUserProfilesOutput, Operations.SearchUserProfilesError>`
- **Wire**: `POST /v2/domains/{domainIdentifier}/search-user-profiles`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchUserProfilesOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Operations.SearchUserProfilesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SearchUserProfilesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsSearchUserProfilesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsSearchUserProfilesRequest` | `v2DomainsSearchUserProfilesRequestSchema` | `src/models/v2-domains-search-user-profiles-request.ts` |
| `SearchUserProfilesOutput` | `searchUserProfilesOutputSchema` | `src/models/search-user-profiles-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### startNotebookExport

- **Signature**: `startNotebookExport(request: Operations.StartNotebookExportRequest, options?: RequestOptions): ApiPromise<StartNotebookExportOutput, Operations.StartNotebookExportError>`
- **Wire**: `POST /v2/domains/{domainIdentifier}/notebook-exports`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartNotebookExportOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Operations.StartNotebookExportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartNotebookExportRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsNotebookExportsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsNotebookExportsRequest` | `v2DomainsNotebookExportsRequestSchema` | `src/models/v2-domains-notebook-exports-request.ts` |
| `StartNotebookExportOutput` | `startNotebookExportOutputSchema` | `src/models/start-notebook-export-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### startNotebookImport

- **Signature**: `startNotebookImport(request: Operations.StartNotebookImportRequest, options?: RequestOptions): ApiPromise<StartNotebookImportOutput, Operations.StartNotebookImportError>`
- **Wire**: `POST /v2/domains/{domainIdentifier}/notebook-imports`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartNotebookImportOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Operations.StartNotebookImportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartNotebookImportRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsNotebookImportsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsNotebookImportsRequest` | `v2DomainsNotebookImportsRequestSchema` | `src/models/v2-domains-notebook-imports-request.ts` |
| `StartNotebookImportOutput` | `startNotebookImportOutputSchema` | `src/models/start-notebook-import-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### startNotebookSync

- **Signature**: `startNotebookSync(request: Operations.StartNotebookSyncRequest, options?: RequestOptions): ApiPromise<StartNotebookSyncOutput, Operations.StartNotebookSyncError>`
- **Wire**: `POST /v2/domains/{domainIdentifier}/notebook-syncs`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartNotebookSyncOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Operations.StartNotebookSyncError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartNotebookSyncRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsNotebookSyncsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsNotebookSyncsRequest` | `v2DomainsNotebookSyncsRequestSchema` | `src/models/v2-domains-notebook-syncs-request.ts` |
| `StartNotebookSyncOutput` | `startNotebookSyncOutputSchema` | `src/models/start-notebook-sync-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### stopNotebookRun

- **Signature**: `stopNotebookRun(request: Operations.StopNotebookRunRequest, options?: RequestOptions): ApiPromise<StopNotebookRunOutput, Operations.StopNotebookRunError>`
- **Wire**: `PUT /v2/domains/{domainIdentifier}/notebook-runs/{identifier}/stop`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StopNotebookRunOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Operations.StopNotebookRunError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StopNotebookRunRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsNotebookRunsStopRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsNotebookRunsStopRequest` | `v2DomainsNotebookRunsStopRequestSchema` | `src/models/v2-domains-notebook-runs-stop-request.ts` |
| `StopNotebookRunOutput` | `stopNotebookRunOutputSchema` | `src/models/stop-notebook-run-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateRootDomainUnitOwner

- **Signature**: `updateRootDomainUnitOwner(request: Operations.UpdateRootDomainUnitOwnerRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.UpdateRootDomainUnitOwnerError>`
- **Wire**: `PATCH /v2/domains/{domainIdentifier}/root-domain-unit-owner`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Operations.UpdateRootDomainUnitOwnerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateRootDomainUnitOwnerRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsRootDomainUnitOwnerRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsRootDomainUnitOwnerRequest` | `v2DomainsRootDomainUnitOwnerRequestSchema` | `src/models/v2-domains-root-domain-unit-owner-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateSubscriptionGrantStatus

- **Signature**: `updateSubscriptionGrantStatus(request: Operations.UpdateSubscriptionGrantStatusRequest, options?: RequestOptions): ApiPromise<UpdateSubscriptionGrantStatusOutput, Operations.UpdateSubscriptionGrantStatusError>`
- **Wire**: `PATCH /v2/domains/{domainIdentifier}/subscription-grants/{identifier}/status/{assetIdentifier}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateSubscriptionGrantStatusOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Operations.UpdateSubscriptionGrantStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateSubscriptionGrantStatusRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |
| `assetIdentifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsSubscriptionGrantsStatusAssetIdentifierRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsSubscriptionGrantsStatusAssetIdentifierRequest` | `v2DomainsSubscriptionGrantsStatusAssetIdentifierRequestSchema` | `src/models/v2-domains-subscription-grants-status-asset-identifier-request.ts` |
| `UpdateSubscriptionGrantStatusOutput` | `updateSubscriptionGrantStatusOutputSchema` | `src/models/update-subscription-grant-status-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

