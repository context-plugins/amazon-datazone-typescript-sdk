<!-- Generated file — do not edit; regenerated with the SDK. -->

# EnvironmentProfiles — operations

Accessor: `client.environmentProfiles` · Source: `src/resources/environment-profiles.ts` · 5 operations · Request and error types: namespace `EnvironmentProfiles`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-datazone`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createEnvironmentProfile

- **Signature**: `createEnvironmentProfile(request: EnvironmentProfiles.CreateEnvironmentProfileRequest, options?: RequestOptions): ApiPromise<CreateEnvironmentProfileOutput, EnvironmentProfiles.CreateEnvironmentProfileError>`
- **Wire**: `POST /v2/domains/{domainIdentifier}/environment-profiles`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateEnvironmentProfileOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `EnvironmentProfiles.CreateEnvironmentProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EnvironmentProfiles.CreateEnvironmentProfileRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsEnvironmentProfilesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsEnvironmentProfilesRequest` | `v2DomainsEnvironmentProfilesRequestSchema` | `src/models/v2-domains-environment-profiles-request.ts` |
| `CreateEnvironmentProfileOutput` | `createEnvironmentProfileOutputSchema` | `src/models/create-environment-profile-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteEnvironmentProfile

- **Signature**: `deleteEnvironmentProfile(request: EnvironmentProfiles.DeleteEnvironmentProfileRequest, options?: RequestOptions): ApiPromise<string, EnvironmentProfiles.DeleteEnvironmentProfileError>`
- **Wire**: `DELETE /v2/domains/{domainIdentifier}/environment-profiles/{identifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `EnvironmentProfiles.DeleteEnvironmentProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EnvironmentProfiles.DeleteEnvironmentProfileRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getEnvironmentProfile

- **Signature**: `getEnvironmentProfile(request: EnvironmentProfiles.GetEnvironmentProfileRequest, options?: RequestOptions): ApiPromise<GetEnvironmentProfileOutput, EnvironmentProfiles.GetEnvironmentProfileError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/environment-profiles/{identifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetEnvironmentProfileOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `EnvironmentProfiles.GetEnvironmentProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EnvironmentProfiles.GetEnvironmentProfileRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetEnvironmentProfileOutput` | `getEnvironmentProfileOutputSchema` | `src/models/get-environment-profile-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listEnvironmentProfiles

- **Signature**: `listEnvironmentProfiles(request: EnvironmentProfiles.ListEnvironmentProfilesRequest, options?: RequestOptions): ApiPromise<ListEnvironmentProfilesOutput, EnvironmentProfiles.ListEnvironmentProfilesError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/environment-profiles`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListEnvironmentProfilesOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `EnvironmentProfiles.ListEnvironmentProfilesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EnvironmentProfiles.ListEnvironmentProfilesRequest` (8):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `awsAccountId` | `query` | `string` | no |
| `awsAccountRegion` | `query` | `string` | no |
| `environmentBlueprintIdentifier` | `query` | `string` | no |
| `projectIdentifier` | `query` | `string` | no |
| `name` | `query` | `string` | no |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListEnvironmentProfilesOutput` | `listEnvironmentProfilesOutputSchema` | `src/models/list-environment-profiles-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateEnvironmentProfile

- **Signature**: `updateEnvironmentProfile(request: EnvironmentProfiles.UpdateEnvironmentProfileRequest, options?: RequestOptions): ApiPromise<UpdateEnvironmentProfileOutput, EnvironmentProfiles.UpdateEnvironmentProfileError>`
- **Wire**: `PATCH /v2/domains/{domainIdentifier}/environment-profiles/{identifier}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateEnvironmentProfileOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `EnvironmentProfiles.UpdateEnvironmentProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EnvironmentProfiles.UpdateEnvironmentProfileRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsEnvironmentProfilesRequestUpdateEnvironmentProfile` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsEnvironmentProfilesRequestUpdateEnvironmentProfile` | `v2DomainsEnvironmentProfilesRequestUpdateEnvironmentProfileSchema` | `src/models/v2-domains-environment-profiles-request-update-environment-profile.ts` |
| `UpdateEnvironmentProfileOutput` | `updateEnvironmentProfileOutputSchema` | `src/models/update-environment-profile-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

