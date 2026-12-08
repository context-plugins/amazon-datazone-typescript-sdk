<!-- Generated file — do not edit; regenerated with the SDK. -->

# Revisions — operations

Accessor: `client.revisions` · Source: `src/resources/revisions.ts` · 4 operations · Request and error types: namespace `Revisions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-datazone`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAssetRevision

- **Signature**: `createAssetRevision(request: Revisions.CreateAssetRevisionRequest, options?: RequestOptions): ApiPromise<CreateAssetRevisionOutput, Revisions.CreateAssetRevisionError>`
- **Wire**: `POST /v2/domains/{domainIdentifier}/assets/{identifier}/revisions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateAssetRevisionOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Revisions.CreateAssetRevisionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Revisions.CreateAssetRevisionRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsAssetsRevisionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsAssetsRevisionsRequest` | `v2DomainsAssetsRevisionsRequestSchema` | `src/models/v2-domains-assets-revisions-request.ts` |
| `CreateAssetRevisionOutput` | `createAssetRevisionOutputSchema` | `src/models/create-asset-revision-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### createDataProductRevision

- **Signature**: `createDataProductRevision(request: Revisions.CreateDataProductRevisionRequest, options?: RequestOptions): ApiPromise<CreateDataProductRevisionOutput, Revisions.CreateDataProductRevisionError>`
- **Wire**: `POST /v2/domains/{domainIdentifier}/data-products/{identifier}/revisions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDataProductRevisionOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Revisions.CreateDataProductRevisionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Revisions.CreateDataProductRevisionRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsDataProductsRevisionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsDataProductsRevisionsRequest` | `v2DomainsDataProductsRevisionsRequestSchema` | `src/models/v2-domains-data-products-revisions-request.ts` |
| `CreateDataProductRevisionOutput` | `createDataProductRevisionOutputSchema` | `src/models/create-data-product-revision-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listAssetRevisions

- **Signature**: `listAssetRevisions(request: Revisions.ListAssetRevisionsRequest, options?: RequestOptions): ApiPromise<ListAssetRevisionsOutput, Revisions.ListAssetRevisionsError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/assets/{identifier}/revisions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAssetRevisionsOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Revisions.ListAssetRevisionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Revisions.ListAssetRevisionsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListAssetRevisionsOutput` | `listAssetRevisionsOutputSchema` | `src/models/list-asset-revisions-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listDataProductRevisions

- **Signature**: `listDataProductRevisions(request: Revisions.ListDataProductRevisionsRequest, options?: RequestOptions): ApiPromise<ListDataProductRevisionsOutput, Revisions.ListDataProductRevisionsError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/data-products/{identifier}/revisions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDataProductRevisionsOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Revisions.ListDataProductRevisionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Revisions.ListDataProductRevisionsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListDataProductRevisionsOutput` | `listDataProductRevisionsOutputSchema` | `src/models/list-data-product-revisions-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

