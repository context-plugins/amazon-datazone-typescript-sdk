<!-- Generated file — do not edit; regenerated with the SDK. -->

# MetadataGenerationRuns — operations

Accessor: `client.metadataGenerationRuns` · Source: `src/resources/metadata-generation-runs.ts` · 3 operations · Request and error types: namespace `MetadataGenerationRuns`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-datazone`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getMetadataGenerationRun

- **Signature**: `getMetadataGenerationRun(request: MetadataGenerationRuns.GetMetadataGenerationRunRequest, options?: RequestOptions): ApiPromise<GetMetadataGenerationRunOutput, MetadataGenerationRuns.GetMetadataGenerationRunError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/metadata-generation-runs/{identifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetMetadataGenerationRunOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `MetadataGenerationRuns.GetMetadataGenerationRunError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MetadataGenerationRuns.GetMetadataGenerationRunRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |
| `type` | `query` | `TypeVariantVipskw` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TypeVariantVipskw` | `typeVariantVipskwSchema` | `src/models/type-variant-vipskw.ts` |
| `GetMetadataGenerationRunOutput` | `getMetadataGenerationRunOutputSchema` | `src/models/get-metadata-generation-run-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listMetadataGenerationRuns

- **Signature**: `listMetadataGenerationRuns(request: MetadataGenerationRuns.ListMetadataGenerationRunsRequest, options?: RequestOptions): ApiPromise<ListMetadataGenerationRunsOutput, MetadataGenerationRuns.ListMetadataGenerationRunsError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/metadata-generation-runs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListMetadataGenerationRunsOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `MetadataGenerationRuns.ListMetadataGenerationRunsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MetadataGenerationRuns.ListMetadataGenerationRunsRequest` (6):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `status` | `query` | `StatusListMetadataGenerationRuns` | no |
| `type` | `query` | `TypeVariantVipskw` | no |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `targetIdentifier` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusListMetadataGenerationRuns` | `statusListMetadataGenerationRunsSchema` | `src/models/status-list-metadata-generation-runs.ts` |
| `TypeVariantVipskw` | `typeVariantVipskwSchema` | `src/models/type-variant-vipskw.ts` |
| `ListMetadataGenerationRunsOutput` | `listMetadataGenerationRunsOutputSchema` | `src/models/list-metadata-generation-runs-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### startMetadataGenerationRun

- **Signature**: `startMetadataGenerationRun(request: MetadataGenerationRuns.StartMetadataGenerationRunRequest, options?: RequestOptions): ApiPromise<StartMetadataGenerationRunOutput, MetadataGenerationRuns.StartMetadataGenerationRunError>`
- **Wire**: `POST /v2/domains/{domainIdentifier}/metadata-generation-runs`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartMetadataGenerationRunOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `MetadataGenerationRuns.StartMetadataGenerationRunError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MetadataGenerationRuns.StartMetadataGenerationRunRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsMetadataGenerationRunsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsMetadataGenerationRunsRequest` | `v2DomainsMetadataGenerationRunsRequestSchema` | `src/models/v2-domains-metadata-generation-runs-request.ts` |
| `StartMetadataGenerationRunOutput` | `startMetadataGenerationRunOutputSchema` | `src/models/start-metadata-generation-run-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

