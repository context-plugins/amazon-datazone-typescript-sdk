<!-- Generated file — do not edit; regenerated with the SDK. -->

# SubscriptionRequests — operations

Accessor: `client.subscriptionRequests` · Source: `src/resources/subscription-requests.ts` · 5 operations · Request and error types: namespace `SubscriptionRequests`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-datazone`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createSubscriptionRequest

- **Signature**: `createSubscriptionRequest(request: SubscriptionRequests.CreateSubscriptionRequestRequest, options?: RequestOptions): ApiPromise<CreateSubscriptionRequestOutput, SubscriptionRequests.CreateSubscriptionRequestError>`
- **Wire**: `POST /v2/domains/{domainIdentifier}/subscription-requests`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateSubscriptionRequestOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `SubscriptionRequests.CreateSubscriptionRequestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SubscriptionRequests.CreateSubscriptionRequestRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsSubscriptionRequestsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsSubscriptionRequestsRequest` | `v2DomainsSubscriptionRequestsRequestSchema` | `src/models/v2-domains-subscription-requests-request.ts` |
| `CreateSubscriptionRequestOutput` | `createSubscriptionRequestOutputSchema` | `src/models/create-subscription-request-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteSubscriptionRequest

- **Signature**: `deleteSubscriptionRequest(request: SubscriptionRequests.DeleteSubscriptionRequestRequest, options?: RequestOptions): ApiPromise<string, SubscriptionRequests.DeleteSubscriptionRequestError>`
- **Wire**: `DELETE /v2/domains/{domainIdentifier}/subscription-requests/{identifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `SubscriptionRequests.DeleteSubscriptionRequestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SubscriptionRequests.DeleteSubscriptionRequestRequest` (2):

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

### getSubscriptionRequestDetails

- **Signature**: `getSubscriptionRequestDetails(request: SubscriptionRequests.GetSubscriptionRequestDetailsRequest, options?: RequestOptions): ApiPromise<GetSubscriptionRequestDetailsOutput, SubscriptionRequests.GetSubscriptionRequestDetailsError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/subscription-requests/{identifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSubscriptionRequestDetailsOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `SubscriptionRequests.GetSubscriptionRequestDetailsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SubscriptionRequests.GetSubscriptionRequestDetailsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSubscriptionRequestDetailsOutput` | `getSubscriptionRequestDetailsOutputSchema` | `src/models/get-subscription-request-details-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listSubscriptionRequests

- **Signature**: `listSubscriptionRequests(request: SubscriptionRequests.ListSubscriptionRequestsRequest, options?: RequestOptions): ApiPromise<ListSubscriptionRequestsOutput, SubscriptionRequests.ListSubscriptionRequestsError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/subscription-requests`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListSubscriptionRequestsOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `SubscriptionRequests.ListSubscriptionRequestsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SubscriptionRequests.ListSubscriptionRequestsRequest` (12):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `status` | `query` | `StatusListSubscriptionRequests` | no |
| `subscribedListingId` | `query` | `string` | no |
| `owningProjectId` | `query` | `string` | no |
| `owningIamPrincipalArn` | `query` | `string` | no |
| `approverProjectId` | `query` | `string` | no |
| `owningUserId` | `query` | `string` | no |
| `owningGroupId` | `query` | `string` | no |
| `sortBy` | `query` | `SortByAmazonDataZoneNotebooksApi` | no |
| `sortOrder` | `query` | `SortOrder` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusListSubscriptionRequests` | `statusListSubscriptionRequestsSchema` | `src/models/status-list-subscription-requests.ts` |
| `SortByAmazonDataZoneNotebooksApi` | `sortByAmazonDataZoneNotebooksApiSchema` | `src/models/sort-by-amazon-data-zone-notebooks-api.ts` |
| `SortOrder` | `sortOrderSchema` | `src/models/sort-order.ts` |
| `ListSubscriptionRequestsOutput` | `listSubscriptionRequestsOutputSchema` | `src/models/list-subscription-requests-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateSubscriptionRequest

- **Signature**: `updateSubscriptionRequest(request: SubscriptionRequests.UpdateSubscriptionRequestRequest, options?: RequestOptions): ApiPromise<UpdateSubscriptionRequestOutput, SubscriptionRequests.UpdateSubscriptionRequestError>`
- **Wire**: `PATCH /v2/domains/{domainIdentifier}/subscription-requests/{identifier}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateSubscriptionRequestOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `SubscriptionRequests.UpdateSubscriptionRequestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SubscriptionRequests.UpdateSubscriptionRequestRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsSubscriptionRequestsRequestUpdateSubscriptionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsSubscriptionRequestsRequestUpdateSubscriptionRequest` | `v2DomainsSubscriptionRequestsRequestUpdateSubscriptionRequestSchema` | `src/models/v2-domains-subscription-requests-request-update-subscription-request.ts` |
| `UpdateSubscriptionRequestOutput` | `updateSubscriptionRequestOutputSchema` | `src/models/update-subscription-request-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

