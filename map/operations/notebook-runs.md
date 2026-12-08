<!-- Generated file — do not edit; regenerated with the SDK. -->

# NotebookRuns — operations

Accessor: `client.notebookRuns` · Source: `src/resources/notebook-runs.ts` · 3 operations · Request and error types: namespace `NotebookRuns`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-datazone`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getNotebookRun

- **Signature**: `getNotebookRun(request: NotebookRuns.GetNotebookRunRequest, options?: RequestOptions): ApiPromise<GetNotebookRunOutput, NotebookRuns.GetNotebookRunError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/notebook-runs/{identifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetNotebookRunOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `NotebookRuns.GetNotebookRunError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NotebookRuns.GetNotebookRunRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetNotebookRunOutput` | `getNotebookRunOutputSchema` | `src/models/get-notebook-run-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listNotebookRuns

- **Signature**: `listNotebookRuns(request: NotebookRuns.ListNotebookRunsRequest, options?: RequestOptions): ApiPromise<ListNotebookRunsOutput, NotebookRuns.ListNotebookRunsError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/notebook-runs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListNotebookRunsOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `NotebookRuns.ListNotebookRunsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NotebookRuns.ListNotebookRunsRequest` (8):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `owningProjectIdentifier` | `query` | `string` | yes |
| `notebookIdentifier` | `query` | `string` | no |
| `status` | `query` | `StatusListNotebookRuns` | no |
| `scheduleIdentifier` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `sortOrder` | `query` | `SortOrder` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusListNotebookRuns` | `statusListNotebookRunsSchema` | `src/models/status-list-notebook-runs.ts` |
| `SortOrder` | `sortOrderSchema` | `src/models/sort-order.ts` |
| `ListNotebookRunsOutput` | `listNotebookRunsOutputSchema` | `src/models/list-notebook-runs-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### startNotebookRun

- **Signature**: `startNotebookRun(request: NotebookRuns.StartNotebookRunRequest, options?: RequestOptions): ApiPromise<StartNotebookRunOutput, NotebookRuns.StartNotebookRunError>`
- **Wire**: `POST /v2/domains/{domainIdentifier}/notebook-runs`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartNotebookRunOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `NotebookRuns.StartNotebookRunError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NotebookRuns.StartNotebookRunRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsNotebookRunsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsNotebookRunsRequest` | `v2DomainsNotebookRunsRequestSchema` | `src/models/v2-domains-notebook-runs-request.ts` |
| `StartNotebookRunOutput` | `startNotebookRunOutputSchema` | `src/models/start-notebook-run-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

