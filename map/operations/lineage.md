<!-- Generated file — do not edit; regenerated with the SDK. -->

# Lineage — operations

Accessor: `client.lineage` · Source: `src/resources/lineage.ts` · 5 operations · Request and error types: namespace `Lineage`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-datazone`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteLineageEvent

- **Signature**: `deleteLineageEvent(request: Lineage.DeleteLineageEventRequest, options?: RequestOptions): ApiPromise<DeleteLineageEventOutput, Lineage.DeleteLineageEventError>`
- **Wire**: `DELETE /v2/domains/{domainIdentifier}/lineage/events/{identifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteLineageEventOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Lineage.DeleteLineageEventError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Lineage.DeleteLineageEventRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteLineageEventOutput` | `deleteLineageEventOutputSchema` | `src/models/delete-lineage-event-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getLineageEvent

- **Signature**: `getLineageEvent(request: Lineage.GetLineageEventRequest, options?: RequestOptions): ApiPromise<GetLineageEventOutput, Lineage.GetLineageEventError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/lineage/events/{identifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetLineageEventOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Lineage.GetLineageEventError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Lineage.GetLineageEventRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetLineageEventOutput` | `getLineageEventOutputSchema` | `src/models/get-lineage-event-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getLineageNode

- **Signature**: `getLineageNode(request: Lineage.GetLineageNodeRequest, options?: RequestOptions): ApiPromise<GetLineageNodeOutput, Lineage.GetLineageNodeError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/lineage/nodes/{identifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetLineageNodeOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Lineage.GetLineageNodeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Lineage.GetLineageNodeRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |
| `timestamp` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetLineageNodeOutput` | `getLineageNodeOutputSchema` | `src/models/get-lineage-node-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listLineageEvents

- **Signature**: `listLineageEvents(request: Lineage.ListLineageEventsRequest, options?: RequestOptions): ApiPromise<ListLineageEventsOutput, Lineage.ListLineageEventsError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/lineage/events`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListLineageEventsOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Lineage.ListLineageEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Lineage.ListLineageEventsRequest` (7):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `timestampAfter` | `query` | `string` | no |
| `timestampBefore` | `query` | `string` | no |
| `processingStatus` | `query` | `ProcessingStatusListLineageEvents` | no |
| `sortOrder` | `query` | `SortOrder` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProcessingStatusListLineageEvents` | `processingStatusListLineageEventsSchema` | `src/models/processing-status-list-lineage-events.ts` |
| `SortOrder` | `sortOrderSchema` | `src/models/sort-order.ts` |
| `ListLineageEventsOutput` | `listLineageEventsOutputSchema` | `src/models/list-lineage-events-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### postLineageEvent

- **Signature**: `postLineageEvent(request: Lineage.PostLineageEventRequest, options?: RequestOptions): ApiPromise<PostLineageEventOutput, Lineage.PostLineageEventError>`
- **Wire**: `POST /v2/domains/{domainIdentifier}/lineage/events`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field, a bare top-level JSON string. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PostLineageEventOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Lineage.PostLineageEventError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Lineage.PostLineageEventRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainIdentifier` | `path` | — | `string` | yes |
| `clientToken` | `header` | `Client-Token` | `string` | no |
| `body` | `body` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PostLineageEventOutput` | `postLineageEventOutputSchema` | `src/models/post-lineage-event-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

