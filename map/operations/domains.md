<!-- Generated file — do not edit; regenerated with the SDK. -->

# Domains — operations

Accessor: `client.domains` · Source: `src/resources/domains.ts` · 5 operations · Request and error types: namespace `Domains`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-datazone`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDomain

- **Signature**: `createDomain(request?: Domains.CreateDomainRequest, options?: RequestOptions): ApiPromise<CreateDomainOutput, Domains.CreateDomainError>`
- **Wire**: `POST /v2/domains`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDomainOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Domains.CreateDomainError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Domains.CreateDomainRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `V2DomainsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsRequest` | `v2DomainsRequestSchema` | `src/models/v2-domains-request.ts` |
| `CreateDomainOutput` | `createDomainOutputSchema` | `src/models/create-domain-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteDomain

- **Signature**: `deleteDomain(request: Domains.DeleteDomainRequest, options?: RequestOptions): ApiPromise<DeleteDomainOutput, Domains.DeleteDomainError>`
- **Wire**: `DELETE /v2/domains/{identifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteDomainOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Domains.DeleteDomainError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Domains.DeleteDomainRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `identifier` | `path` | `string` | yes |
| `clientToken` | `query` | `string` | no |
| `skipDeletionCheck` | `query` | `boolean` | no |
| `cascadeDelete` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteDomainOutput` | `deleteDomainOutputSchema` | `src/models/delete-domain-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getDomain

- **Signature**: `getDomain(request: Domains.GetDomainRequest, options?: RequestOptions): ApiPromise<GetDomainOutput, Domains.GetDomainError>`
- **Wire**: `GET /v2/domains/{identifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetDomainOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Domains.GetDomainError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Domains.GetDomainRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `identifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetDomainOutput` | `getDomainOutputSchema` | `src/models/get-domain-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listDomains

- **Signature**: `listDomains(request?: Domains.ListDomainsRequest, options?: RequestOptions): ApiPromise<ListDomainsOutput, Domains.ListDomainsError>`
- **Wire**: `GET /v2/domains`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDomainsOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Domains.ListDomainsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Domains.ListDomainsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `status` | `query` | `StatusListDomains` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusListDomains` | `statusListDomainsSchema` | `src/models/status-list-domains.ts` |
| `ListDomainsOutput` | `listDomainsOutputSchema` | `src/models/list-domains-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateDomain

- **Signature**: `updateDomain(request: Domains.UpdateDomainRequest, options?: RequestOptions): ApiPromise<UpdateDomainOutput, Domains.UpdateDomainError>`
- **Wire**: `PUT /v2/domains/{identifier}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateDomainOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `Domains.UpdateDomainError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Domains.UpdateDomainRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `identifier` | `path` | `string` | yes |
| `clientToken` | `query` | `string` | no |
| `body` | `body` | `V2DomainsRequestUpdateDomain` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsRequestUpdateDomain` | `v2DomainsRequestUpdateDomainSchema` | `src/models/v2-domains-request-update-domain.ts` |
| `UpdateDomainOutput` | `updateDomainOutputSchema` | `src/models/update-domain-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

