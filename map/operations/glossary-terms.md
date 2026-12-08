<!-- Generated file — do not edit; regenerated with the SDK. -->

# GlossaryTerms — operations

Accessor: `client.glossaryTerms` · Source: `src/resources/glossary-terms.ts` · 4 operations · Request and error types: namespace `GlossaryTerms`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-datazone`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createGlossaryTerm

- **Signature**: `createGlossaryTerm(request: GlossaryTerms.CreateGlossaryTermRequest, options?: RequestOptions): ApiPromise<CreateGlossaryTermOutput, GlossaryTerms.CreateGlossaryTermError>`
- **Wire**: `POST /v2/domains/{domainIdentifier}/glossary-terms`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateGlossaryTermOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `GlossaryTerms.CreateGlossaryTermError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GlossaryTerms.CreateGlossaryTermRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsGlossaryTermsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsGlossaryTermsRequest` | `v2DomainsGlossaryTermsRequestSchema` | `src/models/v2-domains-glossary-terms-request.ts` |
| `CreateGlossaryTermOutput` | `createGlossaryTermOutputSchema` | `src/models/create-glossary-term-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteGlossaryTerm

- **Signature**: `deleteGlossaryTerm(request: GlossaryTerms.DeleteGlossaryTermRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, GlossaryTerms.DeleteGlossaryTermError>`
- **Wire**: `DELETE /v2/domains/{domainIdentifier}/glossary-terms/{identifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `GlossaryTerms.DeleteGlossaryTermError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GlossaryTerms.DeleteGlossaryTermRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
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

### getGlossaryTerm

- **Signature**: `getGlossaryTerm(request: GlossaryTerms.GetGlossaryTermRequest, options?: RequestOptions): ApiPromise<GetGlossaryTermOutput, GlossaryTerms.GetGlossaryTermError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/glossary-terms/{identifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetGlossaryTermOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `GlossaryTerms.GetGlossaryTermError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GlossaryTerms.GetGlossaryTermRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetGlossaryTermOutput` | `getGlossaryTermOutputSchema` | `src/models/get-glossary-term-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateGlossaryTerm

- **Signature**: `updateGlossaryTerm(request: GlossaryTerms.UpdateGlossaryTermRequest, options?: RequestOptions): ApiPromise<UpdateGlossaryTermOutput, GlossaryTerms.UpdateGlossaryTermError>`
- **Wire**: `PATCH /v2/domains/{domainIdentifier}/glossary-terms/{identifier}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateGlossaryTermOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `GlossaryTerms.UpdateGlossaryTermError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GlossaryTerms.UpdateGlossaryTermRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsGlossaryTermsRequestUpdateGlossaryTerm` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsGlossaryTermsRequestUpdateGlossaryTerm` | `v2DomainsGlossaryTermsRequestUpdateGlossaryTermSchema` | `src/models/v2-domains-glossary-terms-request-update-glossary-term.ts` |
| `UpdateGlossaryTermOutput` | `updateGlossaryTermOutputSchema` | `src/models/update-glossary-term-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

