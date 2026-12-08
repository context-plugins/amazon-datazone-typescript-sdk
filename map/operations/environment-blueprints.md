<!-- Generated file — do not edit; regenerated with the SDK. -->

# EnvironmentBlueprints — operations

Accessor: `client.environmentBlueprints` · Source: `src/resources/environment-blueprints.ts` · 5 operations · Request and error types: namespace `EnvironmentBlueprints`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-datazone`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createEnvironmentBlueprint

- **Signature**: `createEnvironmentBlueprint(request: EnvironmentBlueprints.CreateEnvironmentBlueprintRequest, options?: RequestOptions): ApiPromise<CreateEnvironmentBlueprintOutput, EnvironmentBlueprints.CreateEnvironmentBlueprintError>`
- **Wire**: `POST /v2/domains/{domainIdentifier}/environment-blueprints`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateEnvironmentBlueprintOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `EnvironmentBlueprints.CreateEnvironmentBlueprintError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EnvironmentBlueprints.CreateEnvironmentBlueprintRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsEnvironmentBlueprintsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsEnvironmentBlueprintsRequest` | `v2DomainsEnvironmentBlueprintsRequestSchema` | `src/models/v2-domains-environment-blueprints-request.ts` |
| `CreateEnvironmentBlueprintOutput` | `createEnvironmentBlueprintOutputSchema` | `src/models/create-environment-blueprint-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteEnvironmentBlueprint

- **Signature**: `deleteEnvironmentBlueprint(request: EnvironmentBlueprints.DeleteEnvironmentBlueprintRequest, options?: RequestOptions): ApiPromise<string, EnvironmentBlueprints.DeleteEnvironmentBlueprintError>`
- **Wire**: `DELETE /v2/domains/{domainIdentifier}/environment-blueprints/{identifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `EnvironmentBlueprints.DeleteEnvironmentBlueprintError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EnvironmentBlueprints.DeleteEnvironmentBlueprintRequest` (2):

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

### getEnvironmentBlueprint

- **Signature**: `getEnvironmentBlueprint(request: EnvironmentBlueprints.GetEnvironmentBlueprintRequest, options?: RequestOptions): ApiPromise<GetEnvironmentBlueprintOutput, EnvironmentBlueprints.GetEnvironmentBlueprintError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/environment-blueprints/{identifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetEnvironmentBlueprintOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `EnvironmentBlueprints.GetEnvironmentBlueprintError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EnvironmentBlueprints.GetEnvironmentBlueprintRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetEnvironmentBlueprintOutput` | `getEnvironmentBlueprintOutputSchema` | `src/models/get-environment-blueprint-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listEnvironmentBlueprints

- **Signature**: `listEnvironmentBlueprints(request: EnvironmentBlueprints.ListEnvironmentBlueprintsRequest, options?: RequestOptions): ApiPromise<ListEnvironmentBlueprintsOutput, EnvironmentBlueprints.ListEnvironmentBlueprintsError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/environment-blueprints`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListEnvironmentBlueprintsOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `EnvironmentBlueprints.ListEnvironmentBlueprintsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EnvironmentBlueprints.ListEnvironmentBlueprintsRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `name` | `query` | `string` | no |
| `managed` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListEnvironmentBlueprintsOutput` | `listEnvironmentBlueprintsOutputSchema` | `src/models/list-environment-blueprints-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateEnvironmentBlueprint

- **Signature**: `updateEnvironmentBlueprint(request: EnvironmentBlueprints.UpdateEnvironmentBlueprintRequest, options?: RequestOptions): ApiPromise<UpdateEnvironmentBlueprintOutput, EnvironmentBlueprints.UpdateEnvironmentBlueprintError>`
- **Wire**: `PATCH /v2/domains/{domainIdentifier}/environment-blueprints/{identifier}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateEnvironmentBlueprintOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `EnvironmentBlueprints.UpdateEnvironmentBlueprintError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EnvironmentBlueprints.UpdateEnvironmentBlueprintRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsEnvironmentBlueprintsRequestUpdateEnvironmentBlueprint` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsEnvironmentBlueprintsRequestUpdateEnvironmentBlueprint` | `v2DomainsEnvironmentBlueprintsRequestUpdateEnvironmentBlueprintSchema` | `src/models/v2-domains-environment-blueprints-request-update-environment-blueprint.ts` |
| `UpdateEnvironmentBlueprintOutput` | `updateEnvironmentBlueprintOutputSchema` | `src/models/update-environment-blueprint-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

