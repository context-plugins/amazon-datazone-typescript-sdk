<!-- Generated file — do not edit; regenerated with the SDK. -->

# Runs — operations

Accessor: `client.runs` · Source: `src/resources/runs.ts` · 3 operations · Request and error types: namespace `Runs`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-datazone`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listDataSourceRuns

- **Signature**: `listDataSourceRuns(request: Runs.ListDataSourceRunsRequest, options?: RequestOptions): ApiPromise<ListDataSourceRunsOutput, Runs.ListDataSourceRunsError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/data-sources/{dataSourceIdentifier}/runs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDataSourceRunsOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Runs.ListDataSourceRunsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Runs.ListDataSourceRunsRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `dataSourceIdentifier` | `path` | `string` | yes |
| `status` | `query` | `StatusListDataSourceRuns` | no |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusListDataSourceRuns` | `statusListDataSourceRunsSchema` | `src/models/status-list-data-source-runs.ts` |
| `ListDataSourceRunsOutput` | `listDataSourceRunsOutputSchema` | `src/models/list-data-source-runs-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listJobRuns

- **Signature**: `listJobRuns(request: Runs.ListJobRunsRequest, options?: RequestOptions): ApiPromise<ListJobRunsOutput, Runs.ListJobRunsError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/jobs/{jobIdentifier}/runs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListJobRunsOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Runs.ListJobRunsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Runs.ListJobRunsRequest` (6):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `jobIdentifier` | `path` | `string` | yes |
| `status` | `query` | `StatusListJobRuns` | no |
| `sortOrder` | `query` | `SortOrder` | no |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusListJobRuns` | `statusListJobRunsSchema` | `src/models/status-list-job-runs.ts` |
| `SortOrder` | `sortOrderSchema` | `src/models/sort-order.ts` |
| `ListJobRunsOutput` | `listJobRunsOutputSchema` | `src/models/list-job-runs-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### startDataSourceRun

- **Signature**: `startDataSourceRun(request: Runs.StartDataSourceRunRequest, options?: RequestOptions): ApiPromise<StartDataSourceRunOutput, Runs.StartDataSourceRunError>`
- **Wire**: `POST /v2/domains/{domainIdentifier}/data-sources/{dataSourceIdentifier}/runs`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartDataSourceRunOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Runs.StartDataSourceRunError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Runs.StartDataSourceRunRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `dataSourceIdentifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsDataSourcesRunsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsDataSourcesRunsRequest` | `v2DomainsDataSourcesRunsRequestSchema` | `src/models/v2-domains-data-sources-runs-request.ts` |
| `StartDataSourceRunOutput` | `startDataSourceRunOutputSchema` | `src/models/start-data-source-run-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

