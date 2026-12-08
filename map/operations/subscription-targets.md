<!-- Generated file — do not edit; regenerated with the SDK. -->

# SubscriptionTargets — operations

Accessor: `client.subscriptionTargets` · Source: `src/resources/subscription-targets.ts` · 5 operations · Request and error types: namespace `SubscriptionTargets`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-datazone`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createSubscriptionTarget

- **Signature**: `createSubscriptionTarget(request: SubscriptionTargets.CreateSubscriptionTargetRequest, options?: RequestOptions): ApiPromise<CreateSubscriptionTargetOutput, SubscriptionTargets.CreateSubscriptionTargetError>`
- **Wire**: `POST /v2/domains/{domainIdentifier}/environments/{environmentIdentifier}/subscription-targets`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateSubscriptionTargetOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `SubscriptionTargets.CreateSubscriptionTargetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SubscriptionTargets.CreateSubscriptionTargetRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `environmentIdentifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsEnvironmentsSubscriptionTargetsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsEnvironmentsSubscriptionTargetsRequest` | `v2DomainsEnvironmentsSubscriptionTargetsRequestSchema` | `src/models/v2-domains-environments-subscription-targets-request.ts` |
| `CreateSubscriptionTargetOutput` | `createSubscriptionTargetOutputSchema` | `src/models/create-subscription-target-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteSubscriptionTarget

- **Signature**: `deleteSubscriptionTarget(request: SubscriptionTargets.DeleteSubscriptionTargetRequest, options?: RequestOptions): ApiPromise<string, SubscriptionTargets.DeleteSubscriptionTargetError>`
- **Wire**: `DELETE /v2/domains/{domainIdentifier}/environments/{environmentIdentifier}/subscription-targets/{identifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `SubscriptionTargets.DeleteSubscriptionTargetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SubscriptionTargets.DeleteSubscriptionTargetRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `environmentIdentifier` | `path` | `string` | yes |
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

### getSubscriptionTarget

- **Signature**: `getSubscriptionTarget(request: SubscriptionTargets.GetSubscriptionTargetRequest, options?: RequestOptions): ApiPromise<GetSubscriptionTargetOutput, SubscriptionTargets.GetSubscriptionTargetError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/environments/{environmentIdentifier}/subscription-targets/{identifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSubscriptionTargetOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `SubscriptionTargets.GetSubscriptionTargetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SubscriptionTargets.GetSubscriptionTargetRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `environmentIdentifier` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSubscriptionTargetOutput` | `getSubscriptionTargetOutputSchema` | `src/models/get-subscription-target-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listSubscriptionTargets

- **Signature**: `listSubscriptionTargets(request: SubscriptionTargets.ListSubscriptionTargetsRequest, options?: RequestOptions): ApiPromise<ListSubscriptionTargetsOutput, SubscriptionTargets.ListSubscriptionTargetsError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/environments/{environmentIdentifier}/subscription-targets`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListSubscriptionTargetsOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `SubscriptionTargets.ListSubscriptionTargetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SubscriptionTargets.ListSubscriptionTargetsRequest` (6):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `environmentIdentifier` | `path` | `string` | yes |
| `sortBy` | `query` | `SortByAmazonDataZoneNotebooksApi` | no |
| `sortOrder` | `query` | `SortOrder` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SortByAmazonDataZoneNotebooksApi` | `sortByAmazonDataZoneNotebooksApiSchema` | `src/models/sort-by-amazon-data-zone-notebooks-api.ts` |
| `SortOrder` | `sortOrderSchema` | `src/models/sort-order.ts` |
| `ListSubscriptionTargetsOutput` | `listSubscriptionTargetsOutputSchema` | `src/models/list-subscription-targets-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateSubscriptionTarget

- **Signature**: `updateSubscriptionTarget(request: SubscriptionTargets.UpdateSubscriptionTargetRequest, options?: RequestOptions): ApiPromise<UpdateSubscriptionTargetOutput, SubscriptionTargets.UpdateSubscriptionTargetError>`
- **Wire**: `PATCH /v2/domains/{domainIdentifier}/environments/{environmentIdentifier}/subscription-targets/{identifier}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateSubscriptionTargetOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `SubscriptionTargets.UpdateSubscriptionTargetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SubscriptionTargets.UpdateSubscriptionTargetRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `environmentIdentifier` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsEnvironmentsSubscriptionTargetsIdentifierRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsEnvironmentsSubscriptionTargetsIdentifierRequest` | `v2DomainsEnvironmentsSubscriptionTargetsIdentifierRequestSchema` | `src/models/v2-domains-environments-subscription-targets-identifier-request.ts` |
| `UpdateSubscriptionTargetOutput` | `updateSubscriptionTargetOutputSchema` | `src/models/update-subscription-target-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

