<!-- Generated file — do not edit; regenerated with the SDK. -->

# UserProfiles — operations

Accessor: `client.userProfiles` · Source: `src/resources/user-profiles.ts` · 3 operations · Request and error types: namespace `UserProfiles`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-datazone`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createUserProfile

- **Signature**: `createUserProfile(request: UserProfiles.CreateUserProfileRequest, options?: RequestOptions): ApiPromise<CreateUserProfileOutput, UserProfiles.CreateUserProfileError>`
- **Wire**: `POST /v2/domains/{domainIdentifier}/user-profiles`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateUserProfileOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `UserProfiles.CreateUserProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `UserProfiles.CreateUserProfileRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsUserProfilesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsUserProfilesRequest` | `v2DomainsUserProfilesRequestSchema` | `src/models/v2-domains-user-profiles-request.ts` |
| `CreateUserProfileOutput` | `createUserProfileOutputSchema` | `src/models/create-user-profile-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getUserProfile

- **Signature**: `getUserProfile(request: UserProfiles.GetUserProfileRequest, options?: RequestOptions): ApiPromise<GetUserProfileOutput, UserProfiles.GetUserProfileError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/user-profiles/{userIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetUserProfileOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `UserProfiles.GetUserProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `UserProfiles.GetUserProfileRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `userIdentifier` | `path` | `string` | yes |
| `type` | `query` | `TypeGetUserProfile` | no |
| `sessionName` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TypeGetUserProfile` | `typeGetUserProfileSchema` | `src/models/type-get-user-profile.ts` |
| `GetUserProfileOutput` | `getUserProfileOutputSchema` | `src/models/get-user-profile-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateUserProfile

- **Signature**: `updateUserProfile(request: UserProfiles.UpdateUserProfileRequest, options?: RequestOptions): ApiPromise<UpdateUserProfileOutput, UserProfiles.UpdateUserProfileError>`
- **Wire**: `PUT /v2/domains/{domainIdentifier}/user-profiles/{userIdentifier}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateUserProfileOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `UserProfiles.UpdateUserProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `UserProfiles.UpdateUserProfileRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `userIdentifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsUserProfilesRequestUpdateUserProfile` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsUserProfilesRequestUpdateUserProfile` | `v2DomainsUserProfilesRequestUpdateUserProfileSchema` | `src/models/v2-domains-user-profiles-request-update-user-profile.ts` |
| `UpdateUserProfileOutput` | `updateUserProfileOutputSchema` | `src/models/update-user-profile-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

