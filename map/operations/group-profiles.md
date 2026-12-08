<!-- Generated file — do not edit; regenerated with the SDK. -->

# GroupProfiles — operations

Accessor: `client.groupProfiles` · Source: `src/resources/group-profiles.ts` · 3 operations · Request and error types: namespace `GroupProfiles`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-datazone`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createGroupProfile

- **Signature**: `createGroupProfile(request: GroupProfiles.CreateGroupProfileRequest, options?: RequestOptions): ApiPromise<CreateGroupProfileOutput, GroupProfiles.CreateGroupProfileError>`
- **Wire**: `POST /v2/domains/{domainIdentifier}/group-profiles`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateGroupProfileOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `GroupProfiles.CreateGroupProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GroupProfiles.CreateGroupProfileRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsGroupProfilesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsGroupProfilesRequest` | `v2DomainsGroupProfilesRequestSchema` | `src/models/v2-domains-group-profiles-request.ts` |
| `CreateGroupProfileOutput` | `createGroupProfileOutputSchema` | `src/models/create-group-profile-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getGroupProfile

- **Signature**: `getGroupProfile(request: GroupProfiles.GetGroupProfileRequest, options?: RequestOptions): ApiPromise<GetGroupProfileOutput, GroupProfiles.GetGroupProfileError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/group-profiles/{groupIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetGroupProfileOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `GroupProfiles.GetGroupProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GroupProfiles.GetGroupProfileRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `groupIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetGroupProfileOutput` | `getGroupProfileOutputSchema` | `src/models/get-group-profile-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateGroupProfile

- **Signature**: `updateGroupProfile(request: GroupProfiles.UpdateGroupProfileRequest, options?: RequestOptions): ApiPromise<UpdateGroupProfileOutput, GroupProfiles.UpdateGroupProfileError>`
- **Wire**: `PUT /v2/domains/{domainIdentifier}/group-profiles/{groupIdentifier}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateGroupProfileOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `GroupProfiles.UpdateGroupProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GroupProfiles.UpdateGroupProfileRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `groupIdentifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsGroupProfilesRequestUpdateGroupProfile` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsGroupProfilesRequestUpdateGroupProfile` | `v2DomainsGroupProfilesRequestUpdateGroupProfileSchema` | `src/models/v2-domains-group-profiles-request-update-group-profile.ts` |
| `UpdateGroupProfileOutput` | `updateGroupProfileOutputSchema` | `src/models/update-group-profile-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

