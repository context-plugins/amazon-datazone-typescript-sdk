<!-- Generated file — do not edit; regenerated with the SDK. -->

# Subscriptions — operations

Accessor: `client.subscriptions` · Source: `src/resources/subscriptions.ts` · 4 operations · Request and error types: namespace `Subscriptions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-datazone`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createSubscriptionRequest2

- **Signature**: `createSubscriptionRequest2(request: Subscriptions.CreateSubscriptionRequest2Request, options?: RequestOptions): ApiPromise<CreateSubscriptionRequestOutput, Subscriptions.CreateSubscriptionRequest2Error>`
- **Wire**: `POST /v2/domains/{domainIdentifier}/subscription-requests`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateSubscriptionRequestOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Subscriptions.CreateSubscriptionRequest2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Subscriptions.CreateSubscriptionRequest2Request` (2):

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

### getSubscription

- **Signature**: `getSubscription(request: Subscriptions.GetSubscriptionRequest, options?: RequestOptions): ApiPromise<GetSubscriptionOutput, Subscriptions.GetSubscriptionError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/subscriptions/{identifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSubscriptionOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Subscriptions.GetSubscriptionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Subscriptions.GetSubscriptionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSubscriptionOutput` | `getSubscriptionOutputSchema` | `src/models/get-subscription-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listSubscriptionRequests2

- **Signature**: `listSubscriptionRequests2(request: Subscriptions.ListSubscriptionRequests2Request, options?: RequestOptions): ApiPromise<ListSubscriptionRequestsOutput, Subscriptions.ListSubscriptionRequests2Error>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/subscription-requests`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListSubscriptionRequestsOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Subscriptions.ListSubscriptionRequests2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Subscriptions.ListSubscriptionRequests2Request` (12):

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

### listSubscriptions

- **Signature**: `listSubscriptions(request: Subscriptions.ListSubscriptionsRequest, options?: RequestOptions): ApiPromise<ListSubscriptionsOutput, Subscriptions.ListSubscriptionsError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/subscriptions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListSubscriptionsOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Subscriptions.ListSubscriptionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Subscriptions.ListSubscriptionsRequest` (13):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `subscriptionRequestIdentifier` | `query` | `string` | no |
| `status` | `query` | `StatusListSubscriptions` | no |
| `subscribedListingId` | `query` | `string` | no |
| `owningProjectId` | `query` | `string` | no |
| `owningIamPrincipalArn` | `query` | `string` | no |
| `owningUserId` | `query` | `string` | no |
| `owningGroupId` | `query` | `string` | no |
| `approverProjectId` | `query` | `string` | no |
| `sortBy` | `query` | `SortByAmazonDataZoneNotebooksApi` | no |
| `sortOrder` | `query` | `SortOrder` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusListSubscriptions` | `statusListSubscriptionsSchema` | `src/models/status-list-subscriptions.ts` |
| `SortByAmazonDataZoneNotebooksApi` | `sortByAmazonDataZoneNotebooksApiSchema` | `src/models/sort-by-amazon-data-zone-notebooks-api.ts` |
| `SortOrder` | `sortOrderSchema` | `src/models/sort-order.ts` |
| `ListSubscriptionsOutput` | `listSubscriptionsOutputSchema` | `src/models/list-subscriptions-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

