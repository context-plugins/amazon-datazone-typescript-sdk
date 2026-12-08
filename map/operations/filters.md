<!-- Generated file — do not edit; regenerated with the SDK. -->

# Filters — operations

Accessor: `client.filters` · Source: `src/resources/filters.ts` · 5 operations · Request and error types: namespace `Filters`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-datazone`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAssetFilter

- **Signature**: `createAssetFilter(request: Filters.CreateAssetFilterRequest, options?: RequestOptions): ApiPromise<CreateAssetFilterOutput, Filters.CreateAssetFilterError>`
- **Wire**: `POST /v2/domains/{domainIdentifier}/assets/{assetIdentifier}/filters`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateAssetFilterOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Filters.CreateAssetFilterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Filters.CreateAssetFilterRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `assetIdentifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsAssetsFiltersRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsAssetsFiltersRequest` | `v2DomainsAssetsFiltersRequestSchema` | `src/models/v2-domains-assets-filters-request.ts` |
| `CreateAssetFilterOutput` | `createAssetFilterOutputSchema` | `src/models/create-asset-filter-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteAssetFilter

- **Signature**: `deleteAssetFilter(request: Filters.DeleteAssetFilterRequest, options?: RequestOptions): ApiPromise<string, Filters.DeleteAssetFilterError>`
- **Wire**: `DELETE /v2/domains/{domainIdentifier}/assets/{assetIdentifier}/filters/{identifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Filters.DeleteAssetFilterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Filters.DeleteAssetFilterRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `assetIdentifier` | `path` | `string` | yes |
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

### getAssetFilter

- **Signature**: `getAssetFilter(request: Filters.GetAssetFilterRequest, options?: RequestOptions): ApiPromise<GetAssetFilterOutput, Filters.GetAssetFilterError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/assets/{assetIdentifier}/filters/{identifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAssetFilterOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Filters.GetAssetFilterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Filters.GetAssetFilterRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `assetIdentifier` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetAssetFilterOutput` | `getAssetFilterOutputSchema` | `src/models/get-asset-filter-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listAssetFilters

- **Signature**: `listAssetFilters(request: Filters.ListAssetFiltersRequest, options?: RequestOptions): ApiPromise<ListAssetFiltersOutput, Filters.ListAssetFiltersError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/assets/{assetIdentifier}/filters`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAssetFiltersOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Filters.ListAssetFiltersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Filters.ListAssetFiltersRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `assetIdentifier` | `path` | `string` | yes |
| `status` | `query` | `StatusListAssetFilters` | no |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusListAssetFilters` | `statusListAssetFiltersSchema` | `src/models/status-list-asset-filters.ts` |
| `ListAssetFiltersOutput` | `listAssetFiltersOutputSchema` | `src/models/list-asset-filters-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateAssetFilter

- **Signature**: `updateAssetFilter(request: Filters.UpdateAssetFilterRequest, options?: RequestOptions): ApiPromise<UpdateAssetFilterOutput, Filters.UpdateAssetFilterError>`
- **Wire**: `PATCH /v2/domains/{domainIdentifier}/assets/{assetIdentifier}/filters/{identifier}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateAssetFilterOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Filters.UpdateAssetFilterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Filters.UpdateAssetFilterRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `assetIdentifier` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsAssetsFiltersIdentifierRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsAssetsFiltersIdentifierRequest` | `v2DomainsAssetsFiltersIdentifierRequestSchema` | `src/models/v2-domains-assets-filters-identifier-request.ts` |
| `UpdateAssetFilterOutput` | `updateAssetFilterOutputSchema` | `src/models/update-asset-filter-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

