<!-- Generated file — do not edit; regenerated with the SDK. -->

# Notebooks — operations

Accessor: `client.notebooks` · Source: `src/resources/notebooks.ts` · 5 operations · Request and error types: namespace `Notebooks`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-datazone`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createNotebook

- **Signature**: `createNotebook(request: Notebooks.CreateNotebookRequest, options?: RequestOptions): ApiPromise<CreateNotebookOutput, Notebooks.CreateNotebookError>`
- **Wire**: `POST /v2/domains/{domainIdentifier}/notebooks`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateNotebookOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Notebooks.CreateNotebookError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Notebooks.CreateNotebookRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsNotebooksRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsNotebooksRequest` | `v2DomainsNotebooksRequestSchema` | `src/models/v2-domains-notebooks-request.ts` |
| `CreateNotebookOutput` | `createNotebookOutputSchema` | `src/models/create-notebook-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteNotebook

- **Signature**: `deleteNotebook(request: Notebooks.DeleteNotebookRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Notebooks.DeleteNotebookError>`
- **Wire**: `DELETE /v2/domains/{domainIdentifier}/notebooks/{identifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Notebooks.DeleteNotebookError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Notebooks.DeleteNotebookRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getNotebook

- **Signature**: `getNotebook(request: Notebooks.GetNotebookRequest, options?: RequestOptions): ApiPromise<GetNotebookOutput, Notebooks.GetNotebookError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/notebooks/{identifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetNotebookOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Notebooks.GetNotebookError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Notebooks.GetNotebookRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetNotebookOutput` | `getNotebookOutputSchema` | `src/models/get-notebook-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listNotebooks

- **Signature**: `listNotebooks(request: Notebooks.ListNotebooksRequest, options?: RequestOptions): ApiPromise<ListNotebooksOutput, Notebooks.ListNotebooksError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/notebooks`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListNotebooksOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Notebooks.ListNotebooksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Notebooks.ListNotebooksRequest` (8):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `owningProjectIdentifier` | `query` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `sortOrder` | `query` | `SortOrder` | no |
| `sortBy` | `query` | `SortByAmazonDataZoneNotebooksApi` | no |
| `status` | `query` | `StatusListNotebooks` | no |
| `type` | `query` | `TypeListNotebooks` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SortOrder` | `sortOrderSchema` | `src/models/sort-order.ts` |
| `SortByAmazonDataZoneNotebooksApi` | `sortByAmazonDataZoneNotebooksApiSchema` | `src/models/sort-by-amazon-data-zone-notebooks-api.ts` |
| `StatusListNotebooks` | `statusListNotebooksSchema` | `src/models/status-list-notebooks.ts` |
| `TypeListNotebooks` | `typeListNotebooksSchema` | `src/models/type-list-notebooks.ts` |
| `ListNotebooksOutput` | `listNotebooksOutputSchema` | `src/models/list-notebooks-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateNotebook

- **Signature**: `updateNotebook(request: Notebooks.UpdateNotebookRequest, options?: RequestOptions): ApiPromise<UpdateNotebookOutput, Notebooks.UpdateNotebookError>`
- **Wire**: `PATCH /v2/domains/{domainIdentifier}/notebooks/{identifier}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateNotebookOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Notebooks.UpdateNotebookError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Notebooks.UpdateNotebookRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsNotebooksRequestUpdateNotebook` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsNotebooksRequestUpdateNotebook` | `v2DomainsNotebooksRequestUpdateNotebookSchema` | `src/models/v2-domains-notebooks-request-update-notebook.ts` |
| `UpdateNotebookOutput` | `updateNotebookOutputSchema` | `src/models/update-notebook-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

