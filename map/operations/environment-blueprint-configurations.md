<!-- Generated file — do not edit; regenerated with the SDK. -->

# EnvironmentBlueprintConfigurations — operations

Accessor: `client.environmentBlueprintConfigurations` · Source: `src/resources/environment-blueprint-configurations.ts` · 4 operations · Request and error types: namespace `EnvironmentBlueprintConfigurations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-datazone`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteEnvironmentBlueprintConfiguration

- **Signature**: `deleteEnvironmentBlueprintConfiguration(request: EnvironmentBlueprintConfigurations.DeleteEnvironmentBlueprintConfigurationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, EnvironmentBlueprintConfigurations.DeleteEnvironmentBlueprintConfigurationError>`
- **Wire**: `DELETE /v2/domains/{domainIdentifier}/environment-blueprint-configurations/{environmentBlueprintIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `EnvironmentBlueprintConfigurations.DeleteEnvironmentBlueprintConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"validationException"` [400] `ValidationException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EnvironmentBlueprintConfigurations.DeleteEnvironmentBlueprintConfigurationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `environmentBlueprintIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getEnvironmentBlueprintConfiguration

- **Signature**: `getEnvironmentBlueprintConfiguration(request: EnvironmentBlueprintConfigurations.GetEnvironmentBlueprintConfigurationRequest, options?: RequestOptions): ApiPromise<GetEnvironmentBlueprintConfigurationOutput, EnvironmentBlueprintConfigurations.GetEnvironmentBlueprintConfigurationError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/environment-blueprint-configurations/{environmentBlueprintIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetEnvironmentBlueprintConfigurationOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `EnvironmentBlueprintConfigurations.GetEnvironmentBlueprintConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EnvironmentBlueprintConfigurations.GetEnvironmentBlueprintConfigurationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `environmentBlueprintIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetEnvironmentBlueprintConfigurationOutput` | `getEnvironmentBlueprintConfigurationOutputSchema` | `src/models/get-environment-blueprint-configuration-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listEnvironmentBlueprintConfigurations

- **Signature**: `listEnvironmentBlueprintConfigurations(request: EnvironmentBlueprintConfigurations.ListEnvironmentBlueprintConfigurationsRequest, options?: RequestOptions): ApiPromise<ListEnvironmentBlueprintConfigurationsOutput, EnvironmentBlueprintConfigurations.ListEnvironmentBlueprintConfigurationsError>`
- **Wire**: `GET /v2/domains/{domainIdentifier}/environment-blueprint-configurations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListEnvironmentBlueprintConfigurationsOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `EnvironmentBlueprintConfigurations.ListEnvironmentBlueprintConfigurationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EnvironmentBlueprintConfigurations.ListEnvironmentBlueprintConfigurationsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListEnvironmentBlueprintConfigurationsOutput` | `listEnvironmentBlueprintConfigurationsOutputSchema` | `src/models/list-environment-blueprint-configurations-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### putEnvironmentBlueprintConfiguration

- **Signature**: `putEnvironmentBlueprintConfiguration(request: EnvironmentBlueprintConfigurations.PutEnvironmentBlueprintConfigurationRequest, options?: RequestOptions): ApiPromise<PutEnvironmentBlueprintConfigurationOutput, EnvironmentBlueprintConfigurations.PutEnvironmentBlueprintConfigurationError>`
- **Wire**: `PUT /v2/domains/{domainIdentifier}/environment-blueprint-configurations/{environmentBlueprintIdentifier}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PutEnvironmentBlueprintConfigurationOutput`
- **Error**: `AmazonDatazoneError` with `kind: "api"`, an instance of `EnvironmentBlueprintConfigurations.PutEnvironmentBlueprintConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EnvironmentBlueprintConfigurations.PutEnvironmentBlueprintConfigurationRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainIdentifier` | `path` | `string` | yes |
| `environmentBlueprintIdentifier` | `path` | `string` | yes |
| `body` | `body` | `V2DomainsEnvironmentBlueprintConfigurationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainsEnvironmentBlueprintConfigurationsRequest` | `v2DomainsEnvironmentBlueprintConfigurationsRequestSchema` | `src/models/v2-domains-environment-blueprint-configurations-request.ts` |
| `PutEnvironmentBlueprintConfigurationOutput` | `putEnvironmentBlueprintConfigurationOutputSchema` | `src/models/put-environment-blueprint-configuration-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

