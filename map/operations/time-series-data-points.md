<!-- Generated file — do not edit; regenerated with the SDK. -->

# TimeSeriesDataPoints — operations

Accessor: `client.timeSeriesDataPoints` · Source: `src/resources/time-series-data-points.ts` · 4 operations · Request and error types: namespace `TimeSeriesDataPoints`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-datazone`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteTimeSeriesDataPoints

- **Signature**: `deleteTimeSeriesDataPoints(request: TimeSeriesDataPoints.DeleteTimeSeriesDataPointsRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, TimeSeriesDataPoints.DeleteTimeSeriesDataPointsError>`
- **Wire**: `DELETE /v2/domains/{domainIdentifier}/entities/{entityType}/{entityIdentifier}/time-series-data-points`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `TimeSeriesDataPoints.DeleteTimeSeriesDataPointsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TimeSeriesDataPoints.DeleteTimeSeriesDataPointsRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `entityIdentifier` | `path` | `string` | yes |
| `entityType` | `path` | `EntityTypeVariantEbmuhk` | yes |
| `formName` | `query` | `string` | yes |
| `clientToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EntityTypeVariantEbmuhk` | `entityTypeVariantEbmuhkSchema` | `src/models/entity-type-variant-ebmuhk.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getTimeSeriesDataPoint

- **Signature**: `getTimeSeriesDataPoint(request: TimeSeriesDataPoints.GetTimeSeriesDataPointRequest, options?: RequestOptions): ApiPromise<GetTimeSeriesDataPointOutput, TimeSeriesDataPoints.GetTimeSeriesDataPointError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/entities/{entityType}/{entityIdentifier}/time-series-data-points/{identifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetTimeSeriesDataPointOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `TimeSeriesDataPoints.GetTimeSeriesDataPointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TimeSeriesDataPoints.GetTimeSeriesDataPointRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `entityIdentifier` | `path` | `string` | yes |
| `entityType` | `path` | `EntityTypeVariantEbmuhk` | yes |
| `identifier` | `path` | `string` | yes |
| `formName` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `EntityTypeVariantEbmuhk` | `entityTypeVariantEbmuhkSchema` | `src/models/entity-type-variant-ebmuhk.ts` |
| `GetTimeSeriesDataPointOutput` | `getTimeSeriesDataPointOutputSchema` | `src/models/get-time-series-data-point-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listTimeSeriesDataPoints

- **Signature**: `listTimeSeriesDataPoints(request: TimeSeriesDataPoints.ListTimeSeriesDataPointsRequest, options?: RequestOptions): ApiPromise<ListTimeSeriesDataPointsOutput, TimeSeriesDataPoints.ListTimeSeriesDataPointsError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/entities/{entityType}/{entityIdentifier}/time-series-data-points`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListTimeSeriesDataPointsOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `TimeSeriesDataPoints.ListTimeSeriesDataPointsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TimeSeriesDataPoints.ListTimeSeriesDataPointsRequest` (8):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `entityIdentifier` | `path` | `string` | yes |
| `entityType` | `path` | `EntityTypeVariantEbmuhk` | yes |
| `formName` | `query` | `string` | yes |
| `startedAt` | `query` | `string` | no |
| `endedAt` | `query` | `string` | no |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EntityTypeVariantEbmuhk` | `entityTypeVariantEbmuhkSchema` | `src/models/entity-type-variant-ebmuhk.ts` |
| `ListTimeSeriesDataPointsOutput` | `listTimeSeriesDataPointsOutputSchema` | `src/models/list-time-series-data-points-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### postTimeSeriesDataPoints

- **Signature**: `postTimeSeriesDataPoints(request: TimeSeriesDataPoints.PostTimeSeriesDataPointsRequest, options?: RequestOptions): ApiPromise<PostTimeSeriesDataPointsOutput, TimeSeriesDataPoints.PostTimeSeriesDataPointsError>`
- **Wire**: `POST /v2/domains/{domainIdentifier}/entities/{entityType}/{entityIdentifier}/time-series-data-points`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PostTimeSeriesDataPointsOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `TimeSeriesDataPoints.PostTimeSeriesDataPointsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TimeSeriesDataPoints.PostTimeSeriesDataPointsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `entityIdentifier` | `path` | `string` | yes |
| `entityType` | `path` | `EntityTypeVariantEbmuhk` | yes |
| `body` | `body` | `V2DomainsEntitiesEntityIdentifierTimeSeriesDataPointsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EntityTypeVariantEbmuhk` | `entityTypeVariantEbmuhkSchema` | `src/models/entity-type-variant-ebmuhk.ts` |
| `V2DomainsEntitiesEntityIdentifierTimeSeriesDataPointsRequest` | `v2DomainsEntitiesEntityIdentifierTimeSeriesDataPointsRequestSchema` | `src/models/v2-domains-entities-entity-identifier-time-series-data-points-request.ts` |
| `PostTimeSeriesDataPointsOutput` | `postTimeSeriesDataPointsOutputSchema` | `src/models/post-time-series-data-points-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

