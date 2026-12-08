<!-- Generated file — do not edit; regenerated with the SDK. -->

# SubscriptionGrants — operations

Accessor: `client.subscriptionGrants` · Source: `src/resources/subscription-grants.ts` · 4 operations · Request and error types: namespace `SubscriptionGrants`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-datazone`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createSubscriptionGrant

- **Signature**: `createSubscriptionGrant(request: SubscriptionGrants.CreateSubscriptionGrantRequest, options?: RequestOptions): ApiPromise<CreateSubscriptionGrantOutput, SubscriptionGrants.CreateSubscriptionGrantError>`
- **Wire**: `POST /v2/domains/{domainIdentifier}/subscription-grants`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateSubscriptionGrantOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `SubscriptionGrants.CreateSubscriptionGrantError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SubscriptionGrants.CreateSubscriptionGrantRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsSubscriptionGrantsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsSubscriptionGrantsRequest` | `v2DomainsSubscriptionGrantsRequestSchema` | `src/models/v2-domains-subscription-grants-request.ts` |
| `CreateSubscriptionGrantOutput` | `createSubscriptionGrantOutputSchema` | `src/models/create-subscription-grant-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteSubscriptionGrant

- **Signature**: `deleteSubscriptionGrant(request: SubscriptionGrants.DeleteSubscriptionGrantRequest, options?: RequestOptions): ApiPromise<DeleteSubscriptionGrantOutput, SubscriptionGrants.DeleteSubscriptionGrantError>`
- **Wire**: `DELETE /v2/domains/{domainIdentifier}/subscription-grants/{identifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteSubscriptionGrantOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `SubscriptionGrants.DeleteSubscriptionGrantError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SubscriptionGrants.DeleteSubscriptionGrantRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteSubscriptionGrantOutput` | `deleteSubscriptionGrantOutputSchema` | `src/models/delete-subscription-grant-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getSubscriptionGrant

- **Signature**: `getSubscriptionGrant(request: SubscriptionGrants.GetSubscriptionGrantRequest, options?: RequestOptions): ApiPromise<GetSubscriptionGrantOutput, SubscriptionGrants.GetSubscriptionGrantError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/subscription-grants/{identifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSubscriptionGrantOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `SubscriptionGrants.GetSubscriptionGrantError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SubscriptionGrants.GetSubscriptionGrantRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSubscriptionGrantOutput` | `getSubscriptionGrantOutputSchema` | `src/models/get-subscription-grant-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listSubscriptionGrants

- **Signature**: `listSubscriptionGrants(request: SubscriptionGrants.ListSubscriptionGrantsRequest, options?: RequestOptions): ApiPromise<ListSubscriptionGrantsOutput, SubscriptionGrants.ListSubscriptionGrantsError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/subscription-grants`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListSubscriptionGrantsOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `SubscriptionGrants.ListSubscriptionGrantsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SubscriptionGrants.ListSubscriptionGrantsRequest` (13):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `environmentId` | `query` | `string` | no |
| `subscriptionTargetId` | `query` | `string` | no |
| `subscribedListingId` | `query` | `string` | no |
| `subscriptionId` | `query` | `string` | no |
| `owningProjectId` | `query` | `string` | no |
| `owningIamPrincipalArn` | `query` | `string` | no |
| `owningUserId` | `query` | `string` | no |
| `owningGroupId` | `query` | `string` | no |
| `sortBy` | `query` | `SortByAmazonDataZoneNotebooksApi` | no |
| `sortOrder` | `query` | `SortOrder` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SortByAmazonDataZoneNotebooksApi` | `sortByAmazonDataZoneNotebooksApiSchema` | `src/models/sort-by-amazon-data-zone-notebooks-api.ts` |
| `SortOrder` | `sortOrderSchema` | `src/models/sort-order.ts` |
| `ListSubscriptionGrantsOutput` | `listSubscriptionGrantsOutputSchema` | `src/models/list-subscription-grants-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

