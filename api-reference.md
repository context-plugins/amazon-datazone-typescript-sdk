# Reference

> Source: [AmazonDatazoneClient](src/client.ts)

## AccountPools

> Source: [AccountPools](src/resources/account-pools.ts)

<details>
<summary><code>createAccountPool(request: AccountPools.CreateAccountPoolRequest, options?: RequestOptions): ApiPromise&lt;CreateAccountPoolOutput, AccountPools.CreateAccountPoolError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an account pool.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accountPools.createAccountPool({ domainIdentifier: "some example string" });
  // TODO: Handle 'response' of type CreateAccountPoolOutput
} catch (err) {
  // TODO: Handle 'err' of type AccountPools.CreateAccountPoolError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accountPools
  .createAccountPool({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateAccountPoolOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain where the account pool is created. |
| <code>body?</code> | <code>[V2DomainsAccountPoolsRequest](src/models/v2-domains-account-pools-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accountPools.createAccountPool(request)`

- **OnSuccess**: <code>[CreateAccountPoolOutput](src/models/create-account-pool-output.ts)</code>
- **OnError**: throws <code>[AccountPools.CreateAccountPoolError](src/resources/account-pools.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accountPools.createAccountPool(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateAccountPoolOutput, AccountPools.CreateAccountPoolError&gt;</code>, with `result.value` of type <code>[CreateAccountPoolOutput](src/models/create-account-pool-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAccountPool(request: AccountPools.DeleteAccountPoolRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, AccountPools.DeleteAccountPoolError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an account pool.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accountPools.deleteAccountPool({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type AccountPools.DeleteAccountPoolError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accountPools
  .deleteAccountPool({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain where the account pool is deleted. |
| <code>identifier</code> | <code>string</code> | The ID of the account pool to be deleted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accountPools.deleteAccountPool(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[AccountPools.DeleteAccountPoolError](src/resources/account-pools.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accountPools.deleteAccountPool(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, AccountPools.DeleteAccountPoolError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAccountPool(request: AccountPools.GetAccountPoolRequest, options?: RequestOptions): ApiPromise&lt;GetAccountPoolOutput, AccountPools.GetAccountPoolError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the details of the account pool.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accountPools.getAccountPool({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type GetAccountPoolOutput
} catch (err) {
  // TODO: Handle 'err' of type AccountPools.GetAccountPoolError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accountPools
  .getAccountPool({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetAccountPoolOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain in which the account pool lives whose details are to be displayed. |
| <code>identifier</code> | <code>string</code> | The ID of the account pool whose details are to be displayed. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accountPools.getAccountPool(request)`

- **OnSuccess**: <code>[GetAccountPoolOutput](src/models/get-account-pool-output.ts)</code>
- **OnError**: throws <code>[AccountPools.GetAccountPoolError](src/resources/account-pools.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accountPools.getAccountPool(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetAccountPoolOutput, AccountPools.GetAccountPoolError&gt;</code>, with `result.value` of type <code>[GetAccountPoolOutput](src/models/get-account-pool-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAccountPools(request: AccountPools.ListAccountPoolsRequest, options?: RequestOptions): ApiPromise&lt;ListAccountPoolsOutput, AccountPools.ListAccountPoolsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists existing account pools.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accountPools.listAccountPools({ domainIdentifier: "some example string" });
  // TODO: Handle 'response' of type ListAccountPoolsOutput
} catch (err) {
  // TODO: Handle 'err' of type AccountPools.ListAccountPoolsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accountPools
  .listAccountPools({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAccountPoolsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain where exsting account pools are to be listed. |
| <code>name?</code> | <code>string</code> | The name of the account pool to be listed. |
| <code>sortBy?</code> | <code>[SortBy](src/models/sort-by.ts)</code> | The sort by mechanism in which the existing account pools are to be listed. |
| <code>sortOrder?</code> | <code>[SortOrder](src/models/sort-order.ts)</code> | The sort order in which the existing account pools are to be listed. |
| <code>nextToken?</code> | <code>string</code> | When the number of account pools is greater than the default value for the MaxResults parameter, or if you explicitly specify a value for MaxResults that is less than the number of account pools, the response includes a pagination token named NextToken. You can specify this NextToken value in a subsequent call to ListAccountPools to list the next set of account pools. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of account pools to return in a single call to ListAccountPools. When the number of account pools to be listed is greater than the value of MaxResults, the response contains a NextToken value that you can use in a subsequent call to ListAccountPools to list the next set of account pools. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accountPools.listAccountPools(request)`

- **OnSuccess**: <code>[ListAccountPoolsOutput](src/models/list-account-pools-output.ts)</code>
- **OnError**: throws <code>[AccountPools.ListAccountPoolsError](src/resources/account-pools.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accountPools.listAccountPools(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAccountPoolsOutput, AccountPools.ListAccountPoolsError&gt;</code>, with `result.value` of type <code>[ListAccountPoolsOutput](src/models/list-account-pools-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAccountPool(request: AccountPools.UpdateAccountPoolRequest, options?: RequestOptions): ApiPromise&lt;UpdateAccountPoolOutput, AccountPools.UpdateAccountPoolError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the account pool.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accountPools.updateAccountPool({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type UpdateAccountPoolOutput
} catch (err) {
  // TODO: Handle 'err' of type AccountPools.UpdateAccountPoolError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accountPools
  .updateAccountPool({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateAccountPoolOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The domain ID where the account pool that is to be updated lives. |
| <code>identifier</code> | <code>string</code> | The ID of the account pool that is to be updated. |
| <code>body?</code> | <code>[V2DomainsAccountPoolsRequestUpdateAccountPool](src/models/v2-domains-account-pools-request-update-account-pool.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accountPools.updateAccountPool(request)`

- **OnSuccess**: <code>[UpdateAccountPoolOutput](src/models/update-account-pool-output.ts)</code>
- **OnError**: throws <code>[AccountPools.UpdateAccountPoolError](src/resources/account-pools.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accountPools.updateAccountPool(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateAccountPoolOutput, AccountPools.UpdateAccountPoolError&gt;</code>, with `result.value` of type <code>[UpdateAccountPoolOutput](src/models/update-account-pool-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Actions

> Source: [Actions](src/resources/actions.ts)

<details>
<summary><code>createEnvironmentAction(request: Actions.CreateEnvironmentActionRequest, options?: RequestOptions): ApiPromise&lt;CreateEnvironmentActionOutput, Actions.CreateEnvironmentActionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an action for the environment, for example, creates a console link for an analytics tool that is available in this environment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.actions.createEnvironmentAction({
    domainIdentifier: "some example string",
    environmentIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type CreateEnvironmentActionOutput
} catch (err) {
  // TODO: Handle 'err' of type Actions.CreateEnvironmentActionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.actions
  .createEnvironmentAction({
    domainIdentifier: "some example string",
    environmentIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateEnvironmentActionOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain in which the environment action is created. |
| <code>environmentIdentifier</code> | <code>string</code> | The ID of the environment in which the environment action is created. |
| <code>body?</code> | <code>[V2DomainsEnvironmentsActionsRequest](src/models/v2-domains-environments-actions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.actions.createEnvironmentAction(request)`

- **OnSuccess**: <code>[CreateEnvironmentActionOutput](src/models/create-environment-action-output.ts)</code>
- **OnError**: throws <code>[Actions.CreateEnvironmentActionError](src/resources/actions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.actions.createEnvironmentAction(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateEnvironmentActionOutput, Actions.CreateEnvironmentActionError&gt;</code>, with `result.value` of type <code>[CreateEnvironmentActionOutput](src/models/create-environment-action-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteEnvironmentAction(request: Actions.DeleteEnvironmentActionRequest, options?: RequestOptions): ApiPromise&lt;string, Actions.DeleteEnvironmentActionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an action for the environment, for example, deletes a console link for an analytics tool that is available in this environment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.actions.deleteEnvironmentAction({
    domainIdentifier: "some example string",
    environmentIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Actions.DeleteEnvironmentActionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.actions
  .deleteEnvironmentAction({
    domainIdentifier: "some example string",
    environmentIdentifier: "some example string",
    identifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain in which an environment action is deleted. |
| <code>environmentIdentifier</code> | <code>string</code> | The ID of the environment where an environment action is deleted. |
| <code>identifier</code> | <code>string</code> | The ID of the environment action that is deleted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.actions.deleteEnvironmentAction(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Actions.DeleteEnvironmentActionError](src/resources/actions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.actions.deleteEnvironmentAction(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Actions.DeleteEnvironmentActionError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEnvironmentAction(request: Actions.GetEnvironmentActionRequest, options?: RequestOptions): ApiPromise&lt;GetEnvironmentActionOutput, Actions.GetEnvironmentActionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the specified environment action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.actions.getEnvironmentAction({
    domainIdentifier: "some example string",
    environmentIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type GetEnvironmentActionOutput
} catch (err) {
  // TODO: Handle 'err' of type Actions.GetEnvironmentActionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.actions
  .getEnvironmentAction({
    domainIdentifier: "some example string",
    environmentIdentifier: "some example string",
    identifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetEnvironmentActionOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain in which the GetEnvironmentAction API is invoked. |
| <code>environmentIdentifier</code> | <code>string</code> | The environment ID of the environment action. |
| <code>identifier</code> | <code>string</code> | The ID of the environment action |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.actions.getEnvironmentAction(request)`

- **OnSuccess**: <code>[GetEnvironmentActionOutput](src/models/get-environment-action-output.ts)</code>
- **OnError**: throws <code>[Actions.GetEnvironmentActionError](src/resources/actions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.actions.getEnvironmentAction(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetEnvironmentActionOutput, Actions.GetEnvironmentActionError&gt;</code>, with `result.value` of type <code>[GetEnvironmentActionOutput](src/models/get-environment-action-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listEnvironmentActions(request: Actions.ListEnvironmentActionsRequest, options?: RequestOptions): ApiPromise&lt;ListEnvironmentActionsOutput, Actions.ListEnvironmentActionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists existing environment actions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.actions.listEnvironmentActions({
    domainIdentifier: "some example string",
    environmentIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type ListEnvironmentActionsOutput
} catch (err) {
  // TODO: Handle 'err' of type Actions.ListEnvironmentActionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.actions
  .listEnvironmentActions({
    domainIdentifier: "some example string",
    environmentIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListEnvironmentActionsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain in which the environment actions are listed. |
| <code>environmentIdentifier</code> | <code>string</code> | The ID of the envrironment whose environment actions are listed. |
| <code>nextToken?</code> | <code>string</code> | When the number of environment actions is greater than the default value for the MaxResults parameter, or if you explicitly specify a value for MaxResults that is less than the number of environment actions, the response includes a pagination token named NextToken. You can specify this NextToken value in a subsequent call to ListEnvironmentActions to list the next set of environment actions. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of environment actions to return in a single call to ListEnvironmentActions. When the number of environment actions to be listed is greater than the value of MaxResults, the response contains a NextToken value that you can use in a subsequent call to ListEnvironmentActions to list the next set of environment actions. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.actions.listEnvironmentActions(request)`

- **OnSuccess**: <code>[ListEnvironmentActionsOutput](src/models/list-environment-actions-output.ts)</code>
- **OnError**: throws <code>[Actions.ListEnvironmentActionsError](src/resources/actions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.actions.listEnvironmentActions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListEnvironmentActionsOutput, Actions.ListEnvironmentActionsError&gt;</code>, with `result.value` of type <code>[ListEnvironmentActionsOutput](src/models/list-environment-actions-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateEnvironmentAction(request: Actions.UpdateEnvironmentActionRequest, options?: RequestOptions): ApiPromise&lt;UpdateEnvironmentActionOutput, Actions.UpdateEnvironmentActionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an environment action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.actions.updateEnvironmentAction({
    domainIdentifier: "some example string",
    environmentIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type UpdateEnvironmentActionOutput
} catch (err) {
  // TODO: Handle 'err' of type Actions.UpdateEnvironmentActionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.actions
  .updateEnvironmentAction({
    domainIdentifier: "some example string",
    environmentIdentifier: "some example string",
    identifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateEnvironmentActionOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The domain ID of the environment action. |
| <code>environmentIdentifier</code> | <code>string</code> | The environment ID of the environment action. |
| <code>identifier</code> | <code>string</code> | The ID of the environment action. |
| <code>body?</code> | <code>[V2DomainsEnvironmentsActionsIdentifierRequest](src/models/v2-domains-environments-actions-identifier-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.actions.updateEnvironmentAction(request)`

- **OnSuccess**: <code>[UpdateEnvironmentActionOutput](src/models/update-environment-action-output.ts)</code>
- **OnError**: throws <code>[Actions.UpdateEnvironmentActionError](src/resources/actions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.actions.updateEnvironmentAction(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateEnvironmentActionOutput, Actions.UpdateEnvironmentActionError&gt;</code>, with `result.value` of type <code>[UpdateEnvironmentActionOutput](src/models/update-environment-action-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AssetTypes

> Source: [AssetTypes](src/resources/asset-types.ts)

<details>
<summary><code>createAssetType(request: AssetTypes.CreateAssetTypeRequest, options?: RequestOptions): ApiPromise&lt;CreateAssetTypeOutput, AssetTypes.CreateAssetTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a custom asset type. Prerequisites: The formsInput field is required, however, can be passed as empty (e.g. -forms-input {}). You must have CreateAssetType permissions. The domain-identifier and owning-project-identifier must be valid and active. The name of the asset type must be unique within the domain — duplicate names will cause failure. JSON input must be valid — incorrect formatting causes Invalid JSON errors.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.assetTypes.createAssetType({ domainIdentifier: "some example string" });
  // TODO: Handle 'response' of type CreateAssetTypeOutput
} catch (err) {
  // TODO: Handle 'err' of type AssetTypes.CreateAssetTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assetTypes
  .createAssetType({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateAssetTypeOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The unique identifier of the Amazon DataZone domain where the custom asset type is being created. |
| <code>body?</code> | <code>[V2DomainsAssetTypesRequest](src/models/v2-domains-asset-types-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assetTypes.createAssetType(request)`

- **OnSuccess**: <code>[CreateAssetTypeOutput](src/models/create-asset-type-output.ts)</code>
- **OnError**: throws <code>[AssetTypes.CreateAssetTypeError](src/resources/asset-types.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assetTypes.createAssetType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateAssetTypeOutput, AssetTypes.CreateAssetTypeError&gt;</code>, with `result.value` of type <code>[CreateAssetTypeOutput](src/models/create-asset-type-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAssetType(request: AssetTypes.DeleteAssetTypeRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, AssetTypes.DeleteAssetTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an asset type in Amazon DataZone. Prerequisites: The asset type must exist in the domain. You must have DeleteAssetType permission. The asset type must not be in use (e.g., assigned to any asset). If used, deletion will fail. You should retrieve the asset type using get-asset-type to confirm its presence before deletion.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.assetTypes.deleteAssetType({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type AssetTypes.DeleteAssetTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assetTypes
  .deleteAssetType({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain in which the asset type is deleted. |
| <code>identifier</code> | <code>string</code> | The identifier of the asset type that is deleted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assetTypes.deleteAssetType(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[AssetTypes.DeleteAssetTypeError](src/resources/asset-types.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assetTypes.deleteAssetType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, AssetTypes.DeleteAssetTypeError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAssetType(request: AssetTypes.GetAssetTypeRequest, options?: RequestOptions): ApiPromise&lt;GetAssetTypeOutput, AssetTypes.GetAssetTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets an Amazon DataZone asset type. Asset types define the categories and characteristics of different kinds of data assets within Amazon DataZone.. They determine what metadata fields are required, what operations are possible, and how the asset integrates with other Amazon Web Services services. Asset types can range from built-in types like Amazon S3 buckets and Amazon Web Services Glue tables to custom types defined for specific organizational needs. Understanding asset types is crucial for properly organizing and managing different kinds of data resources. Prerequisites: The asset type with identifier must exist in the domain. ResourceNotFoundException. You must have the GetAssetType permission. Ensure the domain-identifier value is correct and accessible.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.assetTypes.getAssetType({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type GetAssetTypeOutput
} catch (err) {
  // TODO: Handle 'err' of type AssetTypes.GetAssetTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assetTypes
  .getAssetType({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetAssetTypeOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain in which the asset type exists. |
| <code>identifier</code> | <code>string</code> | The ID of the asset type. |
| <code>revision?</code> | <code>string</code> | The revision of the asset type. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assetTypes.getAssetType(request)`

- **OnSuccess**: <code>[GetAssetTypeOutput](src/models/get-asset-type-output.ts)</code>
- **OnError**: throws <code>[AssetTypes.GetAssetTypeError](src/resources/asset-types.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assetTypes.getAssetType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetAssetTypeOutput, AssetTypes.GetAssetTypeError&gt;</code>, with `result.value` of type <code>[GetAssetTypeOutput](src/models/get-asset-type-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Assets

> Source: [Assets](src/resources/assets.ts)

<details>
<summary><code>createAsset(request: Assets.CreateAssetRequest, options?: RequestOptions): ApiPromise&lt;CreateAssetOutput, Assets.CreateAssetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an asset in Amazon DataZone catalog. Before creating assets, make sure that the following requirements are met: --domain-identifier must refer to an existing domain. --owning-project-identifier must be a valid project within the domain. Asset type must be created beforehand using create-asset-type, or be a supported system-defined type. For more information, see create-asset-type. --type-revision (if used) must match a valid revision of the asset type. formsInput is required when it is associated as required in the asset-type. For more information, see create-form-type. Form content must include all required fields as per the form schema (e.g., bucketArn). You must invoke the following pre-requisite commands before invoking this API: CreateFormType CreateAssetType

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.assets.createAsset({ domainIdentifier: "some example string" });
  // TODO: Handle 'response' of type CreateAssetOutput
} catch (err) {
  // TODO: Handle 'err' of type Assets.CreateAssetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assets.createAsset({ domainIdentifier: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateAssetOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | Amazon DataZone domain where the asset is created. |
| <code>body?</code> | <code>[V2DomainsAssetsRequest](src/models/v2-domains-assets-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assets.createAsset(request)`

- **OnSuccess**: <code>[CreateAssetOutput](src/models/create-asset-output.ts)</code>
- **OnError**: throws <code>[Assets.CreateAssetError](src/resources/assets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assets.createAsset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateAssetOutput, Assets.CreateAssetError&gt;</code>, with `result.value` of type <code>[CreateAssetOutput](src/models/create-asset-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAsset(request: Assets.DeleteAssetRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Assets.DeleteAssetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an asset in Amazon DataZone. --domain-identifier must refer to a valid and existing domain. --identifier must refer to an existing asset in the specified domain. Asset must not be referenced in any existing asset filters. Asset must not be linked to any draft or published data product. User must have delete permissions for the domain and project.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.assets.deleteAsset({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Assets.DeleteAssetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assets
  .deleteAsset({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain in which the asset is deleted. |
| <code>identifier</code> | <code>string</code> | The identifier of the asset that is deleted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assets.deleteAsset(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Assets.DeleteAssetError](src/resources/assets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assets.deleteAsset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Assets.DeleteAssetError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAsset(request: Assets.GetAssetRequest, options?: RequestOptions): ApiPromise&lt;GetAssetOutput, Assets.GetAssetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets an Amazon DataZone asset. An asset is the fundamental building block in Amazon DataZone, representing any data resource that needs to be cataloged and managed. It can take many forms, from Amazon S3 buckets and database tables to dashboards and machine learning models. Each asset contains comprehensive metadata about the resource, including its location, schema, ownership, and lineage information. Assets are essential for organizing and managing data resources across an organization, making them discoverable and usable while maintaining proper governance. Before using the Amazon DataZone GetAsset command, ensure the following prerequisites are met: Domain identifier must exist and be valid Asset identifier must exist User must have the required permissions to perform the action

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.assets.getAsset({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type GetAssetOutput
} catch (err) {
  // TODO: Handle 'err' of type Assets.GetAssetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assets
  .getAsset({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetAssetOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain to which the asset belongs. |
| <code>identifier</code> | <code>string</code> | The ID of the Amazon DataZone asset. This parameter supports either the value of assetId or externalIdentifier as input. If you are passing the value of externalIdentifier, you must prefix this value with externalIdentifer%2F. |
| <code>revision?</code> | <code>string</code> | The revision of the Amazon DataZone asset. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assets.getAsset(request)`

- **OnSuccess**: <code>[GetAssetOutput](src/models/get-asset-output.ts)</code>
- **OnError**: throws <code>[Assets.GetAssetError](src/resources/assets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assets.getAsset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetAssetOutput, Assets.GetAssetError&gt;</code>, with `result.value` of type <code>[GetAssetOutput](src/models/get-asset-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Connections

> Source: [Connections](src/resources/connections.ts)

<details>
<summary><code>createConnection(request: Connections.CreateConnectionRequest, options?: RequestOptions): ApiPromise&lt;CreateConnectionOutput, Connections.CreateConnectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new connection. In Amazon DataZone, a connection enables you to connect your resources (domains, projects, and environments) to external resources and services.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.connections.createConnection({ domainIdentifier: "some example string" });
  // TODO: Handle 'response' of type CreateConnectionOutput
} catch (err) {
  // TODO: Handle 'err' of type Connections.CreateConnectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connections
  .createConnection({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateConnectionOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain where the connection is created. |
| <code>body?</code> | <code>[V2DomainsConnectionsRequest](src/models/v2-domains-connections-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connections.createConnection(request)`

- **OnSuccess**: <code>[CreateConnectionOutput](src/models/create-connection-output.ts)</code>
- **OnError**: throws <code>[Connections.CreateConnectionError](src/resources/connections.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connections.createConnection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateConnectionOutput, Connections.CreateConnectionError&gt;</code>, with `result.value` of type <code>[CreateConnectionOutput](src/models/create-connection-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteConnection(request: Connections.DeleteConnectionRequest, options?: RequestOptions): ApiPromise&lt;DeleteConnectionOutput, Connections.DeleteConnectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes and connection. In Amazon DataZone, a connection enables you to connect your resources (domains, projects, and environments) to external resources and services.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.connections.deleteConnection({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type DeleteConnectionOutput
} catch (err) {
  // TODO: Handle 'err' of type Connections.DeleteConnectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connections
  .deleteConnection({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteConnectionOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain where the connection is deleted. |
| <code>identifier</code> | <code>string</code> | The ID of the connection that is deleted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connections.deleteConnection(request)`

- **OnSuccess**: <code>[DeleteConnectionOutput](src/models/delete-connection-output.ts)</code>
- **OnError**: throws <code>[Connections.DeleteConnectionError](src/resources/connections.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connections.deleteConnection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteConnectionOutput, Connections.DeleteConnectionError&gt;</code>, with `result.value` of type <code>[DeleteConnectionOutput](src/models/delete-connection-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getConnection(request: Connections.GetConnectionRequest, options?: RequestOptions): ApiPromise&lt;GetConnectionOutput, Connections.GetConnectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a connection. In Amazon DataZone, a connection enables you to connect your resources (domains, projects, and environments) to external resources and services.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.connections.getConnection({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type GetConnectionOutput
} catch (err) {
  // TODO: Handle 'err' of type Connections.GetConnectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connections
  .getConnection({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetConnectionOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain where we get the connection. |
| <code>identifier</code> | <code>string</code> | The connection ID. |
| <code>withSecret?</code> | <code>boolean</code> | Specifies whether a connection has a secret. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connections.getConnection(request)`

- **OnSuccess**: <code>[GetConnectionOutput](src/models/get-connection-output.ts)</code>
- **OnError**: throws <code>[Connections.GetConnectionError](src/resources/connections.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connections.getConnection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetConnectionOutput, Connections.GetConnectionError&gt;</code>, with `result.value` of type <code>[GetConnectionOutput](src/models/get-connection-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listConnections(request: Connections.ListConnectionsRequest, options?: RequestOptions): ApiPromise&lt;ListConnectionsOutput, Connections.ListConnectionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists connections. In Amazon DataZone, a connection enables you to connect your resources (domains, projects, and environments) to external resources and services.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.connections.listConnections({ domainIdentifier: "some example string" });
  // TODO: Handle 'response' of type ListConnectionsOutput
} catch (err) {
  // TODO: Handle 'err' of type Connections.ListConnectionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connections
  .listConnections({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListConnectionsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain where you want to list connections. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of connections to return in a single call to ListConnections. When the number of connections to be listed is greater than the value of MaxResults, the response contains a NextToken value that you can use in a subsequent call to ListConnections to list the next set of connections. |
| <code>nextToken?</code> | <code>string</code> | When the number of connections is greater than the default value for the MaxResults parameter, or if you explicitly specify a value for MaxResults that is less than the number of connections, the response includes a pagination token named NextToken. You can specify this NextToken value in a subsequent call to ListConnections to list the next set of connections. |
| <code>sortBy?</code> | <code>[SortBy](src/models/sort-by.ts)</code> | Specifies how you want to sort the listed connections. |
| <code>sortOrder?</code> | <code>[SortOrder](src/models/sort-order.ts)</code> | Specifies the sort order for the listed connections. |
| <code>name?</code> | <code>string</code> | The name of the connection. |
| <code>environmentIdentifier?</code> | <code>string</code> | The ID of the environment where you want to list connections. |
| <code>projectIdentifier?</code> | <code>string</code> | The ID of the project where you want to list connections. |
| <code>type?</code> | <code>[TypeListConnections](src/models/type-list-connections.ts)</code> | The type of connection. |
| <code>scope?</code> | <code>[ScopeListConnections](src/models/scope-list-connections.ts)</code> | The scope of the connection. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connections.listConnections(request)`

- **OnSuccess**: <code>[ListConnectionsOutput](src/models/list-connections-output.ts)</code>
- **OnError**: throws <code>[Connections.ListConnectionsError](src/resources/connections.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connections.listConnections(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListConnectionsOutput, Connections.ListConnectionsError&gt;</code>, with `result.value` of type <code>[ListConnectionsOutput](src/models/list-connections-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateConnection(request: Connections.UpdateConnectionRequest, options?: RequestOptions): ApiPromise&lt;UpdateConnectionOutput, Connections.UpdateConnectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a connection. In Amazon DataZone, a connection enables you to connect your resources (domains, projects, and environments) to external resources and services.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.connections.updateConnection({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type UpdateConnectionOutput
} catch (err) {
  // TODO: Handle 'err' of type Connections.UpdateConnectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connections
  .updateConnection({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateConnectionOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain where a connection is to be updated. |
| <code>identifier</code> | <code>string</code> | The ID of the connection to be updated. |
| <code>body?</code> | <code>[V2DomainsConnectionsRequestUpdateConnection](src/models/v2-domains-connections-request-update-connection.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connections.updateConnection(request)`

- **OnSuccess**: <code>[UpdateConnectionOutput](src/models/update-connection-output.ts)</code>
- **OnError**: throws <code>[Connections.UpdateConnectionError](src/resources/connections.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connections.updateConnection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateConnectionOutput, Connections.UpdateConnectionError&gt;</code>, with `result.value` of type <code>[UpdateConnectionOutput](src/models/update-connection-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DataExportConfiguration

> Source: [DataExportConfiguration](src/resources/data-export-configuration.ts)

<details>
<summary><code>deleteDataExportConfiguration(request: DataExportConfiguration.DeleteDataExportConfigurationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, DataExportConfiguration.DeleteDataExportConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes data export configuration for a domain. This operation does not delete the S3 table created by the PutDataExportConfiguration operation. To temporarily disable export without deleting the configuration, use the PutDataExportConfiguration operation with the --no-enable-export flag instead. This allows you to re-enable export for the same domain using the --enable-export flag without deleting S3 table.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataExportConfiguration.deleteDataExportConfiguration({
    domainIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type DataExportConfiguration.DeleteDataExportConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataExportConfiguration
  .deleteDataExportConfiguration({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The domain ID for which you want to delete the data export configuration. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataExportConfiguration.deleteDataExportConfiguration(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[DataExportConfiguration.DeleteDataExportConfigurationError](src/resources/data-export-configuration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataExportConfiguration.deleteDataExportConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, DataExportConfiguration.DeleteDataExportConfigurationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDataExportConfiguration(request: DataExportConfiguration.GetDataExportConfigurationRequest, options?: RequestOptions): ApiPromise&lt;GetDataExportConfigurationOutput, DataExportConfiguration.GetDataExportConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets data export configuration details.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataExportConfiguration.getDataExportConfiguration({
    domainIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type GetDataExportConfigurationOutput
} catch (err) {
  // TODO: Handle 'err' of type DataExportConfiguration.GetDataExportConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataExportConfiguration
  .getDataExportConfiguration({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetDataExportConfigurationOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain where you want to get the data export configuration details. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataExportConfiguration.getDataExportConfiguration(request)`

- **OnSuccess**: <code>[GetDataExportConfigurationOutput](src/models/get-data-export-configuration-output.ts)</code>
- **OnError**: throws <code>[DataExportConfiguration.GetDataExportConfigurationError](src/resources/data-export-configuration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataExportConfiguration.getDataExportConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetDataExportConfigurationOutput, DataExportConfiguration.GetDataExportConfigurationError&gt;</code>, with `result.value` of type <code>[GetDataExportConfigurationOutput](src/models/get-data-export-configuration-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putDataExportConfiguration(request: DataExportConfiguration.PutDataExportConfigurationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, DataExportConfiguration.PutDataExportConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates data export configuration details. If you want to temporarily disable export and later re-enable it for the same domain, use the --no-enable-export flag to disable and the --enable-export flag to re-enable. This preserves the configuration and allows you to re-enable export without deleting S3 table. You can enable asset metadata export for only one domain per account per Region. To enable export for a different domain, complete the following steps: Delete the export configuration for the currently enabled domain using the DeleteDataExportConfiguration operation. Delete the asset S3 table under the aws-sagemaker-catalog S3 table bucket. We recommend backing up the S3 table before deletion. Call the PutDataExportConfiguration API to enable export for the new domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataExportConfiguration.putDataExportConfiguration({
    domainIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type DataExportConfiguration.PutDataExportConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataExportConfiguration
  .putDataExportConfiguration({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The domain ID for which you want to create data export configuration details. |
| <code>body?</code> | <code>[V2DomainsDataExportConfigurationRequest](src/models/v2-domains-data-export-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataExportConfiguration.putDataExportConfiguration(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[DataExportConfiguration.PutDataExportConfigurationError](src/resources/data-export-configuration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataExportConfiguration.putDataExportConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, DataExportConfiguration.PutDataExportConfigurationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DataProducts

> Source: [DataProducts](src/resources/data-products.ts)

<details>
<summary><code>createDataProduct(request: DataProducts.CreateDataProductRequest, options?: RequestOptions): ApiPromise&lt;CreateDataProductOutput, DataProducts.CreateDataProductError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a data product. A data product is a comprehensive package that combines data assets with their associated metadata, documentation, and access controls. It's designed to serve specific business needs or use cases, making it easier for users to find and consume data appropriately. Data products include important information about data quality, freshness, and usage guidelines, effectively bridging the gap between data producers and consumers while ensuring proper governance. Prerequisites: The domain must exist and be accessible. The owning project must be valid and active. The name must be unique within the domain (no existing data product with the same name). User must have create permissions for data products in the project.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataProducts.createDataProduct({ domainIdentifier: "some example string" });
  // TODO: Handle 'response' of type CreateDataProductOutput
} catch (err) {
  // TODO: Handle 'err' of type DataProducts.CreateDataProductError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataProducts
  .createDataProduct({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateDataProductOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain where the data product is created. |
| <code>body?</code> | <code>[V2DomainsDataProductsRequest](src/models/v2-domains-data-products-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataProducts.createDataProduct(request)`

- **OnSuccess**: <code>[CreateDataProductOutput](src/models/create-data-product-output.ts)</code>
- **OnError**: throws <code>[DataProducts.CreateDataProductError](src/resources/data-products.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataProducts.createDataProduct(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateDataProductOutput, DataProducts.CreateDataProductError&gt;</code>, with `result.value` of type <code>[CreateDataProductOutput](src/models/create-data-product-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDataProduct(request: DataProducts.DeleteDataProductRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, DataProducts.DeleteDataProductError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a data product in Amazon DataZone. Prerequisites: The data product must exist and not be deleted or archived. The user must have delete permissions for the data product. Domain and project must be active.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataProducts.deleteDataProduct({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type DataProducts.DeleteDataProductError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataProducts
  .deleteDataProduct({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain in which the data product is deleted. |
| <code>identifier</code> | <code>string</code> | The identifier of the data product that is deleted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataProducts.deleteDataProduct(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[DataProducts.DeleteDataProductError](src/resources/data-products.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataProducts.deleteDataProduct(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, DataProducts.DeleteDataProductError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDataProduct(request: DataProducts.GetDataProductRequest, options?: RequestOptions): ApiPromise&lt;GetDataProductOutput, DataProducts.GetDataProductError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the data product. Prerequisites: The data product ID must exist. The domain must be valid and accessible. User must have read or discovery permissions for the data product.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataProducts.getDataProduct({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type GetDataProductOutput
} catch (err) {
  // TODO: Handle 'err' of type DataProducts.GetDataProductError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataProducts
  .getDataProduct({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetDataProductOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain where the data product lives. |
| <code>identifier</code> | <code>string</code> | The ID of the data product. |
| <code>revision?</code> | <code>string</code> | The revision of the data product. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataProducts.getDataProduct(request)`

- **OnSuccess**: <code>[GetDataProductOutput](src/models/get-data-product-output.ts)</code>
- **OnError**: throws <code>[DataProducts.GetDataProductError](src/resources/data-products.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataProducts.getDataProduct(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetDataProductOutput, DataProducts.GetDataProductError&gt;</code>, with `result.value` of type <code>[GetDataProductOutput](src/models/get-data-product-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DataSources

> Source: [DataSources](src/resources/data-sources.ts)

<details>
<summary><code>createDataSource(request: DataSources.CreateDataSourceRequest, options?: RequestOptions): ApiPromise&lt;CreateDataSourceOutput, DataSources.CreateDataSourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an Amazon DataZone data source.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataSources.createDataSource({ domainIdentifier: "some example string" });
  // TODO: Handle 'response' of type CreateDataSourceOutput
} catch (err) {
  // TODO: Handle 'err' of type DataSources.CreateDataSourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataSources
  .createDataSource({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateDataSourceOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain where the data source is created. |
| <code>body?</code> | <code>[V2DomainsDataSourcesRequest](src/models/v2-domains-data-sources-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataSources.createDataSource(request)`

- **OnSuccess**: <code>[CreateDataSourceOutput](src/models/create-data-source-output.ts)</code>
- **OnError**: throws <code>[DataSources.CreateDataSourceError](src/resources/data-sources.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataSources.createDataSource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateDataSourceOutput, DataSources.CreateDataSourceError&gt;</code>, with `result.value` of type <code>[CreateDataSourceOutput](src/models/create-data-source-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDataSource(request: DataSources.DeleteDataSourceRequest, options?: RequestOptions): ApiPromise&lt;DeleteDataSourceOutput, DataSources.DeleteDataSourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a data source in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataSources.deleteDataSource({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type DeleteDataSourceOutput
} catch (err) {
  // TODO: Handle 'err' of type DataSources.DeleteDataSourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataSources
  .deleteDataSource({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteDataSourceOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain in which the data source is deleted. |
| <code>identifier</code> | <code>string</code> | The identifier of the data source that is deleted. |
| <code>clientToken?</code> | <code>string</code> | A unique, case-sensitive identifier that is provided to ensure the idempotency of the request. |
| <code>retainPermissionsOnRevokeFailure?</code> | <code>boolean</code> | Specifies that the granted permissions are retained in case of a self-subscribe functionality failure for a data source. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataSources.deleteDataSource(request)`

- **OnSuccess**: <code>[DeleteDataSourceOutput](src/models/delete-data-source-output.ts)</code>
- **OnError**: throws <code>[DataSources.DeleteDataSourceError](src/resources/data-sources.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataSources.deleteDataSource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteDataSourceOutput, DataSources.DeleteDataSourceError&gt;</code>, with `result.value` of type <code>[DeleteDataSourceOutput](src/models/delete-data-source-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDataSource(request: DataSources.GetDataSourceRequest, options?: RequestOptions): ApiPromise&lt;GetDataSourceOutput, DataSources.GetDataSourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets an Amazon DataZone data source.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataSources.getDataSource({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type GetDataSourceOutput
} catch (err) {
  // TODO: Handle 'err' of type DataSources.GetDataSourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataSources
  .getDataSource({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetDataSourceOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain in which the data source exists. |
| <code>identifier</code> | <code>string</code> | The ID of the Amazon DataZone data source. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataSources.getDataSource(request)`

- **OnSuccess**: <code>[GetDataSourceOutput](src/models/get-data-source-output.ts)</code>
- **OnError**: throws <code>[DataSources.GetDataSourceError](src/resources/data-sources.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataSources.getDataSource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetDataSourceOutput, DataSources.GetDataSourceError&gt;</code>, with `result.value` of type <code>[GetDataSourceOutput](src/models/get-data-source-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDataSources(request: DataSources.ListDataSourcesRequest, options?: RequestOptions): ApiPromise&lt;ListDataSourcesOutput, DataSources.ListDataSourcesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists data sources in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataSources.listDataSources({
    domainIdentifier: "some example string",
    projectIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type ListDataSourcesOutput
} catch (err) {
  // TODO: Handle 'err' of type DataSources.ListDataSourcesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataSources
  .listDataSources({ domainIdentifier: "some example string", projectIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDataSourcesOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain in which to list the data sources. |
| <code>projectIdentifier</code> | <code>string</code> | The identifier of the project in which to list data sources. |
| <code>environmentIdentifier?</code> | <code>string</code> | The identifier of the environment in which to list the data sources. |
| <code>connectionIdentifier?</code> | <code>string</code> | The ID of the connection. |
| <code>type?</code> | <code>string</code> | The type of the data source. |
| <code>status?</code> | <code>[StatusListDataSources](src/models/status-list-data-sources.ts)</code> | The status of the data source. |
| <code>name?</code> | <code>string</code> | The name of the data source. |
| <code>nextToken?</code> | <code>string</code> | When the number of data sources is greater than the default value for the MaxResults parameter, or if you explicitly specify a value for MaxResults that is less than the number of data sources, the response includes a pagination token named NextToken. You can specify this NextToken value in a subsequent call to ListDataSources to list the next set of data sources. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of data sources to return in a single call to ListDataSources. When the number of data sources to be listed is greater than the value of MaxResults, the response contains a NextToken value that you can use in a subsequent call to ListDataSources to list the next set of data sources. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataSources.listDataSources(request)`

- **OnSuccess**: <code>[ListDataSourcesOutput](src/models/list-data-sources-output.ts)</code>
- **OnError**: throws <code>[DataSources.ListDataSourcesError](src/resources/data-sources.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataSources.listDataSources(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDataSourcesOutput, DataSources.ListDataSourcesError&gt;</code>, with `result.value` of type <code>[ListDataSourcesOutput](src/models/list-data-sources-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDataSource(request: DataSources.UpdateDataSourceRequest, options?: RequestOptions): ApiPromise&lt;UpdateDataSourceOutput, DataSources.UpdateDataSourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the specified data source in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataSources.updateDataSource({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type UpdateDataSourceOutput
} catch (err) {
  // TODO: Handle 'err' of type DataSources.UpdateDataSourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataSources
  .updateDataSource({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateDataSourceOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the domain in which to update a data source. |
| <code>identifier</code> | <code>string</code> | The identifier of the data source to be updated. |
| <code>body?</code> | <code>[V2DomainsDataSourcesRequestUpdateDataSource](src/models/v2-domains-data-sources-request-update-data-source.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataSources.updateDataSource(request)`

- **OnSuccess**: <code>[UpdateDataSourceOutput](src/models/update-data-source-output.ts)</code>
- **OnError**: throws <code>[DataSources.UpdateDataSourceError](src/resources/data-sources.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataSources.updateDataSource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateDataSourceOutput, DataSources.UpdateDataSourceError&gt;</code>, with `result.value` of type <code>[UpdateDataSourceOutput](src/models/update-data-source-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Designations

> Source: [Designations](src/resources/designations.ts)

<details>
<summary><code>createDesignation(request: Designations.CreateDesignationRequest, options?: RequestOptions): ApiPromise&lt;CreateDesignationOutput, Designations.CreateDesignationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new user-defined designation with a Cedar permit policy. The designation defines a named role that can be assigned to project members through CreateProjectMembership or granted through AddPolicyGrant.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.designations.createDesignation({ domainIdentifier: "some example string" });
  // TODO: Handle 'response' of type CreateDesignationOutput
} catch (err) {
  // TODO: Handle 'err' of type Designations.CreateDesignationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.designations
  .createDesignation({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateDesignationOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain in which the designation is created. |
| <code>body?</code> | <code>[V2DomainsDesignationsRequest](src/models/v2-domains-designations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.designations.createDesignation(request)`

- **OnSuccess**: <code>[CreateDesignationOutput](src/models/create-designation-output.ts)</code>
- **OnError**: throws <code>[Designations.CreateDesignationError](src/resources/designations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.designations.createDesignation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateDesignationOutput, Designations.CreateDesignationError&gt;</code>, with `result.value` of type <code>[CreateDesignationOutput](src/models/create-designation-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDesignation(request: Designations.DeleteDesignationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Designations.DeleteDesignationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a user-created designation. Managed designations cannot be deleted. The call fails if the designation has deletionProtection enabled or if any project member still holds it. This operation is idempotent.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.designations.deleteDesignation({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Designations.DeleteDesignationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.designations
  .deleteDesignation({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain that contains the designation to delete. |
| <code>identifier</code> | <code>string</code> | The unique ID of the designation to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.designations.deleteDesignation(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Designations.DeleteDesignationError](src/resources/designations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.designations.deleteDesignation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Designations.DeleteDesignationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDesignation(request: Designations.GetDesignationRequest, options?: RequestOptions): ApiPromise&lt;GetDesignationOutput, Designations.GetDesignationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the details of a designation, including its Cedar permit policy. Returns the full designation record for both system-managed and user-created designations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.designations.getDesignation({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type GetDesignationOutput
} catch (err) {
  // TODO: Handle 'err' of type Designations.GetDesignationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.designations
  .getDesignation({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetDesignationOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain that contains the designation. |
| <code>identifier</code> | <code>string</code> | The unique ID of the designation to retrieve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.designations.getDesignation(request)`

- **OnSuccess**: <code>[GetDesignationOutput](src/models/get-designation-output.ts)</code>
- **OnError**: throws <code>[Designations.GetDesignationError](src/resources/designations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.designations.getDesignation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetDesignationOutput, Designations.GetDesignationError&gt;</code>, with `result.value` of type <code>[GetDesignationOutput](src/models/get-designation-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDesignations(request: Designations.ListDesignationsRequest, options?: RequestOptions): ApiPromise&lt;ListDesignationsOutput, Designations.ListDesignationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the designations in a domain. The response returns system-managed designations first, followed by user-created designations in alphabetical order by name. Results are paginated. Use nextToken to retrieve additional pages of results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.designations.listDesignations({ domainIdentifier: "some example string" });
  // TODO: Handle 'response' of type ListDesignationsOutput
} catch (err) {
  // TODO: Handle 'err' of type Designations.ListDesignationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.designations
  .listDesignations({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDesignationsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain that contains the designations to list. |
| <code>nextToken?</code> | <code>string</code> | If the results exceed the value of MaxResults, the previous call returns a pagination token. Specify this token in a subsequent call to ListDesignations to retrieve the next set of results. If not specified, the operation returns the first page of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of designations to return in a single call to ListDesignations. If the number of designations exceeds MaxResults, the response includes a NextToken value. Use that token in a subsequent call to ListDesignations to retrieve the next set of designations. The default value is 20. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.designations.listDesignations(request)`

- **OnSuccess**: <code>[ListDesignationsOutput](src/models/list-designations-output.ts)</code>
- **OnError**: throws <code>[Designations.ListDesignationsError](src/resources/designations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.designations.listDesignations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDesignationsOutput, Designations.ListDesignationsError&gt;</code>, with `result.value` of type <code>[ListDesignationsOutput](src/models/list-designations-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDesignation(request: Designations.UpdateDesignationRequest, options?: RequestOptions): ApiPromise&lt;UpdateDesignationOutput, Designations.UpdateDesignationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing user-created designation. Managed designations cannot be modified. Omit a field to leave its current value unchanged.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.designations.updateDesignation({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type UpdateDesignationOutput
} catch (err) {
  // TODO: Handle 'err' of type Designations.UpdateDesignationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.designations
  .updateDesignation({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateDesignationOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain that contains the designation to update. |
| <code>identifier</code> | <code>string</code> | The unique ID of the designation to update. |
| <code>body?</code> | <code>[V2DomainsDesignationsRequestUpdateDesignation](src/models/v2-domains-designations-request-update-designation.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.designations.updateDesignation(request)`

- **OnSuccess**: <code>[UpdateDesignationOutput](src/models/update-designation-output.ts)</code>
- **OnError**: throws <code>[Designations.UpdateDesignationError](src/resources/designations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.designations.updateDesignation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateDesignationOutput, Designations.UpdateDesignationError&gt;</code>, with `result.value` of type <code>[UpdateDesignationOutput](src/models/update-designation-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DomainUnits

> Source: [DomainUnits](src/resources/domain-units.ts)

<details>
<summary><code>createDomainUnit(request: DomainUnits.CreateDomainUnitRequest, options?: RequestOptions): ApiPromise&lt;CreateDomainUnitOutput, DomainUnits.CreateDomainUnitError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a domain unit in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domainUnits.createDomainUnit({ domainIdentifier: "some example string" });
  // TODO: Handle 'response' of type CreateDomainUnitOutput
} catch (err) {
  // TODO: Handle 'err' of type DomainUnits.CreateDomainUnitError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domainUnits
  .createDomainUnit({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateDomainUnitOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain where you want to crate a domain unit. |
| <code>body?</code> | <code>[V2DomainsDomainUnitsRequest](src/models/v2-domains-domain-units-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domainUnits.createDomainUnit(request)`

- **OnSuccess**: <code>[CreateDomainUnitOutput](src/models/create-domain-unit-output.ts)</code>
- **OnError**: throws <code>[DomainUnits.CreateDomainUnitError](src/resources/domain-units.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domainUnits.createDomainUnit(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateDomainUnitOutput, DomainUnits.CreateDomainUnitError&gt;</code>, with `result.value` of type <code>[CreateDomainUnitOutput](src/models/create-domain-unit-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDomainUnit(request: DomainUnits.DeleteDomainUnitRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, DomainUnits.DeleteDomainUnitError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a domain unit.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domainUnits.deleteDomainUnit({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type DomainUnits.DeleteDomainUnitError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domainUnits
  .deleteDomainUnit({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain where you want to delete a domain unit. |
| <code>identifier</code> | <code>string</code> | The ID of the domain unit that you want to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domainUnits.deleteDomainUnit(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[DomainUnits.DeleteDomainUnitError](src/resources/domain-units.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domainUnits.deleteDomainUnit(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, DomainUnits.DeleteDomainUnitError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDomainUnit(request: DomainUnits.GetDomainUnitRequest, options?: RequestOptions): ApiPromise&lt;GetDomainUnitOutput, DomainUnits.GetDomainUnitError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the details of the specified domain unit.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domainUnits.getDomainUnit({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type GetDomainUnitOutput
} catch (err) {
  // TODO: Handle 'err' of type DomainUnits.GetDomainUnitError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domainUnits
  .getDomainUnit({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetDomainUnitOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain where you want to get a domain unit. |
| <code>identifier</code> | <code>string</code> | The identifier of the domain unit that you want to get. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domainUnits.getDomainUnit(request)`

- **OnSuccess**: <code>[GetDomainUnitOutput](src/models/get-domain-unit-output.ts)</code>
- **OnError**: throws <code>[DomainUnits.GetDomainUnitError](src/resources/domain-units.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domainUnits.getDomainUnit(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetDomainUnitOutput, DomainUnits.GetDomainUnitError&gt;</code>, with `result.value` of type <code>[GetDomainUnitOutput](src/models/get-domain-unit-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDomainUnitsForParent(request: DomainUnits.ListDomainUnitsForParentRequest, options?: RequestOptions): ApiPromise&lt;ListDomainUnitsForParentOutput, DomainUnits.ListDomainUnitsForParentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists child domain units for the specified parent domain unit.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domainUnits.listDomainUnitsForParent({
    domainIdentifier: "some example string",
    parentDomainUnitIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type ListDomainUnitsForParentOutput
} catch (err) {
  // TODO: Handle 'err' of type DomainUnits.ListDomainUnitsForParentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domainUnits
  .listDomainUnitsForParent({
    domainIdentifier: "some example string",
    parentDomainUnitIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDomainUnitsForParentOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain in which you want to list domain units for a parent domain unit. |
| <code>parentDomainUnitIdentifier</code> | <code>string</code> | The ID of the parent domain unit. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of domain units to return in a single call to ListDomainUnitsForParent. When the number of domain units to be listed is greater than the value of MaxResults, the response contains a NextToken value that you can use in a subsequent call to ListDomainUnitsForParent to list the next set of domain units. |
| <code>nextToken?</code> | <code>string</code> | When the number of domain units is greater than the default value for the MaxResults parameter, or if you explicitly specify a value for MaxResults that is less than the number of domain units, the response includes a pagination token named NextToken. You can specify this NextToken value in a subsequent call to ListDomainUnitsForParent to list the next set of domain units. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domainUnits.listDomainUnitsForParent(request)`

- **OnSuccess**: <code>[ListDomainUnitsForParentOutput](src/models/list-domain-units-for-parent-output.ts)</code>
- **OnError**: throws <code>[DomainUnits.ListDomainUnitsForParentError](src/resources/domain-units.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domainUnits.listDomainUnitsForParent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDomainUnitsForParentOutput, DomainUnits.ListDomainUnitsForParentError&gt;</code>, with `result.value` of type <code>[ListDomainUnitsForParentOutput](src/models/list-domain-units-for-parent-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDomainUnit(request: DomainUnits.UpdateDomainUnitRequest, options?: RequestOptions): ApiPromise&lt;UpdateDomainUnitOutput, DomainUnits.UpdateDomainUnitError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the domain unit.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domainUnits.updateDomainUnit({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type UpdateDomainUnitOutput
} catch (err) {
  // TODO: Handle 'err' of type DomainUnits.UpdateDomainUnitError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domainUnits
  .updateDomainUnit({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateDomainUnitOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain where you want to update a domain unit. |
| <code>identifier</code> | <code>string</code> | The ID of the domain unit that you want to update. |
| <code>body?</code> | <code>[V2DomainsDomainUnitsRequestUpdateDomainUnit](src/models/v2-domains-domain-units-request-update-domain-unit.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domainUnits.updateDomainUnit(request)`

- **OnSuccess**: <code>[UpdateDomainUnitOutput](src/models/update-domain-unit-output.ts)</code>
- **OnError**: throws <code>[DomainUnits.UpdateDomainUnitError](src/resources/domain-units.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domainUnits.updateDomainUnit(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateDomainUnitOutput, DomainUnits.UpdateDomainUnitError&gt;</code>, with `result.value` of type <code>[UpdateDomainUnitOutput](src/models/update-domain-unit-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Domains

> Source: [Domains](src/resources/domains.ts)

<details>
<summary><code>createDomain(request?: Domains.CreateDomainRequest, options?: RequestOptions): ApiPromise&lt;CreateDomainOutput, Domains.CreateDomainError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an Amazon DataZone domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domains.createDomain();
  // TODO: Handle 'response' of type CreateDomainOutput
} catch (err) {
  // TODO: Handle 'err' of type Domains.CreateDomainError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domains.createDomain().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateDomainOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[V2DomainsRequest](src/models/v2-domains-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domains.createDomain(request)`

- **OnSuccess**: <code>[CreateDomainOutput](src/models/create-domain-output.ts)</code>
- **OnError**: throws <code>[Domains.CreateDomainError](src/resources/domains.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domains.createDomain(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateDomainOutput, Domains.CreateDomainError&gt;</code>, with `result.value` of type <code>[CreateDomainOutput](src/models/create-domain-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDomain(request: Domains.DeleteDomainRequest, options?: RequestOptions): ApiPromise&lt;DeleteDomainOutput, Domains.DeleteDomainError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a Amazon DataZone domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domains.deleteDomain({ identifier: "some example string" });
  // TODO: Handle 'response' of type DeleteDomainOutput
} catch (err) {
  // TODO: Handle 'err' of type Domains.DeleteDomainError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domains.deleteDomain({ identifier: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteDomainOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | The identifier of the Amazon Web Services domain that is to be deleted. |
| <code>clientToken?</code> | <code>string</code> | A unique, case-sensitive identifier that is provided to ensure the idempotency of the request. |
| <code>skipDeletionCheck?</code> | <code>boolean</code> | Specifies whether to skip the check that prevents deletion of a domain that still contains resources. When you use this parameter, Amazon DataZone deletes the domain but might not remove its associated resources, which can leave orphaned resources behind. To delete a domain and fully clean up its associated resources, use cascadeDelete instead. You can't use this parameter together with cascadeDelete. |
| <code>cascadeDelete?</code> | <code>boolean</code> | Specifies whether to delete the domain along with all of its associated resources. When you use this parameter, Amazon DataZone deletes the domain and cleanly removes its associated resources without leaving orphaned resources behind. Amazon DataZone reports deletion progress in the deleteProgress field. Amazon DataZone reports any resources that it can't delete in the failureReasons field of the GetDomain response. You can't use this parameter together with skipDeletionCheck. If you don't specify a value, the default is false. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domains.deleteDomain(request)`

- **OnSuccess**: <code>[DeleteDomainOutput](src/models/delete-domain-output.ts)</code>
- **OnError**: throws <code>[Domains.DeleteDomainError](src/resources/domains.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domains.deleteDomain(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteDomainOutput, Domains.DeleteDomainError&gt;</code>, with `result.value` of type <code>[DeleteDomainOutput](src/models/delete-domain-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDomain(request: Domains.GetDomainRequest, options?: RequestOptions): ApiPromise&lt;GetDomainOutput, Domains.GetDomainError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets an Amazon DataZone domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domains.getDomain({ identifier: "some example string" });
  // TODO: Handle 'response' of type GetDomainOutput
} catch (err) {
  // TODO: Handle 'err' of type Domains.GetDomainError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domains.getDomain({ identifier: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetDomainOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | The identifier of the specified Amazon DataZone domain. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domains.getDomain(request)`

- **OnSuccess**: <code>[GetDomainOutput](src/models/get-domain-output.ts)</code>
- **OnError**: throws <code>[Domains.GetDomainError](src/resources/domains.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domains.getDomain(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetDomainOutput, Domains.GetDomainError&gt;</code>, with `result.value` of type <code>[GetDomainOutput](src/models/get-domain-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDomains(request?: Domains.ListDomainsRequest, options?: RequestOptions): ApiPromise&lt;ListDomainsOutput, Domains.ListDomainsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists Amazon DataZone domains.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domains.listDomains();
  // TODO: Handle 'response' of type ListDomainsOutput
} catch (err) {
  // TODO: Handle 'err' of type Domains.ListDomainsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domains.listDomains().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDomainsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>status?</code> | <code>[StatusListDomains](src/models/status-list-domains.ts)</code> | The status of the data source. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of domains to return in a single call to ListDomains. When the number of domains to be listed is greater than the value of MaxResults, the response contains a NextToken value that you can use in a subsequent call to ListDomains to list the next set of domains. |
| <code>nextToken?</code> | <code>string</code> | When the number of domains is greater than the default value for the MaxResults parameter, or if you explicitly specify a value for MaxResults that is less than the number of domains, the response includes a pagination token named NextToken. You can specify this NextToken value in a subsequent call to ListDomains to list the next set of domains. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domains.listDomains(request)`

- **OnSuccess**: <code>[ListDomainsOutput](src/models/list-domains-output.ts)</code>
- **OnError**: throws <code>[Domains.ListDomainsError](src/resources/domains.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domains.listDomains(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDomainsOutput, Domains.ListDomainsError&gt;</code>, with `result.value` of type <code>[ListDomainsOutput](src/models/list-domains-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDomain(request: Domains.UpdateDomainRequest, options?: RequestOptions): ApiPromise&lt;UpdateDomainOutput, Domains.UpdateDomainError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a Amazon DataZone domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domains.updateDomain({ identifier: "some example string" });
  // TODO: Handle 'response' of type UpdateDomainOutput
} catch (err) {
  // TODO: Handle 'err' of type Domains.UpdateDomainError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domains.updateDomain({ identifier: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateDomainOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | The ID of the Amazon Web Services domain that is to be updated. |
| <code>clientToken?</code> | <code>string</code> | A unique, case-sensitive identifier that is provided to ensure the idempotency of the request. |
| <code>body?</code> | <code>[V2DomainsRequestUpdateDomain](src/models/v2-domains-request-update-domain.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domains.updateDomain(request)`

- **OnSuccess**: <code>[UpdateDomainOutput](src/models/update-domain-output.ts)</code>
- **OnError**: throws <code>[Domains.UpdateDomainError](src/resources/domains.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domains.updateDomain(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateDomainOutput, Domains.UpdateDomainError&gt;</code>, with `result.value` of type <code>[UpdateDomainOutput](src/models/update-domain-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## EnvironmentBlueprintConfigurations

> Source: [EnvironmentBlueprintConfigurations](src/resources/environment-blueprint-configurations.ts)

<details>
<summary><code>deleteEnvironmentBlueprintConfiguration(request: EnvironmentBlueprintConfigurations.DeleteEnvironmentBlueprintConfigurationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, EnvironmentBlueprintConfigurations.DeleteEnvironmentBlueprintConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the blueprint configuration in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.environmentBlueprintConfigurations.deleteEnvironmentBlueprintConfiguration({
    domainIdentifier: "some example string",
    environmentBlueprintIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type EnvironmentBlueprintConfigurations.DeleteEnvironmentBlueprintConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.environmentBlueprintConfigurations
  .deleteEnvironmentBlueprintConfiguration({
    domainIdentifier: "some example string",
    environmentBlueprintIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain in which the blueprint configuration is deleted. |
| <code>environmentBlueprintIdentifier</code> | <code>string</code> | The ID of the blueprint the configuration of which is deleted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.environmentBlueprintConfigurations.deleteEnvironmentBlueprintConfiguration(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[EnvironmentBlueprintConfigurations.DeleteEnvironmentBlueprintConfigurationError](src/resources/environment-blueprint-configurations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.environmentBlueprintConfigurations.deleteEnvironmentBlueprintConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, EnvironmentBlueprintConfigurations.DeleteEnvironmentBlueprintConfigurationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEnvironmentBlueprintConfiguration(request: EnvironmentBlueprintConfigurations.GetEnvironmentBlueprintConfigurationRequest, options?: RequestOptions): ApiPromise&lt;GetEnvironmentBlueprintConfigurationOutput, EnvironmentBlueprintConfigurations.GetEnvironmentBlueprintConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the blueprint configuration in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.environmentBlueprintConfigurations.getEnvironmentBlueprintConfiguration({
    domainIdentifier: "some example string",
    environmentBlueprintIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type GetEnvironmentBlueprintConfigurationOutput
} catch (err) {
  // TODO: Handle 'err' of type EnvironmentBlueprintConfigurations.GetEnvironmentBlueprintConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.environmentBlueprintConfigurations
  .getEnvironmentBlueprintConfiguration({
    domainIdentifier: "some example string",
    environmentBlueprintIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetEnvironmentBlueprintConfigurationOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain where this blueprint exists. |
| <code>environmentBlueprintIdentifier</code> | <code>string</code> | He ID of the blueprint. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.environmentBlueprintConfigurations.getEnvironmentBlueprintConfiguration(request)`

- **OnSuccess**: <code>[GetEnvironmentBlueprintConfigurationOutput](src/models/get-environment-blueprint-configuration-output.ts)</code>
- **OnError**: throws <code>[EnvironmentBlueprintConfigurations.GetEnvironmentBlueprintConfigurationError](src/resources/environment-blueprint-configurations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.environmentBlueprintConfigurations.getEnvironmentBlueprintConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetEnvironmentBlueprintConfigurationOutput, EnvironmentBlueprintConfigurations.GetEnvironmentBlueprintConfigurationError&gt;</code>, with `result.value` of type <code>[GetEnvironmentBlueprintConfigurationOutput](src/models/get-environment-blueprint-configuration-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listEnvironmentBlueprintConfigurations(request: EnvironmentBlueprintConfigurations.ListEnvironmentBlueprintConfigurationsRequest, options?: RequestOptions): ApiPromise&lt;ListEnvironmentBlueprintConfigurationsOutput, EnvironmentBlueprintConfigurations.ListEnvironmentBlueprintConfigurationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists blueprint configurations for a Amazon DataZone environment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.environmentBlueprintConfigurations.listEnvironmentBlueprintConfigurations({
    domainIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type ListEnvironmentBlueprintConfigurationsOutput
} catch (err) {
  // TODO: Handle 'err' of type EnvironmentBlueprintConfigurations.ListEnvironmentBlueprintConfigurationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.environmentBlueprintConfigurations
  .listEnvironmentBlueprintConfigurations({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListEnvironmentBlueprintConfigurationsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of blueprint configurations to return in a single call to ListEnvironmentBlueprintConfigurations. When the number of configurations to be listed is greater than the value of MaxResults, the response contains a NextToken value that you can use in a subsequent call to ListEnvironmentBlueprintConfigurations to list the next set of configurations. |
| <code>nextToken?</code> | <code>string</code> | When the number of blueprint configurations is greater than the default value for the MaxResults parameter, or if you explicitly specify a value for MaxResults that is less than the number of configurations, the response includes a pagination token named NextToken. You can specify this NextToken value in a subsequent call to ListEnvironmentBlueprintConfigurations to list the next set of configurations. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.environmentBlueprintConfigurations.listEnvironmentBlueprintConfigurations(request)`

- **OnSuccess**: <code>[ListEnvironmentBlueprintConfigurationsOutput](src/models/list-environment-blueprint-configurations-output.ts)</code>
- **OnError**: throws <code>[EnvironmentBlueprintConfigurations.ListEnvironmentBlueprintConfigurationsError](src/resources/environment-blueprint-configurations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.environmentBlueprintConfigurations.listEnvironmentBlueprintConfigurations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListEnvironmentBlueprintConfigurationsOutput, EnvironmentBlueprintConfigurations.ListEnvironmentBlueprintConfigurationsError&gt;</code>, with `result.value` of type <code>[ListEnvironmentBlueprintConfigurationsOutput](src/models/list-environment-blueprint-configurations-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putEnvironmentBlueprintConfiguration(request: EnvironmentBlueprintConfigurations.PutEnvironmentBlueprintConfigurationRequest, options?: RequestOptions): ApiPromise&lt;PutEnvironmentBlueprintConfigurationOutput, EnvironmentBlueprintConfigurations.PutEnvironmentBlueprintConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Writes the configuration for the specified environment blueprint in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.environmentBlueprintConfigurations.putEnvironmentBlueprintConfiguration({
    domainIdentifier: "some example string",
    environmentBlueprintIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type PutEnvironmentBlueprintConfigurationOutput
} catch (err) {
  // TODO: Handle 'err' of type EnvironmentBlueprintConfigurations.PutEnvironmentBlueprintConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.environmentBlueprintConfigurations
  .putEnvironmentBlueprintConfiguration({
    domainIdentifier: "some example string",
    environmentBlueprintIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PutEnvironmentBlueprintConfigurationOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain. |
| <code>environmentBlueprintIdentifier</code> | <code>string</code> | The identifier of the environment blueprint. |
| <code>body?</code> | <code>[V2DomainsEnvironmentBlueprintConfigurationsRequest](src/models/v2-domains-environment-blueprint-configurations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.environmentBlueprintConfigurations.putEnvironmentBlueprintConfiguration(request)`

- **OnSuccess**: <code>[PutEnvironmentBlueprintConfigurationOutput](src/models/put-environment-blueprint-configuration-output.ts)</code>
- **OnError**: throws <code>[EnvironmentBlueprintConfigurations.PutEnvironmentBlueprintConfigurationError](src/resources/environment-blueprint-configurations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.environmentBlueprintConfigurations.putEnvironmentBlueprintConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PutEnvironmentBlueprintConfigurationOutput, EnvironmentBlueprintConfigurations.PutEnvironmentBlueprintConfigurationError&gt;</code>, with `result.value` of type <code>[PutEnvironmentBlueprintConfigurationOutput](src/models/put-environment-blueprint-configuration-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## EnvironmentBlueprints

> Source: [EnvironmentBlueprints](src/resources/environment-blueprints.ts)

<details>
<summary><code>createEnvironmentBlueprint(request: EnvironmentBlueprints.CreateEnvironmentBlueprintRequest, options?: RequestOptions): ApiPromise&lt;CreateEnvironmentBlueprintOutput, EnvironmentBlueprints.CreateEnvironmentBlueprintError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a Amazon DataZone blueprint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.environmentBlueprints.createEnvironmentBlueprint({
    domainIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type CreateEnvironmentBlueprintOutput
} catch (err) {
  // TODO: Handle 'err' of type EnvironmentBlueprints.CreateEnvironmentBlueprintError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.environmentBlueprints
  .createEnvironmentBlueprint({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateEnvironmentBlueprintOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the domain in which this blueprint is created. |
| <code>body?</code> | <code>[V2DomainsEnvironmentBlueprintsRequest](src/models/v2-domains-environment-blueprints-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.environmentBlueprints.createEnvironmentBlueprint(request)`

- **OnSuccess**: <code>[CreateEnvironmentBlueprintOutput](src/models/create-environment-blueprint-output.ts)</code>
- **OnError**: throws <code>[EnvironmentBlueprints.CreateEnvironmentBlueprintError](src/resources/environment-blueprints.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.environmentBlueprints.createEnvironmentBlueprint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateEnvironmentBlueprintOutput, EnvironmentBlueprints.CreateEnvironmentBlueprintError&gt;</code>, with `result.value` of type <code>[CreateEnvironmentBlueprintOutput](src/models/create-environment-blueprint-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteEnvironmentBlueprint(request: EnvironmentBlueprints.DeleteEnvironmentBlueprintRequest, options?: RequestOptions): ApiPromise&lt;string, EnvironmentBlueprints.DeleteEnvironmentBlueprintError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a blueprint in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.environmentBlueprints.deleteEnvironmentBlueprint({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type EnvironmentBlueprints.DeleteEnvironmentBlueprintError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.environmentBlueprints
  .deleteEnvironmentBlueprint({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain in which the blueprint is deleted. |
| <code>identifier</code> | <code>string</code> | The ID of the blueprint that is deleted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.environmentBlueprints.deleteEnvironmentBlueprint(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[EnvironmentBlueprints.DeleteEnvironmentBlueprintError](src/resources/environment-blueprints.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.environmentBlueprints.deleteEnvironmentBlueprint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, EnvironmentBlueprints.DeleteEnvironmentBlueprintError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEnvironmentBlueprint(request: EnvironmentBlueprints.GetEnvironmentBlueprintRequest, options?: RequestOptions): ApiPromise&lt;GetEnvironmentBlueprintOutput, EnvironmentBlueprints.GetEnvironmentBlueprintError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets an Amazon DataZone blueprint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.environmentBlueprints.getEnvironmentBlueprint({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type GetEnvironmentBlueprintOutput
} catch (err) {
  // TODO: Handle 'err' of type EnvironmentBlueprints.GetEnvironmentBlueprintError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.environmentBlueprints
  .getEnvironmentBlueprint({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetEnvironmentBlueprintOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the domain in which this blueprint exists. |
| <code>identifier</code> | <code>string</code> | The ID of this Amazon DataZone blueprint. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.environmentBlueprints.getEnvironmentBlueprint(request)`

- **OnSuccess**: <code>[GetEnvironmentBlueprintOutput](src/models/get-environment-blueprint-output.ts)</code>
- **OnError**: throws <code>[EnvironmentBlueprints.GetEnvironmentBlueprintError](src/resources/environment-blueprints.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.environmentBlueprints.getEnvironmentBlueprint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetEnvironmentBlueprintOutput, EnvironmentBlueprints.GetEnvironmentBlueprintError&gt;</code>, with `result.value` of type <code>[GetEnvironmentBlueprintOutput](src/models/get-environment-blueprint-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listEnvironmentBlueprints(request: EnvironmentBlueprints.ListEnvironmentBlueprintsRequest, options?: RequestOptions): ApiPromise&lt;ListEnvironmentBlueprintsOutput, EnvironmentBlueprints.ListEnvironmentBlueprintsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists blueprints in an Amazon DataZone environment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.environmentBlueprints.listEnvironmentBlueprints({
    domainIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type ListEnvironmentBlueprintsOutput
} catch (err) {
  // TODO: Handle 'err' of type EnvironmentBlueprints.ListEnvironmentBlueprintsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.environmentBlueprints
  .listEnvironmentBlueprints({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListEnvironmentBlueprintsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of blueprints to return in a single call to ListEnvironmentBlueprints. When the number of blueprints to be listed is greater than the value of MaxResults, the response contains a NextToken value that you can use in a subsequent call to ListEnvironmentBlueprints to list the next set of blueprints. |
| <code>nextToken?</code> | <code>string</code> | When the number of blueprints in the environment is greater than the default value for the MaxResults parameter, or if you explicitly specify a value for MaxResults that is less than the number of blueprints in the environment, the response includes a pagination token named NextToken. You can specify this NextToken value in a subsequent call to ListEnvironmentBlueprintsto list the next set of blueprints. |
| <code>name?</code> | <code>string</code> | The name of the Amazon DataZone environment. |
| <code>managed?</code> | <code>boolean</code> | Specifies whether the environment blueprint is managed by Amazon DataZone. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.environmentBlueprints.listEnvironmentBlueprints(request)`

- **OnSuccess**: <code>[ListEnvironmentBlueprintsOutput](src/models/list-environment-blueprints-output.ts)</code>
- **OnError**: throws <code>[EnvironmentBlueprints.ListEnvironmentBlueprintsError](src/resources/environment-blueprints.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.environmentBlueprints.listEnvironmentBlueprints(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListEnvironmentBlueprintsOutput, EnvironmentBlueprints.ListEnvironmentBlueprintsError&gt;</code>, with `result.value` of type <code>[ListEnvironmentBlueprintsOutput](src/models/list-environment-blueprints-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateEnvironmentBlueprint(request: EnvironmentBlueprints.UpdateEnvironmentBlueprintRequest, options?: RequestOptions): ApiPromise&lt;UpdateEnvironmentBlueprintOutput, EnvironmentBlueprints.UpdateEnvironmentBlueprintError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an environment blueprint in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.environmentBlueprints.updateEnvironmentBlueprint({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type UpdateEnvironmentBlueprintOutput
} catch (err) {
  // TODO: Handle 'err' of type EnvironmentBlueprints.UpdateEnvironmentBlueprintError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.environmentBlueprints
  .updateEnvironmentBlueprint({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateEnvironmentBlueprintOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain in which an environment blueprint is to be updated. |
| <code>identifier</code> | <code>string</code> | The identifier of the environment blueprint to be updated. |
| <code>body?</code> | <code>[V2DomainsEnvironmentBlueprintsRequestUpdateEnvironmentBlueprint](src/models/v2-domains-environment-blueprints-request-update-environment-blueprint.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.environmentBlueprints.updateEnvironmentBlueprint(request)`

- **OnSuccess**: <code>[UpdateEnvironmentBlueprintOutput](src/models/update-environment-blueprint-output.ts)</code>
- **OnError**: throws <code>[EnvironmentBlueprints.UpdateEnvironmentBlueprintError](src/resources/environment-blueprints.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.environmentBlueprints.updateEnvironmentBlueprint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateEnvironmentBlueprintOutput, EnvironmentBlueprints.UpdateEnvironmentBlueprintError&gt;</code>, with `result.value` of type <code>[UpdateEnvironmentBlueprintOutput](src/models/update-environment-blueprint-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## EnvironmentProfiles

> Source: [EnvironmentProfiles](src/resources/environment-profiles.ts)

<details>
<summary><code>createEnvironmentProfile(request: EnvironmentProfiles.CreateEnvironmentProfileRequest, options?: RequestOptions): ApiPromise&lt;CreateEnvironmentProfileOutput, EnvironmentProfiles.CreateEnvironmentProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an Amazon DataZone environment profile.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.environmentProfiles.createEnvironmentProfile({
    domainIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type CreateEnvironmentProfileOutput
} catch (err) {
  // TODO: Handle 'err' of type EnvironmentProfiles.CreateEnvironmentProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.environmentProfiles
  .createEnvironmentProfile({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateEnvironmentProfileOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain in which this environment profile is created. |
| <code>body?</code> | <code>[V2DomainsEnvironmentProfilesRequest](src/models/v2-domains-environment-profiles-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.environmentProfiles.createEnvironmentProfile(request)`

- **OnSuccess**: <code>[CreateEnvironmentProfileOutput](src/models/create-environment-profile-output.ts)</code>
- **OnError**: throws <code>[EnvironmentProfiles.CreateEnvironmentProfileError](src/resources/environment-profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.environmentProfiles.createEnvironmentProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateEnvironmentProfileOutput, EnvironmentProfiles.CreateEnvironmentProfileError&gt;</code>, with `result.value` of type <code>[CreateEnvironmentProfileOutput](src/models/create-environment-profile-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteEnvironmentProfile(request: EnvironmentProfiles.DeleteEnvironmentProfileRequest, options?: RequestOptions): ApiPromise&lt;string, EnvironmentProfiles.DeleteEnvironmentProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an environment profile in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.environmentProfiles.deleteEnvironmentProfile({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type EnvironmentProfiles.DeleteEnvironmentProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.environmentProfiles
  .deleteEnvironmentProfile({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain in which the environment profile is deleted. |
| <code>identifier</code> | <code>string</code> | The ID of the environment profile that is deleted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.environmentProfiles.deleteEnvironmentProfile(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[EnvironmentProfiles.DeleteEnvironmentProfileError](src/resources/environment-profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.environmentProfiles.deleteEnvironmentProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, EnvironmentProfiles.DeleteEnvironmentProfileError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEnvironmentProfile(request: EnvironmentProfiles.GetEnvironmentProfileRequest, options?: RequestOptions): ApiPromise&lt;GetEnvironmentProfileOutput, EnvironmentProfiles.GetEnvironmentProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets an evinronment profile in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.environmentProfiles.getEnvironmentProfile({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type GetEnvironmentProfileOutput
} catch (err) {
  // TODO: Handle 'err' of type EnvironmentProfiles.GetEnvironmentProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.environmentProfiles
  .getEnvironmentProfile({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetEnvironmentProfileOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain in which this environment profile exists. |
| <code>identifier</code> | <code>string</code> | The ID of the environment profile. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.environmentProfiles.getEnvironmentProfile(request)`

- **OnSuccess**: <code>[GetEnvironmentProfileOutput](src/models/get-environment-profile-output.ts)</code>
- **OnError**: throws <code>[EnvironmentProfiles.GetEnvironmentProfileError](src/resources/environment-profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.environmentProfiles.getEnvironmentProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetEnvironmentProfileOutput, EnvironmentProfiles.GetEnvironmentProfileError&gt;</code>, with `result.value` of type <code>[GetEnvironmentProfileOutput](src/models/get-environment-profile-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listEnvironmentProfiles(request: EnvironmentProfiles.ListEnvironmentProfilesRequest, options?: RequestOptions): ApiPromise&lt;ListEnvironmentProfilesOutput, EnvironmentProfiles.ListEnvironmentProfilesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists Amazon DataZone environment profiles.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.environmentProfiles.listEnvironmentProfiles({
    domainIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type ListEnvironmentProfilesOutput
} catch (err) {
  // TODO: Handle 'err' of type EnvironmentProfiles.ListEnvironmentProfilesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.environmentProfiles
  .listEnvironmentProfiles({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListEnvironmentProfilesOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain. |
| <code>awsAccountId?</code> | <code>string</code> | The identifier of the Amazon Web Services account where you want to list environment profiles. |
| <code>awsAccountRegion?</code> | <code>string</code> | The Amazon Web Services region where you want to list environment profiles. |
| <code>environmentBlueprintIdentifier?</code> | <code>string</code> | The identifier of the blueprint that was used to create the environment profiles that you want to list. |
| <code>projectIdentifier?</code> | <code>string</code> | The identifier of the Amazon DataZone project. |
| <code>name?</code> | <code>string</code> | - |
| <code>nextToken?</code> | <code>string</code> | When the number of environment profiles is greater than the default value for the MaxResults parameter, or if you explicitly specify a value for MaxResults that is less than the number of environment profiles, the response includes a pagination token named NextToken. You can specify this NextToken value in a subsequent call to ListEnvironmentProfiles to list the next set of environment profiles. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of environment profiles to return in a single call to ListEnvironmentProfiles. When the number of environment profiles to be listed is greater than the value of MaxResults, the response contains a NextToken value that you can use in a subsequent call to ListEnvironmentProfiles to list the next set of environment profiles. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.environmentProfiles.listEnvironmentProfiles(request)`

- **OnSuccess**: <code>[ListEnvironmentProfilesOutput](src/models/list-environment-profiles-output.ts)</code>
- **OnError**: throws <code>[EnvironmentProfiles.ListEnvironmentProfilesError](src/resources/environment-profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.environmentProfiles.listEnvironmentProfiles(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListEnvironmentProfilesOutput, EnvironmentProfiles.ListEnvironmentProfilesError&gt;</code>, with `result.value` of type <code>[ListEnvironmentProfilesOutput](src/models/list-environment-profiles-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateEnvironmentProfile(request: EnvironmentProfiles.UpdateEnvironmentProfileRequest, options?: RequestOptions): ApiPromise&lt;UpdateEnvironmentProfileOutput, EnvironmentProfiles.UpdateEnvironmentProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the specified environment profile in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.environmentProfiles.updateEnvironmentProfile({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type UpdateEnvironmentProfileOutput
} catch (err) {
  // TODO: Handle 'err' of type EnvironmentProfiles.UpdateEnvironmentProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.environmentProfiles
  .updateEnvironmentProfile({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateEnvironmentProfileOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain in which an environment profile is to be updated. |
| <code>identifier</code> | <code>string</code> | The identifier of the environment profile that is to be updated. |
| <code>body?</code> | <code>[V2DomainsEnvironmentProfilesRequestUpdateEnvironmentProfile](src/models/v2-domains-environment-profiles-request-update-environment-profile.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.environmentProfiles.updateEnvironmentProfile(request)`

- **OnSuccess**: <code>[UpdateEnvironmentProfileOutput](src/models/update-environment-profile-output.ts)</code>
- **OnError**: throws <code>[EnvironmentProfiles.UpdateEnvironmentProfileError](src/resources/environment-profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.environmentProfiles.updateEnvironmentProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateEnvironmentProfileOutput, EnvironmentProfiles.UpdateEnvironmentProfileError&gt;</code>, with `result.value` of type <code>[UpdateEnvironmentProfileOutput](src/models/update-environment-profile-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Environments

> Source: [Environments](src/resources/environments.ts)

<details>
<summary><code>createEnvironment(request: Environments.CreateEnvironmentRequest, options?: RequestOptions): ApiPromise&lt;CreateEnvironmentOutput, Environments.CreateEnvironmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create an Amazon DataZone environment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.environments.createEnvironment({ domainIdentifier: "some example string" });
  // TODO: Handle 'response' of type CreateEnvironmentOutput
} catch (err) {
  // TODO: Handle 'err' of type Environments.CreateEnvironmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.environments
  .createEnvironment({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateEnvironmentOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain in which the environment is created. |
| <code>body?</code> | <code>[V2DomainsEnvironmentsRequest](src/models/v2-domains-environments-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.environments.createEnvironment(request)`

- **OnSuccess**: <code>[CreateEnvironmentOutput](src/models/create-environment-output.ts)</code>
- **OnError**: throws <code>[Environments.CreateEnvironmentError](src/resources/environments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.environments.createEnvironment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateEnvironmentOutput, Environments.CreateEnvironmentError&gt;</code>, with `result.value` of type <code>[CreateEnvironmentOutput](src/models/create-environment-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteEnvironment(request: Environments.DeleteEnvironmentRequest, options?: RequestOptions): ApiPromise&lt;string, Environments.DeleteEnvironmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an environment in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.environments.deleteEnvironment({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Environments.DeleteEnvironmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.environments
  .deleteEnvironment({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain in which the environment is deleted. |
| <code>identifier</code> | <code>string</code> | The identifier of the environment that is to be deleted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.environments.deleteEnvironment(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Environments.DeleteEnvironmentError](src/resources/environments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.environments.deleteEnvironment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Environments.DeleteEnvironmentError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEnvironment(request: Environments.GetEnvironmentRequest, options?: RequestOptions): ApiPromise&lt;GetEnvironmentOutput, Environments.GetEnvironmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets an Amazon DataZone environment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.environments.getEnvironment({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type GetEnvironmentOutput
} catch (err) {
  // TODO: Handle 'err' of type Environments.GetEnvironmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.environments
  .getEnvironment({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetEnvironmentOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain where the environment exists. |
| <code>identifier</code> | <code>string</code> | The ID of the Amazon DataZone environment. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.environments.getEnvironment(request)`

- **OnSuccess**: <code>[GetEnvironmentOutput](src/models/get-environment-output.ts)</code>
- **OnError**: throws <code>[Environments.GetEnvironmentError](src/resources/environments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.environments.getEnvironment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetEnvironmentOutput, Environments.GetEnvironmentError&gt;</code>, with `result.value` of type <code>[GetEnvironmentOutput](src/models/get-environment-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listEnvironments(request: Environments.ListEnvironmentsRequest, options?: RequestOptions): ApiPromise&lt;ListEnvironmentsOutput, Environments.ListEnvironmentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists Amazon DataZone environments.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.environments.listEnvironments({
    domainIdentifier: "some example string",
    projectIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type ListEnvironmentsOutput
} catch (err) {
  // TODO: Handle 'err' of type Environments.ListEnvironmentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.environments
  .listEnvironments({ domainIdentifier: "some example string", projectIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListEnvironmentsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain. |
| <code>projectIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone project. |
| <code>awsAccountId?</code> | <code>string</code> | The identifier of the Amazon Web Services account where you want to list environments. |
| <code>status?</code> | <code>[StatusListEnvironments](src/models/status-list-environments.ts)</code> | The status of the environments that you want to list. |
| <code>awsAccountRegion?</code> | <code>string</code> | The Amazon Web Services region where you want to list environments. |
| <code>environmentProfileIdentifier?</code> | <code>string</code> | The identifier of the environment profile. |
| <code>environmentBlueprintIdentifier?</code> | <code>string</code> | The identifier of the Amazon DataZone blueprint. |
| <code>provider?</code> | <code>string</code> | The provider of the environment. |
| <code>name?</code> | <code>string</code> | The name of the environment. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of environments to return in a single call to ListEnvironments. When the number of environments to be listed is greater than the value of MaxResults, the response contains a NextToken value that you can use in a subsequent call to ListEnvironments to list the next set of environments. |
| <code>nextToken?</code> | <code>string</code> | When the number of environments is greater than the default value for the MaxResults parameter, or if you explicitly specify a value for MaxResults that is less than the number of environments, the response includes a pagination token named NextToken. You can specify this NextToken value in a subsequent call to ListEnvironments to list the next set of environments. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.environments.listEnvironments(request)`

- **OnSuccess**: <code>[ListEnvironmentsOutput](src/models/list-environments-output.ts)</code>
- **OnError**: throws <code>[Environments.ListEnvironmentsError](src/resources/environments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.environments.listEnvironments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListEnvironmentsOutput, Environments.ListEnvironmentsError&gt;</code>, with `result.value` of type <code>[ListEnvironmentsOutput](src/models/list-environments-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateEnvironment(request: Environments.UpdateEnvironmentRequest, options?: RequestOptions): ApiPromise&lt;UpdateEnvironmentOutput, Environments.UpdateEnvironmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the specified environment in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.environments.updateEnvironment({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type UpdateEnvironmentOutput
} catch (err) {
  // TODO: Handle 'err' of type Environments.UpdateEnvironmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.environments
  .updateEnvironment({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateEnvironmentOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the domain in which the environment is to be updated. |
| <code>identifier</code> | <code>string</code> | The identifier of the environment that is to be updated. |
| <code>body?</code> | <code>[V2DomainsEnvironmentsRequestUpdateEnvironment](src/models/v2-domains-environments-request-update-environment.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.environments.updateEnvironment(request)`

- **OnSuccess**: <code>[UpdateEnvironmentOutput](src/models/update-environment-output.ts)</code>
- **OnError**: throws <code>[Environments.UpdateEnvironmentError](src/resources/environments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.environments.updateEnvironment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateEnvironmentOutput, Environments.UpdateEnvironmentError&gt;</code>, with `result.value` of type <code>[UpdateEnvironmentOutput](src/models/update-environment-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Filters

> Source: [Filters](src/resources/filters.ts)

<details>
<summary><code>createAssetFilter(request: Filters.CreateAssetFilterRequest, options?: RequestOptions): ApiPromise&lt;CreateAssetFilterOutput, Filters.CreateAssetFilterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a data asset filter. Asset filters provide a sophisticated way to create controlled views of data assets by selecting specific columns or applying row-level filters. This capability is crucial for organizations that need to share data while maintaining security and privacy controls. For example, your database might be filtered to show only non-PII fields to certain users, or sales data might be filtered by region for different regional teams. Asset filters enable fine-grained access control while maintaining a single source of truth. Prerequisites: A valid domain (--domain-identifier) must exist. A data asset (--asset-identifier) must already be created under that domain. The asset must have the referenced columns available in its schema for column-based filtering. You cannot specify both (columnConfiguration, rowConfiguration)at the same time.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.filters.createAssetFilter({
    domainIdentifier: "some example string",
    assetIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type CreateAssetFilterOutput
} catch (err) {
  // TODO: Handle 'err' of type Filters.CreateAssetFilterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.filters
  .createAssetFilter({ domainIdentifier: "some example string", assetIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateAssetFilterOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain in which you want to create an asset filter. |
| <code>assetIdentifier</code> | <code>string</code> | The ID of the data asset. |
| <code>body?</code> | <code>[V2DomainsAssetsFiltersRequest](src/models/v2-domains-assets-filters-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.filters.createAssetFilter(request)`

- **OnSuccess**: <code>[CreateAssetFilterOutput](src/models/create-asset-filter-output.ts)</code>
- **OnError**: throws <code>[Filters.CreateAssetFilterError](src/resources/filters.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.filters.createAssetFilter(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateAssetFilterOutput, Filters.CreateAssetFilterError&gt;</code>, with `result.value` of type <code>[CreateAssetFilterOutput](src/models/create-asset-filter-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAssetFilter(request: Filters.DeleteAssetFilterRequest, options?: RequestOptions): ApiPromise&lt;string, Filters.DeleteAssetFilterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an asset filter. Prerequisites: The asset filter must exist. The domain and asset must not have been deleted. Ensure the --identifier refers to a valid filter ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.filters.deleteAssetFilter({
    domainIdentifier: "some example string",
    assetIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Filters.DeleteAssetFilterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.filters
  .deleteAssetFilter({
    domainIdentifier: "some example string",
    assetIdentifier: "some example string",
    identifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain where you want to delete an asset filter. |
| <code>assetIdentifier</code> | <code>string</code> | The ID of the data asset. |
| <code>identifier</code> | <code>string</code> | The ID of the asset filter that you want to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.filters.deleteAssetFilter(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Filters.DeleteAssetFilterError](src/resources/filters.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.filters.deleteAssetFilter(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Filters.DeleteAssetFilterError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAssetFilter(request: Filters.GetAssetFilterRequest, options?: RequestOptions): ApiPromise&lt;GetAssetFilterOutput, Filters.GetAssetFilterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets an asset filter. Prerequisites: Domain (--domain-identifier), asset (--asset-identifier), and filter (--identifier) must all exist. The asset filter should not have been deleted. The asset must still exist (since the filter is linked to it).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.filters.getAssetFilter({
    domainIdentifier: "some example string",
    assetIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type GetAssetFilterOutput
} catch (err) {
  // TODO: Handle 'err' of type Filters.GetAssetFilterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.filters
  .getAssetFilter({
    domainIdentifier: "some example string",
    assetIdentifier: "some example string",
    identifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetAssetFilterOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain where you want to get an asset filter. |
| <code>assetIdentifier</code> | <code>string</code> | The ID of the data asset. |
| <code>identifier</code> | <code>string</code> | The ID of the asset filter. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.filters.getAssetFilter(request)`

- **OnSuccess**: <code>[GetAssetFilterOutput](src/models/get-asset-filter-output.ts)</code>
- **OnError**: throws <code>[Filters.GetAssetFilterError](src/resources/filters.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.filters.getAssetFilter(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetAssetFilterOutput, Filters.GetAssetFilterError&gt;</code>, with `result.value` of type <code>[GetAssetFilterOutput](src/models/get-asset-filter-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAssetFilters(request: Filters.ListAssetFiltersRequest, options?: RequestOptions): ApiPromise&lt;ListAssetFiltersOutput, Filters.ListAssetFiltersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists asset filters. Prerequisites: A valid domain and asset must exist. The asset must have at least one filter created to return results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.filters.listAssetFilters({
    domainIdentifier: "some example string",
    assetIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type ListAssetFiltersOutput
} catch (err) {
  // TODO: Handle 'err' of type Filters.ListAssetFiltersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.filters
  .listAssetFilters({ domainIdentifier: "some example string", assetIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAssetFiltersOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain where you want to list asset filters. |
| <code>assetIdentifier</code> | <code>string</code> | The ID of the data asset. |
| <code>status?</code> | <code>[StatusListAssetFilters](src/models/status-list-asset-filters.ts)</code> | The status of the asset filter. |
| <code>nextToken?</code> | <code>string</code> | When the number of asset filters is greater than the default value for the MaxResults parameter, or if you explicitly specify a value for MaxResults that is less than the number of asset filters, the response includes a pagination token named NextToken. You can specify this NextToken value in a subsequent call to ListAssetFilters to list the next set of asset filters. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of asset filters to return in a single call to ListAssetFilters. When the number of asset filters to be listed is greater than the value of MaxResults, the response contains a NextToken value that you can use in a subsequent call to ListAssetFilters to list the next set of asset filters. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.filters.listAssetFilters(request)`

- **OnSuccess**: <code>[ListAssetFiltersOutput](src/models/list-asset-filters-output.ts)</code>
- **OnError**: throws <code>[Filters.ListAssetFiltersError](src/resources/filters.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.filters.listAssetFilters(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAssetFiltersOutput, Filters.ListAssetFiltersError&gt;</code>, with `result.value` of type <code>[ListAssetFiltersOutput](src/models/list-asset-filters-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAssetFilter(request: Filters.UpdateAssetFilterRequest, options?: RequestOptions): ApiPromise&lt;UpdateAssetFilterOutput, Filters.UpdateAssetFilterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an asset filter. Prerequisites: The domain, asset, and asset filter identifier must all exist. The asset must contain the columns being referenced in the update. If applying a row filter, ensure the column referenced in the expression exists in the asset schema.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.filters.updateAssetFilter({
    domainIdentifier: "some example string",
    assetIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type UpdateAssetFilterOutput
} catch (err) {
  // TODO: Handle 'err' of type Filters.UpdateAssetFilterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.filters
  .updateAssetFilter({
    domainIdentifier: "some example string",
    assetIdentifier: "some example string",
    identifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateAssetFilterOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain where you want to update an asset filter. |
| <code>assetIdentifier</code> | <code>string</code> | The ID of the data asset. |
| <code>identifier</code> | <code>string</code> | The ID of the asset filter. |
| <code>body?</code> | <code>[V2DomainsAssetsFiltersIdentifierRequest](src/models/v2-domains-assets-filters-identifier-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.filters.updateAssetFilter(request)`

- **OnSuccess**: <code>[UpdateAssetFilterOutput](src/models/update-asset-filter-output.ts)</code>
- **OnError**: throws <code>[Filters.UpdateAssetFilterError](src/resources/filters.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.filters.updateAssetFilter(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateAssetFilterOutput, Filters.UpdateAssetFilterError&gt;</code>, with `result.value` of type <code>[UpdateAssetFilterOutput](src/models/update-asset-filter-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## FormTypes

> Source: [FormTypes](src/resources/form-types.ts)

<details>
<summary><code>createFormType(request: FormTypes.CreateFormTypeRequest, options?: RequestOptions): ApiPromise&lt;CreateFormTypeOutput, FormTypes.CreateFormTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a metadata form type. Prerequisites: The domain must exist and be in an ENABLED state. The owning project must exist and be accessible. The name must be unique within the domain. For custom form types, to indicate that a field should be searchable, annotate it with @amazon.datazone#searchable. By default, searchable fields are indexed for semantic search, where related query terms will match the attribute value even if they are not stemmed or keyword matches. To indicate that a field should be indexed for lexical search (which disables semantic search but supports stemmed and partial matches), annotate it with @amazon.datazone#searchable(modes:["LEXICAL"]). To indicate that a field should be indexed for technical identifier search (for more information on technical identifier search, see: https://aws.amazon.com/blogs/big-data/streamline-data-discovery-with-precise-technical-identifier-search-in-amazon-sagemaker-unified-studio/), annotate it with @amazon.datazone#searchable(modes:["TECHNICAL"]). To denote that a field will store glossary term ids (which are filterable via the Search/SearchListings APIs), annotate it with @amazon.datazone#glossaryterm("${GLOSSARY_ID}"), where

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.formTypes.createFormType({ domainIdentifier: "some example string" });
  // TODO: Handle 'response' of type CreateFormTypeOutput
} catch (err) {
  // TODO: Handle 'err' of type FormTypes.CreateFormTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.formTypes
  .createFormType({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateFormTypeOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain in which this metadata form type is created. |
| <code>body?</code> | <code>[V2DomainsFormTypesRequest](src/models/v2-domains-form-types-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.formTypes.createFormType(request)`

- **OnSuccess**: <code>[CreateFormTypeOutput](src/models/create-form-type-output.ts)</code>
- **OnError**: throws <code>[FormTypes.CreateFormTypeError](src/resources/form-types.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.formTypes.createFormType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateFormTypeOutput, FormTypes.CreateFormTypeError&gt;</code>, with `result.value` of type <code>[CreateFormTypeOutput](src/models/create-form-type-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteFormType(request: FormTypes.DeleteFormTypeRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, FormTypes.DeleteFormTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes and metadata form type in Amazon DataZone. Prerequisites: The form type must exist in the domain. The form type must not be in use by any asset types or assets. The domain must be valid and accessible. User must have delete permissions on the form type. Any dependencies (such as linked asset types) must be removed first.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.formTypes.deleteFormType({
    domainIdentifier: "some example string",
    formTypeIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type FormTypes.DeleteFormTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.formTypes
  .deleteFormType({ domainIdentifier: "some example string", formTypeIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain in which the metadata form type is deleted. |
| <code>formTypeIdentifier</code> | <code>string</code> | The ID of the metadata form type that is deleted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.formTypes.deleteFormType(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[FormTypes.DeleteFormTypeError](src/resources/form-types.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.formTypes.deleteFormType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, FormTypes.DeleteFormTypeError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getFormType(request: FormTypes.GetFormTypeRequest, options?: RequestOptions): ApiPromise&lt;GetFormTypeOutput, FormTypes.GetFormTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a metadata form type in Amazon DataZone. Form types define the structure and validation rules for collecting metadata about assets in Amazon DataZone. They act as templates that ensure consistent metadata capture across similar types of assets, while allowing for customization to meet specific organizational needs. Form types can include required fields, validation rules, and dependencies, helping maintain high-quality metadata that makes data assets more discoverable and usable. The form type with the specified identifier must exist in the given domain. The domain must be valid and active. User must have permission on the form type. The form type should not be deleted or in an invalid state. One use case for this API is to determine whether a form field is indexed for search. A searchable field will be annotated with @amazon.datazone#searchable. By default, searchable fields are indexed for semantic search, where related query terms will match the attribute value even if they are not stemmed or keyword matches. If a field is indexed technical identifier search, it will be annotated with @amazon.datazone#searchable(modes:["TECHNICAL"]). If a field is indexed for lexical search

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.formTypes.getFormType({
    domainIdentifier: "some example string",
    formTypeIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type GetFormTypeOutput
} catch (err) {
  // TODO: Handle 'err' of type FormTypes.GetFormTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.formTypes
  .getFormType({ domainIdentifier: "some example string", formTypeIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetFormTypeOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain in which this metadata form type exists. |
| <code>formTypeIdentifier</code> | <code>string</code> | The ID of the metadata form type. |
| <code>revision?</code> | <code>string</code> | The revision of this metadata form type. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.formTypes.getFormType(request)`

- **OnSuccess**: <code>[GetFormTypeOutput](src/models/get-form-type-output.ts)</code>
- **OnError**: throws <code>[FormTypes.GetFormTypeError](src/resources/form-types.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.formTypes.getFormType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetFormTypeOutput, FormTypes.GetFormTypeError&gt;</code>, with `result.value` of type <code>[GetFormTypeOutput](src/models/get-form-type-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Glossaries

> Source: [Glossaries](src/resources/glossaries.ts)

<details>
<summary><code>createGlossary(request: Glossaries.CreateGlossaryRequest, options?: RequestOptions): ApiPromise&lt;CreateGlossaryOutput, Glossaries.CreateGlossaryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an Amazon DataZone business glossary. Specifies that this is a create glossary policy. A glossary serves as the central repository for business terminology and definitions within an organization. It helps establish and maintain a common language across different departments and teams, reducing miscommunication and ensuring consistent interpretation of business concepts. Glossaries can include hierarchical relationships between terms, cross-references, and links to actual data assets, making them invaluable for both business users and technical teams trying to understand and use data correctly. Prerequisites: Domain must exist and be in an active state. Owning project must exist and be accessible by the caller. The glossary name must be unique within the domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.glossaries.createGlossary({ domainIdentifier: "some example string" });
  // TODO: Handle 'response' of type CreateGlossaryOutput
} catch (err) {
  // TODO: Handle 'err' of type Glossaries.CreateGlossaryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.glossaries
  .createGlossary({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateGlossaryOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain in which this business glossary is created. |
| <code>body?</code> | <code>[V2DomainsGlossariesRequest](src/models/v2-domains-glossaries-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.glossaries.createGlossary(request)`

- **OnSuccess**: <code>[CreateGlossaryOutput](src/models/create-glossary-output.ts)</code>
- **OnError**: throws <code>[Glossaries.CreateGlossaryError](src/resources/glossaries.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.glossaries.createGlossary(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateGlossaryOutput, Glossaries.CreateGlossaryError&gt;</code>, with `result.value` of type <code>[CreateGlossaryOutput](src/models/create-glossary-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteGlossary(request: Glossaries.DeleteGlossaryRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Glossaries.DeleteGlossaryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a business glossary in Amazon DataZone. Prerequisites: The glossary must be in DISABLED state. The glossary must not have any glossary terms associated with it. The glossary must exist in the specified domain. The caller must have the datazone:DeleteGlossary permission in the domain and glossary. Glossary should not be linked to any active metadata forms.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.glossaries.deleteGlossary({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Glossaries.DeleteGlossaryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.glossaries
  .deleteGlossary({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain in which the business glossary is deleted. |
| <code>identifier</code> | <code>string</code> | The ID of the business glossary that is deleted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.glossaries.deleteGlossary(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Glossaries.DeleteGlossaryError](src/resources/glossaries.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.glossaries.deleteGlossary(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Glossaries.DeleteGlossaryError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getGlossary(request: Glossaries.GetGlossaryRequest, options?: RequestOptions): ApiPromise&lt;GetGlossaryOutput, Glossaries.GetGlossaryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a business glossary in Amazon DataZone. Prerequisites: The specified glossary ID must exist and be associated with the given domain. The caller must have the datazone:GetGlossary permission on the domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.glossaries.getGlossary({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type GetGlossaryOutput
} catch (err) {
  // TODO: Handle 'err' of type Glossaries.GetGlossaryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.glossaries
  .getGlossary({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetGlossaryOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain in which this business glossary exists. |
| <code>identifier</code> | <code>string</code> | The ID of the business glossary. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.glossaries.getGlossary(request)`

- **OnSuccess**: <code>[GetGlossaryOutput](src/models/get-glossary-output.ts)</code>
- **OnError**: throws <code>[Glossaries.GetGlossaryError](src/resources/glossaries.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.glossaries.getGlossary(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetGlossaryOutput, Glossaries.GetGlossaryError&gt;</code>, with `result.value` of type <code>[GetGlossaryOutput](src/models/get-glossary-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateGlossary(request: Glossaries.UpdateGlossaryRequest, options?: RequestOptions): ApiPromise&lt;UpdateGlossaryOutput, Glossaries.UpdateGlossaryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the business glossary in Amazon DataZone. Prerequisites: The glossary must exist in the given domain. The caller must have the datazone:UpdateGlossary permission to update it. When updating the name, the new name must be unique within the domain. The glossary must not be deleted or in a terminal state.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.glossaries.updateGlossary({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type UpdateGlossaryOutput
} catch (err) {
  // TODO: Handle 'err' of type Glossaries.UpdateGlossaryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.glossaries
  .updateGlossary({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateGlossaryOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain in which a business glossary is to be updated. |
| <code>identifier</code> | <code>string</code> | The identifier of the business glossary to be updated. |
| <code>body?</code> | <code>[V2DomainsGlossariesRequestUpdateGlossary](src/models/v2-domains-glossaries-request-update-glossary.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.glossaries.updateGlossary(request)`

- **OnSuccess**: <code>[UpdateGlossaryOutput](src/models/update-glossary-output.ts)</code>
- **OnError**: throws <code>[Glossaries.UpdateGlossaryError](src/resources/glossaries.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.glossaries.updateGlossary(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateGlossaryOutput, Glossaries.UpdateGlossaryError&gt;</code>, with `result.value` of type <code>[UpdateGlossaryOutput](src/models/update-glossary-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## GlossaryTerms

> Source: [GlossaryTerms](src/resources/glossary-terms.ts)

<details>
<summary><code>createGlossaryTerm(request: GlossaryTerms.CreateGlossaryTermRequest, options?: RequestOptions): ApiPromise&lt;CreateGlossaryTermOutput, GlossaryTerms.CreateGlossaryTermError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a business glossary term. A glossary term represents an individual entry within the Amazon DataZone glossary, serving as a standardized definition for a specific business concept or data element. Each term can include rich metadata such as detailed definitions, synonyms, related terms, and usage examples. Glossary terms can be linked directly to data assets, providing business context to technical data elements. This linking capability helps users understand the business meaning of data fields and ensures consistent interpretation across different systems and teams. Terms can also have relationships with other terms, creating a semantic network that reflects the complexity of business concepts. Prerequisites: Domain must exist. Glossary must exist. The term name must be unique within the glossary. Ensure term does not conflict with existing terms in hierarchy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.glossaryTerms.createGlossaryTerm({ domainIdentifier: "some example string" });
  // TODO: Handle 'response' of type CreateGlossaryTermOutput
} catch (err) {
  // TODO: Handle 'err' of type GlossaryTerms.CreateGlossaryTermError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.glossaryTerms
  .createGlossaryTerm({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateGlossaryTermOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain in which this business glossary term is created. |
| <code>body?</code> | <code>[V2DomainsGlossaryTermsRequest](src/models/v2-domains-glossary-terms-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.glossaryTerms.createGlossaryTerm(request)`

- **OnSuccess**: <code>[CreateGlossaryTermOutput](src/models/create-glossary-term-output.ts)</code>
- **OnError**: throws <code>[GlossaryTerms.CreateGlossaryTermError](src/resources/glossary-terms.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.glossaryTerms.createGlossaryTerm(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateGlossaryTermOutput, GlossaryTerms.CreateGlossaryTermError&gt;</code>, with `result.value` of type <code>[CreateGlossaryTermOutput](src/models/create-glossary-term-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteGlossaryTerm(request: GlossaryTerms.DeleteGlossaryTermRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, GlossaryTerms.DeleteGlossaryTermError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a business glossary term in Amazon DataZone. Prerequisites: Glossary term must exist and be active. The term must not be linked to other assets or child terms. Caller must have delete permissions in the domain/glossary. Ensure all associations (such as to assets or parent terms) are removed before deletion.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.glossaryTerms.deleteGlossaryTerm({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type GlossaryTerms.DeleteGlossaryTermError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.glossaryTerms
  .deleteGlossaryTerm({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain in which the business glossary term is deleted. |
| <code>identifier</code> | <code>string</code> | The ID of the business glossary term that is deleted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.glossaryTerms.deleteGlossaryTerm(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[GlossaryTerms.DeleteGlossaryTermError](src/resources/glossary-terms.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.glossaryTerms.deleteGlossaryTerm(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, GlossaryTerms.DeleteGlossaryTermError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getGlossaryTerm(request: GlossaryTerms.GetGlossaryTermRequest, options?: RequestOptions): ApiPromise&lt;GetGlossaryTermOutput, GlossaryTerms.GetGlossaryTermError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a business glossary term in Amazon DataZone. Prerequisites: Glossary term with identifier must exist in the domain. User must have permission on the glossary term. Domain must be accessible and active.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.glossaryTerms.getGlossaryTerm({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type GetGlossaryTermOutput
} catch (err) {
  // TODO: Handle 'err' of type GlossaryTerms.GetGlossaryTermError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.glossaryTerms
  .getGlossaryTerm({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetGlossaryTermOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain in which this business glossary term exists. |
| <code>identifier</code> | <code>string</code> | The ID of the business glossary term. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.glossaryTerms.getGlossaryTerm(request)`

- **OnSuccess**: <code>[GetGlossaryTermOutput](src/models/get-glossary-term-output.ts)</code>
- **OnError**: throws <code>[GlossaryTerms.GetGlossaryTermError](src/resources/glossary-terms.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.glossaryTerms.getGlossaryTerm(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetGlossaryTermOutput, GlossaryTerms.GetGlossaryTermError&gt;</code>, with `result.value` of type <code>[GetGlossaryTermOutput](src/models/get-glossary-term-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateGlossaryTerm(request: GlossaryTerms.UpdateGlossaryTermRequest, options?: RequestOptions): ApiPromise&lt;UpdateGlossaryTermOutput, GlossaryTerms.UpdateGlossaryTermError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a business glossary term in Amazon DataZone. Prerequisites: Glossary term must exist in the specified domain. New name must not conflict with existing terms in the same glossary. User must have permissions on the term. The term must not be in DELETED status.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.glossaryTerms.updateGlossaryTerm({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type UpdateGlossaryTermOutput
} catch (err) {
  // TODO: Handle 'err' of type GlossaryTerms.UpdateGlossaryTermError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.glossaryTerms
  .updateGlossaryTerm({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateGlossaryTermOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain in which a business glossary term is to be updated. |
| <code>identifier</code> | <code>string</code> | The identifier of the business glossary term that is to be updated. |
| <code>body?</code> | <code>[V2DomainsGlossaryTermsRequestUpdateGlossaryTerm](src/models/v2-domains-glossary-terms-request-update-glossary-term.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.glossaryTerms.updateGlossaryTerm(request)`

- **OnSuccess**: <code>[UpdateGlossaryTermOutput](src/models/update-glossary-term-output.ts)</code>
- **OnError**: throws <code>[GlossaryTerms.UpdateGlossaryTermError](src/resources/glossary-terms.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.glossaryTerms.updateGlossaryTerm(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateGlossaryTermOutput, GlossaryTerms.UpdateGlossaryTermError&gt;</code>, with `result.value` of type <code>[UpdateGlossaryTermOutput](src/models/update-glossary-term-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## GroupProfiles

> Source: [GroupProfiles](src/resources/group-profiles.ts)

<details>
<summary><code>createGroupProfile(request: GroupProfiles.CreateGroupProfileRequest, options?: RequestOptions): ApiPromise&lt;CreateGroupProfileOutput, GroupProfiles.CreateGroupProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a group profile in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.groupProfiles.createGroupProfile({ domainIdentifier: "some example string" });
  // TODO: Handle 'response' of type CreateGroupProfileOutput
} catch (err) {
  // TODO: Handle 'err' of type GroupProfiles.CreateGroupProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groupProfiles
  .createGroupProfile({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateGroupProfileOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain in which the group profile is created. |
| <code>body?</code> | <code>[V2DomainsGroupProfilesRequest](src/models/v2-domains-group-profiles-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groupProfiles.createGroupProfile(request)`

- **OnSuccess**: <code>[CreateGroupProfileOutput](src/models/create-group-profile-output.ts)</code>
- **OnError**: throws <code>[GroupProfiles.CreateGroupProfileError](src/resources/group-profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groupProfiles.createGroupProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateGroupProfileOutput, GroupProfiles.CreateGroupProfileError&gt;</code>, with `result.value` of type <code>[CreateGroupProfileOutput](src/models/create-group-profile-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getGroupProfile(request: GroupProfiles.GetGroupProfileRequest, options?: RequestOptions): ApiPromise&lt;GetGroupProfileOutput, GroupProfiles.GetGroupProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a group profile in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.groupProfiles.getGroupProfile({
    domainIdentifier: "some example string",
    groupIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type GetGroupProfileOutput
} catch (err) {
  // TODO: Handle 'err' of type GroupProfiles.GetGroupProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groupProfiles
  .getGroupProfile({ domainIdentifier: "some example string", groupIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetGroupProfileOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain in which the group profile exists. |
| <code>groupIdentifier</code> | <code>string</code> | The identifier of the group profile. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groupProfiles.getGroupProfile(request)`

- **OnSuccess**: <code>[GetGroupProfileOutput](src/models/get-group-profile-output.ts)</code>
- **OnError**: throws <code>[GroupProfiles.GetGroupProfileError](src/resources/group-profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groupProfiles.getGroupProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetGroupProfileOutput, GroupProfiles.GetGroupProfileError&gt;</code>, with `result.value` of type <code>[GetGroupProfileOutput](src/models/get-group-profile-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateGroupProfile(request: GroupProfiles.UpdateGroupProfileRequest, options?: RequestOptions): ApiPromise&lt;UpdateGroupProfileOutput, GroupProfiles.UpdateGroupProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the specified group profile in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.groupProfiles.updateGroupProfile({
    domainIdentifier: "some example string",
    groupIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type UpdateGroupProfileOutput
} catch (err) {
  // TODO: Handle 'err' of type GroupProfiles.UpdateGroupProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groupProfiles
  .updateGroupProfile({ domainIdentifier: "some example string", groupIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateGroupProfileOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain in which a group profile is updated. |
| <code>groupIdentifier</code> | <code>string</code> | The identifier of the group profile that is updated. |
| <code>body?</code> | <code>[V2DomainsGroupProfilesRequestUpdateGroupProfile](src/models/v2-domains-group-profiles-request-update-group-profile.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groupProfiles.updateGroupProfile(request)`

- **OnSuccess**: <code>[UpdateGroupProfileOutput](src/models/update-group-profile-output.ts)</code>
- **OnError**: throws <code>[GroupProfiles.UpdateGroupProfileError](src/resources/group-profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groupProfiles.updateGroupProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateGroupProfileOutput, GroupProfiles.UpdateGroupProfileError&gt;</code>, with `result.value` of type <code>[UpdateGroupProfileOutput](src/models/update-group-profile-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Lineage

> Source: [Lineage](src/resources/lineage.ts)

<details>
<summary><code>deleteLineageEvent(request: Lineage.DeleteLineageEventRequest, options?: RequestOptions): ApiPromise&lt;DeleteLineageEventOutput, Lineage.DeleteLineageEventError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified lineage event.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lineage.deleteLineageEvent({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type DeleteLineageEventOutput
} catch (err) {
  // TODO: Handle 'err' of type Lineage.DeleteLineageEventError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lineage
  .deleteLineageEvent({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteLineageEventOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain. |
| <code>identifier</code> | <code>string</code> | The ID of the lineage event. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lineage.deleteLineageEvent(request)`

- **OnSuccess**: <code>[DeleteLineageEventOutput](src/models/delete-lineage-event-output.ts)</code>
- **OnError**: throws <code>[Lineage.DeleteLineageEventError](src/resources/lineage.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lineage.deleteLineageEvent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteLineageEventOutput, Lineage.DeleteLineageEventError&gt;</code>, with `result.value` of type <code>[DeleteLineageEventOutput](src/models/delete-lineage-event-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLineageEvent(request: Lineage.GetLineageEventRequest, options?: RequestOptions): ApiPromise&lt;GetLineageEventOutput, Lineage.GetLineageEventError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the lineage event.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lineage.getLineageEvent({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type GetLineageEventOutput
} catch (err) {
  // TODO: Handle 'err' of type Lineage.GetLineageEventError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lineage
  .getLineageEvent({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetLineageEventOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain. |
| <code>identifier</code> | <code>string</code> | The ID of the lineage event. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lineage.getLineageEvent(request)`

- **OnSuccess**: <code>[GetLineageEventOutput](src/models/get-lineage-event-output.ts)</code>
- **OnError**: throws <code>[Lineage.GetLineageEventError](src/resources/lineage.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lineage.getLineageEvent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetLineageEventOutput, Lineage.GetLineageEventError&gt;</code>, with `result.value` of type <code>[GetLineageEventOutput](src/models/get-lineage-event-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLineageNode(request: Lineage.GetLineageNodeRequest, options?: RequestOptions): ApiPromise&lt;GetLineageNodeOutput, Lineage.GetLineageNodeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the data lineage node.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lineage.getLineageNode({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type GetLineageNodeOutput
} catch (err) {
  // TODO: Handle 'err' of type Lineage.GetLineageNodeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lineage
  .getLineageNode({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetLineageNodeOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain in which you want to get the data lineage node. |
| <code>identifier</code> | <code>string</code> | The ID of the data lineage node that you want to get. Both, a lineage node identifier generated by Amazon DataZone and a sourceIdentifier of the lineage node are supported. If sourceIdentifier is greater than 1800 characters, you can use lineage node identifier generated by Amazon DataZone to get the node details. |
| <code>timestamp?</code> | <code>string</code> | The event time stamp for which you want to get the data lineage node. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lineage.getLineageNode(request)`

- **OnSuccess**: <code>[GetLineageNodeOutput](src/models/get-lineage-node-output.ts)</code>
- **OnError**: throws <code>[Lineage.GetLineageNodeError](src/resources/lineage.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lineage.getLineageNode(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetLineageNodeOutput, Lineage.GetLineageNodeError&gt;</code>, with `result.value` of type <code>[GetLineageNodeOutput](src/models/get-lineage-node-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listLineageEvents(request: Lineage.ListLineageEventsRequest, options?: RequestOptions): ApiPromise&lt;ListLineageEventsOutput, Lineage.ListLineageEventsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists lineage events.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lineage.listLineageEvents({ domainIdentifier: "some example string" });
  // TODO: Handle 'response' of type ListLineageEventsOutput
} catch (err) {
  // TODO: Handle 'err' of type Lineage.ListLineageEventsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lineage
  .listLineageEvents({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListLineageEventsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain where you want to list lineage events. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of lineage events to return in a single call to ListLineageEvents. When the number of lineage events to be listed is greater than the value of MaxResults, the response contains a NextToken value that you can use in a subsequent call to ListLineageEvents to list the next set of lineage events. |
| <code>timestampAfter?</code> | <code>string</code> | The after timestamp of a lineage event. |
| <code>timestampBefore?</code> | <code>string</code> | The before timestamp of a lineage event. |
| <code>processingStatus?</code> | <code>[ProcessingStatusListLineageEvents](src/models/processing-status-list-lineage-events.ts)</code> | The processing status of a lineage event. |
| <code>sortOrder?</code> | <code>[SortOrder](src/models/sort-order.ts)</code> | The sort order of the lineage events. |
| <code>nextToken?</code> | <code>string</code> | When the number of lineage events is greater than the default value for the MaxResults parameter, or if you explicitly specify a value for MaxResults that is less than the number of lineage events, the response includes a pagination token named NextToken. You can specify this NextToken value in a subsequent call to ListLineageEvents to list the next set of lineage events. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lineage.listLineageEvents(request)`

- **OnSuccess**: <code>[ListLineageEventsOutput](src/models/list-lineage-events-output.ts)</code>
- **OnError**: throws <code>[Lineage.ListLineageEventsError](src/resources/lineage.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lineage.listLineageEvents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListLineageEventsOutput, Lineage.ListLineageEventsError&gt;</code>, with `result.value` of type <code>[ListLineageEventsOutput](src/models/list-lineage-events-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postLineageEvent(request: Lineage.PostLineageEventRequest, options?: RequestOptions): ApiPromise&lt;PostLineageEventOutput, Lineage.PostLineageEventError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Posts a data lineage event.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lineage.postLineageEvent({ domainIdentifier: "some example string" });
  // TODO: Handle 'response' of type PostLineageEventOutput
} catch (err) {
  // TODO: Handle 'err' of type Lineage.PostLineageEventError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lineage
  .postLineageEvent({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PostLineageEventOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain where you want to post a data lineage event. |
| <code>clientToken?</code> | <code>string</code> | A unique, case-sensitive identifier that is provided to ensure the idempotency of the request. |
| <code>body?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lineage.postLineageEvent(request)`

- **OnSuccess**: <code>[PostLineageEventOutput](src/models/post-lineage-event-output.ts)</code>
- **OnError**: throws <code>[Lineage.PostLineageEventError](src/resources/lineage.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lineage.postLineageEvent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PostLineageEventOutput, Lineage.PostLineageEventError&gt;</code>, with `result.value` of type <code>[PostLineageEventOutput](src/models/post-lineage-event-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Listings

> Source: [Listings](src/resources/listings.ts)

<details>
<summary><code>createListingChangeSet(request: Listings.CreateListingChangeSetRequest, options?: RequestOptions): ApiPromise&lt;CreateListingChangeSetOutput, Listings.CreateListingChangeSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Publishes a listing (a record of an asset at a given time) or removes a listing from the catalog.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.listings.createListingChangeSet({ domainIdentifier: "some example string" });
  // TODO: Handle 'response' of type CreateListingChangeSetOutput
} catch (err) {
  // TODO: Handle 'err' of type Listings.CreateListingChangeSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.listings
  .createListingChangeSet({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateListingChangeSetOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain. |
| <code>body?</code> | <code>[V2DomainsListingsChangeSetRequest](src/models/v2-domains-listings-change-set-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listings.createListingChangeSet(request)`

- **OnSuccess**: <code>[CreateListingChangeSetOutput](src/models/create-listing-change-set-output.ts)</code>
- **OnError**: throws <code>[Listings.CreateListingChangeSetError](src/resources/listings.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listings.createListingChangeSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateListingChangeSetOutput, Listings.CreateListingChangeSetError&gt;</code>, with `result.value` of type <code>[CreateListingChangeSetOutput](src/models/create-listing-change-set-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteListing(request: Listings.DeleteListingRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Listings.DeleteListingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a listing (a record of an asset at a given time).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.listings.deleteListing({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Listings.DeleteListingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.listings
  .deleteListing({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain. |
| <code>identifier</code> | <code>string</code> | The ID of the listing to be deleted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listings.deleteListing(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Listings.DeleteListingError](src/resources/listings.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listings.deleteListing(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Listings.DeleteListingError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getListing(request: Listings.GetListingRequest, options?: RequestOptions): ApiPromise&lt;GetListingOutput, Listings.GetListingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a listing (a record of an asset at a given time). If you specify a listing version, only details that are specific to that version are returned.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.listings.getListing({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type GetListingOutput
} catch (err) {
  // TODO: Handle 'err' of type Listings.GetListingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.listings
  .getListing({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetListingOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain. |
| <code>identifier</code> | <code>string</code> | The ID of the listing. |
| <code>listingRevision?</code> | <code>string</code> | The revision of the listing. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listings.getListing(request)`

- **OnSuccess**: <code>[GetListingOutput](src/models/get-listing-output.ts)</code>
- **OnError**: throws <code>[Listings.GetListingError](src/resources/listings.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listings.getListing(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetListingOutput, Listings.GetListingError&gt;</code>, with `result.value` of type <code>[GetListingOutput](src/models/get-listing-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>searchListings(request: Listings.SearchListingsRequest, options?: RequestOptions): ApiPromise&lt;SearchListingsOutput, Listings.SearchListingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Searches listings in Amazon DataZone. SearchListings is a powerful capability that enables users to discover and explore published assets and data products across their organization. It provides both basic and advanced search functionality, allowing users to find resources based on names, descriptions, metadata, and other attributes. SearchListings also supports filtering using various criteria such as creation date, owner, or status. This API is essential for making the wealth of data resources in an organization discoverable and usable, helping users find the right data for their needs quickly and efficiently. SearchListings returns results in a paginated format. When the result set is large, the response will include a nextToken, which can be used to retrieve the next page of results. The SearchListings API gives users flexibility in specifying what kind of search is run. To run a standard free-text search, the searchText parameter must be supplied. By default, all searchable fields are indexed for semantic search and will return semantic matches for SearchListings queries. To prevent semantic search indexing for a custom form attribute, see the CreateFormType API documentation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.listings.searchListings({ domainIdentifier: "some example string" });
  // TODO: Handle 'response' of type SearchListingsOutput
} catch (err) {
  // TODO: Handle 'err' of type Listings.SearchListingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.listings
  .searchListings({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SearchListingsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the domain in which to search listings. |
| <code>body?</code> | <code>[V2DomainsListingsSearchRequest](src/models/v2-domains-listings-search-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listings.searchListings(request)`

- **OnSuccess**: <code>[SearchListingsOutput](src/models/search-listings-output.ts)</code>
- **OnError**: throws <code>[Listings.SearchListingsError](src/resources/listings.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listings.searchListings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SearchListingsOutput, Listings.SearchListingsError&gt;</code>, with `result.value` of type <code>[SearchListingsOutput](src/models/search-listings-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## MetadataGenerationRuns

> Source: [MetadataGenerationRuns](src/resources/metadata-generation-runs.ts)

<details>
<summary><code>getMetadataGenerationRun(request: MetadataGenerationRuns.GetMetadataGenerationRunRequest, options?: RequestOptions): ApiPromise&lt;GetMetadataGenerationRunOutput, MetadataGenerationRuns.GetMetadataGenerationRunError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a metadata generation run in Amazon DataZone. Prerequisites: Valid domain and run identifier. The metadata generation run must exist. User must have read access to the metadata run.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.metadataGenerationRuns.getMetadataGenerationRun({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type GetMetadataGenerationRunOutput
} catch (err) {
  // TODO: Handle 'err' of type MetadataGenerationRuns.GetMetadataGenerationRunError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.metadataGenerationRuns
  .getMetadataGenerationRun({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetMetadataGenerationRunOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain the metadata generation run of which you want to get. |
| <code>identifier</code> | <code>string</code> | The identifier of the metadata generation run. |
| <code>type?</code> | <code>[TypeVariantVipskw](src/models/type-variant-vipskw.ts)</code> | The type of the metadata generation run. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.metadataGenerationRuns.getMetadataGenerationRun(request)`

- **OnSuccess**: <code>[GetMetadataGenerationRunOutput](src/models/get-metadata-generation-run-output.ts)</code>
- **OnError**: throws <code>[MetadataGenerationRuns.GetMetadataGenerationRunError](src/resources/metadata-generation-runs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.metadataGenerationRuns.getMetadataGenerationRun(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetMetadataGenerationRunOutput, MetadataGenerationRuns.GetMetadataGenerationRunError&gt;</code>, with `result.value` of type <code>[GetMetadataGenerationRunOutput](src/models/get-metadata-generation-run-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listMetadataGenerationRuns(request: MetadataGenerationRuns.ListMetadataGenerationRunsRequest, options?: RequestOptions): ApiPromise&lt;ListMetadataGenerationRunsOutput, MetadataGenerationRuns.ListMetadataGenerationRunsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all metadata generation runs. Metadata generation runs represent automated processes that leverage AI/ML capabilities to create or enhance asset metadata at scale. This feature helps organizations maintain comprehensive and consistent metadata across large numbers of assets without manual intervention. It can automatically generate business descriptions, tags, and other metadata elements, significantly reducing the time and effort required for metadata management while improving consistency and completeness. Prerequisites: Valid domain identifier. User must have access to metadata generation runs in the domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.metadataGenerationRuns.listMetadataGenerationRuns({
    domainIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type ListMetadataGenerationRunsOutput
} catch (err) {
  // TODO: Handle 'err' of type MetadataGenerationRuns.ListMetadataGenerationRunsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.metadataGenerationRuns
  .listMetadataGenerationRuns({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListMetadataGenerationRunsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain where you want to list metadata generation runs. |
| <code>status?</code> | <code>[StatusListMetadataGenerationRuns](src/models/status-list-metadata-generation-runs.ts)</code> | The status of the metadata generation runs. |
| <code>type?</code> | <code>[TypeVariantVipskw](src/models/type-variant-vipskw.ts)</code> | The type of the metadata generation runs. |
| <code>nextToken?</code> | <code>string</code> | When the number of metadata generation runs is greater than the default value for the MaxResults parameter, or if you explicitly specify a value for MaxResults that is less than the number of metadata generation runs, the response includes a pagination token named NextToken. You can specify this NextToken value in a subsequent call to ListMetadataGenerationRuns to list the next set of revisions. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of metadata generation runs to return in a single call to ListMetadataGenerationRuns. When the number of metadata generation runs to be listed is greater than the value of MaxResults, the response contains a NextToken value that you can use in a subsequent call to ListMetadataGenerationRuns to list the next set of revisions. |
| <code>targetIdentifier?</code> | <code>string</code> | The target ID for which you want to list metadata generation runs. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.metadataGenerationRuns.listMetadataGenerationRuns(request)`

- **OnSuccess**: <code>[ListMetadataGenerationRunsOutput](src/models/list-metadata-generation-runs-output.ts)</code>
- **OnError**: throws <code>[MetadataGenerationRuns.ListMetadataGenerationRunsError](src/resources/metadata-generation-runs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.metadataGenerationRuns.listMetadataGenerationRuns(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListMetadataGenerationRunsOutput, MetadataGenerationRuns.ListMetadataGenerationRunsError&gt;</code>, with `result.value` of type <code>[ListMetadataGenerationRunsOutput](src/models/list-metadata-generation-runs-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startMetadataGenerationRun(request: MetadataGenerationRuns.StartMetadataGenerationRunRequest, options?: RequestOptions): ApiPromise&lt;StartMetadataGenerationRunOutput, MetadataGenerationRuns.StartMetadataGenerationRunError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts the metadata generation run. Prerequisites: Asset must be created and belong to the specified domain and project. Asset type must be supported for metadata generation (e.g., Amazon Web Services Glue table). Asset must have a structured schema with valid rows and columns. Valid values for --type: BUSINESS_DESCRIPTIONS, BUSINESS_NAMES, BUSINESS_GLOSSARY_ASSOCIATIONS. The user must have permission to run metadata generation in the domain/project.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.metadataGenerationRuns.startMetadataGenerationRun({
    domainIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type StartMetadataGenerationRunOutput
} catch (err) {
  // TODO: Handle 'err' of type MetadataGenerationRuns.StartMetadataGenerationRunError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.metadataGenerationRuns
  .startMetadataGenerationRun({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartMetadataGenerationRunOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain where you want to start a metadata generation run. |
| <code>body?</code> | <code>[V2DomainsMetadataGenerationRunsRequest](src/models/v2-domains-metadata-generation-runs-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.metadataGenerationRuns.startMetadataGenerationRun(request)`

- **OnSuccess**: <code>[StartMetadataGenerationRunOutput](src/models/start-metadata-generation-run-output.ts)</code>
- **OnError**: throws <code>[MetadataGenerationRuns.StartMetadataGenerationRunError](src/resources/metadata-generation-runs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.metadataGenerationRuns.startMetadataGenerationRun(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartMetadataGenerationRunOutput, MetadataGenerationRuns.StartMetadataGenerationRunError&gt;</code>, with `result.value` of type <code>[StartMetadataGenerationRunOutput](src/models/start-metadata-generation-run-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## NotebookRuns

> Source: [NotebookRuns](src/resources/notebook-runs.ts)

<details>
<summary><code>getNotebookRun(request: NotebookRuns.GetNotebookRunRequest, options?: RequestOptions): ApiPromise&lt;GetNotebookRunOutput, NotebookRuns.GetNotebookRunError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the details of a notebook run in Amazon SageMaker Unified Studio.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.notebookRuns.getNotebookRun({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type GetNotebookRunOutput
} catch (err) {
  // TODO: Handle 'err' of type NotebookRuns.GetNotebookRunError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.notebookRuns
  .getNotebookRun({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetNotebookRunOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon SageMaker Unified Studio domain in which the notebook run exists. |
| <code>identifier</code> | <code>string</code> | The identifier of the notebook run. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.notebookRuns.getNotebookRun(request)`

- **OnSuccess**: <code>[GetNotebookRunOutput](src/models/get-notebook-run-output.ts)</code>
- **OnError**: throws <code>[NotebookRuns.GetNotebookRunError](src/resources/notebook-runs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.notebookRuns.getNotebookRun(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetNotebookRunOutput, NotebookRuns.GetNotebookRunError&gt;</code>, with `result.value` of type <code>[GetNotebookRunOutput](src/models/get-notebook-run-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listNotebookRuns(request: NotebookRuns.ListNotebookRunsRequest, options?: RequestOptions): ApiPromise&lt;ListNotebookRunsOutput, NotebookRuns.ListNotebookRunsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists notebook runs in Amazon SageMaker Unified Studio.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.notebookRuns.listNotebookRuns({
    domainIdentifier: "some example string",
    owningProjectIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type ListNotebookRunsOutput
} catch (err) {
  // TODO: Handle 'err' of type NotebookRuns.ListNotebookRunsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.notebookRuns
  .listNotebookRuns({
    domainIdentifier: "some example string",
    owningProjectIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListNotebookRunsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon SageMaker Unified Studio domain in which to list notebook runs. |
| <code>owningProjectIdentifier</code> | <code>string</code> | The identifier of the project that owns the notebook runs. |
| <code>notebookIdentifier?</code> | <code>string</code> | The identifier of the notebook to filter runs by. |
| <code>status?</code> | <code>[StatusListNotebookRuns](src/models/status-list-notebook-runs.ts)</code> | The status to filter notebook runs by. |
| <code>scheduleIdentifier?</code> | <code>string</code> | The identifier of the schedule to filter notebook runs by. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of notebook runs to return in a single call. When the number of notebook runs exceeds the value of MaxResults, the response contains a NextToken value. |
| <code>sortOrder?</code> | <code>[SortOrder](src/models/sort-order.ts)</code> | The sort order for the results. |
| <code>nextToken?</code> | <code>string</code> | When the number of notebook runs is greater than the default value for the MaxResults parameter, or if you explicitly specify a value for MaxResults that is less than the number of notebook runs, the response includes a pagination token named NextToken. You can specify this NextToken value in a subsequent call to ListNotebookRuns to list the next set of notebook runs. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.notebookRuns.listNotebookRuns(request)`

- **OnSuccess**: <code>[ListNotebookRunsOutput](src/models/list-notebook-runs-output.ts)</code>
- **OnError**: throws <code>[NotebookRuns.ListNotebookRunsError](src/resources/notebook-runs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.notebookRuns.listNotebookRuns(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListNotebookRunsOutput, NotebookRuns.ListNotebookRunsError&gt;</code>, with `result.value` of type <code>[ListNotebookRunsOutput](src/models/list-notebook-runs-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startNotebookRun(request: NotebookRuns.StartNotebookRunRequest, options?: RequestOptions): ApiPromise&lt;StartNotebookRunOutput, NotebookRuns.StartNotebookRunError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a notebook run in Amazon SageMaker Unified Studio. A notebook run represents the execution of an Amazon SageMaker notebook within a project. You can configure compute, network, timeout, and environment settings for the run.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.notebookRuns.startNotebookRun({ domainIdentifier: "some example string" });
  // TODO: Handle 'response' of type StartNotebookRunOutput
} catch (err) {
  // TODO: Handle 'err' of type NotebookRuns.StartNotebookRunError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.notebookRuns
  .startNotebookRun({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartNotebookRunOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon SageMaker Unified Studio domain in which the notebook run is started. |
| <code>body?</code> | <code>[V2DomainsNotebookRunsRequest](src/models/v2-domains-notebook-runs-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.notebookRuns.startNotebookRun(request)`

- **OnSuccess**: <code>[StartNotebookRunOutput](src/models/start-notebook-run-output.ts)</code>
- **OnError**: throws <code>[NotebookRuns.StartNotebookRunError](src/resources/notebook-runs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.notebookRuns.startNotebookRun(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartNotebookRunOutput, NotebookRuns.StartNotebookRunError&gt;</code>, with `result.value` of type <code>[StartNotebookRunOutput](src/models/start-notebook-run-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Notebooks

> Source: [Notebooks](src/resources/notebooks.ts)

<details>
<summary><code>createNotebook(request: Notebooks.CreateNotebookRequest, options?: RequestOptions): ApiPromise&lt;CreateNotebookOutput, Notebooks.CreateNotebookError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a notebook in Amazon SageMaker Unified Studio. A notebook is a collaborative document within a project that contains code cells for interactive computing.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.notebooks.createNotebook({ domainIdentifier: "some example string" });
  // TODO: Handle 'response' of type CreateNotebookOutput
} catch (err) {
  // TODO: Handle 'err' of type Notebooks.CreateNotebookError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.notebooks
  .createNotebook({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateNotebookOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon SageMaker Unified Studio domain in which to create the notebook. |
| <code>body?</code> | <code>[V2DomainsNotebooksRequest](src/models/v2-domains-notebooks-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.notebooks.createNotebook(request)`

- **OnSuccess**: <code>[CreateNotebookOutput](src/models/create-notebook-output.ts)</code>
- **OnError**: throws <code>[Notebooks.CreateNotebookError](src/resources/notebooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.notebooks.createNotebook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateNotebookOutput, Notebooks.CreateNotebookError&gt;</code>, with `result.value` of type <code>[CreateNotebookOutput](src/models/create-notebook-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteNotebook(request: Notebooks.DeleteNotebookRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Notebooks.DeleteNotebookError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a notebook in Amazon SageMaker Unified Studio.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.notebooks.deleteNotebook({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Notebooks.DeleteNotebookError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.notebooks
  .deleteNotebook({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon SageMaker Unified Studio domain in which the notebook exists. |
| <code>identifier</code> | <code>string</code> | The identifier of the notebook to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.notebooks.deleteNotebook(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Notebooks.DeleteNotebookError](src/resources/notebooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.notebooks.deleteNotebook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Notebooks.DeleteNotebookError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getNotebook(request: Notebooks.GetNotebookRequest, options?: RequestOptions): ApiPromise&lt;GetNotebookOutput, Notebooks.GetNotebookError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the details of a notebook in Amazon SageMaker Unified Studio.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.notebooks.getNotebook({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type GetNotebookOutput
} catch (err) {
  // TODO: Handle 'err' of type Notebooks.GetNotebookError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.notebooks
  .getNotebook({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetNotebookOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon SageMaker Unified Studio domain in which the notebook exists. |
| <code>identifier</code> | <code>string</code> | The identifier of the notebook. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.notebooks.getNotebook(request)`

- **OnSuccess**: <code>[GetNotebookOutput](src/models/get-notebook-output.ts)</code>
- **OnError**: throws <code>[Notebooks.GetNotebookError](src/resources/notebooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.notebooks.getNotebook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetNotebookOutput, Notebooks.GetNotebookError&gt;</code>, with `result.value` of type <code>[GetNotebookOutput](src/models/get-notebook-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listNotebooks(request: Notebooks.ListNotebooksRequest, options?: RequestOptions): ApiPromise&lt;ListNotebooksOutput, Notebooks.ListNotebooksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists notebooks in Amazon SageMaker Unified Studio.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.notebooks.listNotebooks({
    domainIdentifier: "some example string",
    owningProjectIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type ListNotebooksOutput
} catch (err) {
  // TODO: Handle 'err' of type Notebooks.ListNotebooksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.notebooks
  .listNotebooks({ domainIdentifier: "some example string", owningProjectIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListNotebooksOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon SageMaker Unified Studio domain in which to list notebooks. |
| <code>owningProjectIdentifier</code> | <code>string</code> | The identifier of the project that owns the notebooks. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of notebooks to return in a single call. When the number of notebooks exceeds the value of MaxResults, the response contains a NextToken value. |
| <code>sortOrder?</code> | <code>[SortOrder](src/models/sort-order.ts)</code> | The sort order for the results. |
| <code>sortBy?</code> | <code>[SortByAmazonDataZoneNotebooksApi](src/models/sort-by-amazon-data-zone-notebooks-api.ts)</code> | The field to sort the results by. |
| <code>status?</code> | <code>[StatusListNotebooks](src/models/status-list-notebooks.ts)</code> | The status to filter notebooks by. |
| <code>type?</code> | <code>[TypeListNotebooks](src/models/type-list-notebooks.ts)</code> | The type to filter notebooks by. |
| <code>nextToken?</code> | <code>string</code> | When the number of notebooks is greater than the default value for the MaxResults parameter, or if you explicitly specify a value for MaxResults that is less than the number of notebooks, the response includes a pagination token named NextToken. You can specify this NextToken value in a subsequent call to ListNotebooks to list the next set of notebooks. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.notebooks.listNotebooks(request)`

- **OnSuccess**: <code>[ListNotebooksOutput](src/models/list-notebooks-output.ts)</code>
- **OnError**: throws <code>[Notebooks.ListNotebooksError](src/resources/notebooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.notebooks.listNotebooks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListNotebooksOutput, Notebooks.ListNotebooksError&gt;</code>, with `result.value` of type <code>[ListNotebooksOutput](src/models/list-notebooks-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateNotebook(request: Notebooks.UpdateNotebookRequest, options?: RequestOptions): ApiPromise&lt;UpdateNotebookOutput, Notebooks.UpdateNotebookError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a notebook in Amazon SageMaker Unified Studio.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.notebooks.updateNotebook({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type UpdateNotebookOutput
} catch (err) {
  // TODO: Handle 'err' of type Notebooks.UpdateNotebookError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.notebooks
  .updateNotebook({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateNotebookOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon SageMaker Unified Studio domain in which the notebook exists. |
| <code>identifier</code> | <code>string</code> | The identifier of the notebook to update. |
| <code>body?</code> | <code>[V2DomainsNotebooksRequestUpdateNotebook](src/models/v2-domains-notebooks-request-update-notebook.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.notebooks.updateNotebook(request)`

- **OnSuccess**: <code>[UpdateNotebookOutput](src/models/update-notebook-output.ts)</code>
- **OnError**: throws <code>[Notebooks.UpdateNotebookError](src/resources/notebooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.notebooks.updateNotebook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateNotebookOutput, Notebooks.UpdateNotebookError&gt;</code>, with `result.value` of type <code>[UpdateNotebookOutput](src/models/update-notebook-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>acceptPredictions(request: Operations.AcceptPredictionsRequest, options?: RequestOptions): ApiPromise&lt;AcceptPredictionsOutput, Operations.AcceptPredictionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Accepts automatically generated business-friendly metadata for your Amazon DataZone assets.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.acceptPredictions({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type AcceptPredictionsOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.AcceptPredictionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .acceptPredictions({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AcceptPredictionsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain. |
| <code>identifier</code> | <code>string</code> | The identifier of the asset. |
| <code>revision?</code> | <code>string</code> | The revision that is to be made to the asset. |
| <code>body?</code> | <code>[V2DomainsAssetsAcceptPredictionsRequest](src/models/v2-domains-assets-accept-predictions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.acceptPredictions(request)`

- **OnSuccess**: <code>[AcceptPredictionsOutput](src/models/accept-predictions-output.ts)</code>
- **OnError**: throws <code>[Operations.AcceptPredictionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.acceptPredictions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AcceptPredictionsOutput, Operations.AcceptPredictionsError&gt;</code>, with `result.value` of type <code>[AcceptPredictionsOutput](src/models/accept-predictions-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>acceptSubscriptionRequest(request: Operations.AcceptSubscriptionRequestRequest, options?: RequestOptions): ApiPromise&lt;AcceptSubscriptionRequestOutput, Operations.AcceptSubscriptionRequestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Accepts a subscription request to a specific asset.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.acceptSubscriptionRequest({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type AcceptSubscriptionRequestOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.AcceptSubscriptionRequestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .acceptSubscriptionRequest({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AcceptSubscriptionRequestOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The Amazon DataZone domain where the specified subscription request is being accepted. |
| <code>identifier</code> | <code>string</code> | The unique identifier of the subscription request that is to be accepted. |
| <code>body?</code> | <code>[V2DomainsSubscriptionRequestsAcceptRequest](src/models/v2-domains-subscription-requests-accept-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.acceptSubscriptionRequest(request)`

- **OnSuccess**: <code>[AcceptSubscriptionRequestOutput](src/models/accept-subscription-request-output.ts)</code>
- **OnError**: throws <code>[Operations.AcceptSubscriptionRequestError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.acceptSubscriptionRequest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AcceptSubscriptionRequestOutput, Operations.AcceptSubscriptionRequestError&gt;</code>, with `result.value` of type <code>[AcceptSubscriptionRequestOutput](src/models/accept-subscription-request-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>addEntityOwner(request: Operations.AddEntityOwnerRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.AddEntityOwnerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds the owner of an entity (a domain unit).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.addEntityOwner({
    domainIdentifier: "some example string",
    entityType: EntityTypeAmazonDataZoneOperationsApi.DomainUnit,
    entityIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.AddEntityOwnerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .addEntityOwner({
    domainIdentifier: "some example string",
    entityType: EntityTypeAmazonDataZoneOperationsApi.DomainUnit,
    entityIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain in which you want to add the entity owner. |
| <code>entityType</code> | <code>[EntityTypeAmazonDataZoneOperationsApi](src/models/entity-type-amazon-data-zone-operations-api.ts)</code> | The type of an entity. |
| <code>entityIdentifier</code> | <code>string</code> | The ID of the entity to which you want to add an owner. |
| <code>body?</code> | <code>[V2DomainsEntitiesEntityIdentifierAddOwnerRequest](src/models/v2-domains-entities-entity-identifier-add-owner-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.addEntityOwner(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.AddEntityOwnerError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.addEntityOwner(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.AddEntityOwnerError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>addPolicyGrant(request: Operations.AddPolicyGrantRequest, options?: RequestOptions): ApiPromise&lt;AddPolicyGrantOutput, Operations.AddPolicyGrantError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds a policy grant (an authorization policy) to a specified entity, including domain units, environment blueprint configurations, or environment profiles.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.addPolicyGrant({
    domainIdentifier: "some example string",
    entityType: EntityTypeEnvironmentblueprintconfiguration.DomainUnit,
    entityIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type AddPolicyGrantOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.AddPolicyGrantError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .addPolicyGrant({
    domainIdentifier: "some example string",
    entityType: EntityTypeEnvironmentblueprintconfiguration.DomainUnit,
    entityIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AddPolicyGrantOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain where you want to add a policy grant. |
| <code>entityType</code> | <code>[EntityTypeEnvironmentblueprintconfiguration](src/models/entity-type-environmentblueprintconfiguration.ts)</code> | The type of entity (resource) to which the grant is added. |
| <code>entityIdentifier</code> | <code>string</code> | The ID of the entity (resource) to which you want to add a policy grant. |
| <code>body?</code> | <code>[V2DomainsPoliciesManagedEntityIdentifierAddGrantRequest](src/models/v2-domains-policies-managed-entity-identifier-add-grant-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.addPolicyGrant(request)`

- **OnSuccess**: <code>[AddPolicyGrantOutput](src/models/add-policy-grant-output.ts)</code>
- **OnError**: throws <code>[Operations.AddPolicyGrantError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.addPolicyGrant(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AddPolicyGrantOutput, Operations.AddPolicyGrantError&gt;</code>, with `result.value` of type <code>[AddPolicyGrantOutput](src/models/add-policy-grant-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>associateEnvironmentRole(request: Operations.AssociateEnvironmentRoleRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.AssociateEnvironmentRoleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates the environment role in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.associateEnvironmentRole({
    domainIdentifier: "some example string",
    environmentIdentifier: "some example string",
    environmentRoleArn: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.AssociateEnvironmentRoleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .associateEnvironmentRole({
    domainIdentifier: "some example string",
    environmentIdentifier: "some example string",
    environmentRoleArn: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain in which the environment role is associated. |
| <code>environmentIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone environment. |
| <code>environmentRoleArn</code> | <code>string</code> | The ARN of the environment role. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.associateEnvironmentRole(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.AssociateEnvironmentRoleError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.associateEnvironmentRole(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.AssociateEnvironmentRoleError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>associateGovernedTerms(request: Operations.AssociateGovernedTermsRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.AssociateGovernedTermsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates governed terms with an asset.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.associateGovernedTerms({
    domainIdentifier: "some example string",
    entityIdentifier: "some example string",
    entityType: EntityTypeAsset.Asset,
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.AssociateGovernedTermsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .associateGovernedTerms({
    domainIdentifier: "some example string",
    entityIdentifier: "some example string",
    entityType: EntityTypeAsset.Asset,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain where governed terms are to be associated with an asset. |
| <code>entityIdentifier</code> | <code>string</code> | The ID of the asset with which you want to associate a governed term. |
| <code>entityType</code> | <code>[EntityTypeAsset](src/models/entity-type-asset.ts)</code> | The type of the asset with which you want to associate a governed term. |
| <code>body?</code> | <code>[V2DomainsEntitiesEntityIdentifierAssociateGovernedTermsRequest](src/models/v2-domains-entities-entity-identifier-associate-governed-terms-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.associateGovernedTerms(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.AssociateGovernedTermsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.associateGovernedTerms(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.AssociateGovernedTermsError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchGetAttributesMetadata(request: Operations.BatchGetAttributesMetadataRequest, options?: RequestOptions): ApiPromise&lt;BatchGetAttributesMetadataOutput, Operations.BatchGetAttributesMetadataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the attribute metadata.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.batchGetAttributesMetadata({
    domainIdentifier: "some example string",
    entityType: EntityTypeAssetListing.Asset,
    entityIdentifier: "some example string",
    attributeIdentifier: ["some example string"],
  });
  // TODO: Handle 'response' of type BatchGetAttributesMetadataOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.BatchGetAttributesMetadataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .batchGetAttributesMetadata({
    domainIdentifier: "some example string",
    entityType: EntityTypeAssetListing.Asset,
    entityIdentifier: "some example string",
    attributeIdentifier: ["some example string"],
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchGetAttributesMetadataOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The domain ID where you want to get the attribute metadata. |
| <code>entityType</code> | <code>[EntityTypeAssetListing](src/models/entity-type-asset-listing.ts)</code> | The entity type for which you want to get attribute metadata. |
| <code>entityIdentifier</code> | <code>string</code> | The entity ID for which you want to get attribute metadata. |
| <code>attributeIdentifier</code> | <code>string[]</code> | The attribute identifier. |
| <code>entityRevision?</code> | <code>string</code> | The entity revision for which you want to get attribute metadata. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.batchGetAttributesMetadata(request)`

- **OnSuccess**: <code>[BatchGetAttributesMetadataOutput](src/models/batch-get-attributes-metadata-output.ts)</code>
- **OnError**: throws <code>[Operations.BatchGetAttributesMetadataError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.batchGetAttributesMetadata(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchGetAttributesMetadataOutput, Operations.BatchGetAttributesMetadataError&gt;</code>, with `result.value` of type <code>[BatchGetAttributesMetadataOutput](src/models/batch-get-attributes-metadata-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchPutAttributesMetadata(request: Operations.BatchPutAttributesMetadataRequest, options?: RequestOptions): ApiPromise&lt;BatchPutAttributesMetadataOutput, Operations.BatchPutAttributesMetadataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Writes the attribute metadata.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.batchPutAttributesMetadata({
    domainIdentifier: "some example string",
    entityType: EntityTypeAssetListing.Asset,
    entityIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type BatchPutAttributesMetadataOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.BatchPutAttributesMetadataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .batchPutAttributesMetadata({
    domainIdentifier: "some example string",
    entityType: EntityTypeAssetListing.Asset,
    entityIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchPutAttributesMetadataOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The domain ID where you want to write the attribute metadata. |
| <code>entityType</code> | <code>[EntityTypeAssetListing](src/models/entity-type-asset-listing.ts)</code> | The entity type for which you want to write the attribute metadata. |
| <code>entityIdentifier</code> | <code>string</code> | The entity ID for which you want to write the attribute metadata. |
| <code>body?</code> | <code>[V2DomainsEntitiesEntityIdentifierAttributesMetadataRequest](src/models/v2-domains-entities-entity-identifier-attributes-metadata-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.batchPutAttributesMetadata(request)`

- **OnSuccess**: <code>[BatchPutAttributesMetadataOutput](src/models/batch-put-attributes-metadata-output.ts)</code>
- **OnError**: throws <code>[Operations.BatchPutAttributesMetadataError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.batchPutAttributesMetadata(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchPutAttributesMetadataOutput, Operations.BatchPutAttributesMetadataError&gt;</code>, with `result.value` of type <code>[BatchPutAttributesMetadataOutput](src/models/batch-put-attributes-metadata-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>cancelMetadataGenerationRun(request: Operations.CancelMetadataGenerationRunRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.CancelMetadataGenerationRunError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels the metadata generation run. Prerequisites: The run must exist and be in a cancelable status (e.g., SUBMITTED, IN_PROGRESS). Runs in SUCCEEDED status cannot be cancelled. User must have access to the run and cancel permissions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.cancelMetadataGenerationRun({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.CancelMetadataGenerationRunError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .cancelMetadataGenerationRun({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain in which the metadata generation run is to be cancelled. |
| <code>identifier</code> | <code>string</code> | The ID of the metadata generation run. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.cancelMetadataGenerationRun(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.CancelMetadataGenerationRunError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.cancelMetadataGenerationRun(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.CancelMetadataGenerationRunError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>cancelSubscription(request: Operations.CancelSubscriptionRequest, options?: RequestOptions): ApiPromise&lt;CancelSubscriptionOutput, Operations.CancelSubscriptionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels the subscription to the specified asset.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.cancelSubscription({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type CancelSubscriptionOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.CancelSubscriptionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .cancelSubscription({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CancelSubscriptionOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The unique identifier of the Amazon DataZone domain where the subscription request is being cancelled. |
| <code>identifier</code> | <code>string</code> | The unique identifier of the subscription that is being cancelled. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.cancelSubscription(request)`

- **OnSuccess**: <code>[CancelSubscriptionOutput](src/models/cancel-subscription-output.ts)</code>
- **OnError**: throws <code>[Operations.CancelSubscriptionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.cancelSubscription(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CancelSubscriptionOutput, Operations.CancelSubscriptionError&gt;</code>, with `result.value` of type <code>[CancelSubscriptionOutput](src/models/cancel-subscription-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createProjectMembership(request: Operations.CreateProjectMembershipRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.CreateProjectMembershipError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a project membership in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createProjectMembership({
    domainIdentifier: "some example string",
    projectIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateProjectMembershipError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .createProjectMembership({
    domainIdentifier: "some example string",
    projectIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain in which project membership is created. |
| <code>projectIdentifier</code> | <code>string</code> | The ID of the project for which this project membership was created. |
| <code>body?</code> | <code>[V2DomainsProjectsCreateMembershipRequest](src/models/v2-domains-projects-create-membership-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createProjectMembership(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.CreateProjectMembershipError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createProjectMembership(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.CreateProjectMembershipError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteProjectMembership(request: Operations.DeleteProjectMembershipRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.DeleteProjectMembershipError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes project membership in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.deleteProjectMembership({
    domainIdentifier: "some example string",
    projectIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteProjectMembershipError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .deleteProjectMembership({
    domainIdentifier: "some example string",
    projectIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain where project membership is deleted. |
| <code>projectIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone project the membership to which is deleted. |
| <code>body?</code> | <code>[V2DomainsProjectsDeleteMembershipRequest](src/models/v2-domains-projects-delete-membership-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteProjectMembership(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.DeleteProjectMembershipError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteProjectMembership(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.DeleteProjectMembershipError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateEnvironmentRole(request: Operations.DisassociateEnvironmentRoleRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.DisassociateEnvironmentRoleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disassociates the environment role in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.disassociateEnvironmentRole({
    domainIdentifier: "some example string",
    environmentIdentifier: "some example string",
    environmentRoleArn: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.DisassociateEnvironmentRoleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .disassociateEnvironmentRole({
    domainIdentifier: "some example string",
    environmentIdentifier: "some example string",
    environmentRoleArn: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain in which an environment role is disassociated. |
| <code>environmentIdentifier</code> | <code>string</code> | The ID of the environment. |
| <code>environmentRoleArn</code> | <code>string</code> | The ARN of the environment role. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.disassociateEnvironmentRole(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.DisassociateEnvironmentRoleError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.disassociateEnvironmentRole(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.DisassociateEnvironmentRoleError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateGovernedTerms(request: Operations.DisassociateGovernedTermsRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.DisassociateGovernedTermsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disassociates restricted terms from an asset.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.disassociateGovernedTerms({
    domainIdentifier: "some example string",
    entityIdentifier: "some example string",
    entityType: EntityTypeAsset.Asset,
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.DisassociateGovernedTermsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .disassociateGovernedTerms({
    domainIdentifier: "some example string",
    entityIdentifier: "some example string",
    entityType: EntityTypeAsset.Asset,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain where you want to disassociate restricted terms from an asset. |
| <code>entityIdentifier</code> | <code>string</code> | The ID of an asset from which you want to disassociate restricted terms. |
| <code>entityType</code> | <code>[EntityTypeAsset](src/models/entity-type-asset.ts)</code> | The type of the asset from which you want to disassociate restricted terms. |
| <code>body?</code> | <code>[V2DomainsEntitiesEntityIdentifierDisassociateGovernedTermsRequest](src/models/v2-domains-entities-entity-identifier-disassociate-governed-terms-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.disassociateGovernedTerms(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.DisassociateGovernedTermsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.disassociateGovernedTerms(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.DisassociateGovernedTermsError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDataSourceRun(request: Operations.GetDataSourceRunRequest, options?: RequestOptions): ApiPromise&lt;GetDataSourceRunOutput, Operations.GetDataSourceRunError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets an Amazon DataZone data source run.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getDataSourceRun({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type GetDataSourceRunOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetDataSourceRunError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getDataSourceRun({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetDataSourceRunOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain in which this data source run was performed. |
| <code>identifier</code> | <code>string</code> | The ID of the data source run. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getDataSourceRun(request)`

- **OnSuccess**: <code>[GetDataSourceRunOutput](src/models/get-data-source-run-output.ts)</code>
- **OnError**: throws <code>[Operations.GetDataSourceRunError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getDataSourceRun(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetDataSourceRunOutput, Operations.GetDataSourceRunError&gt;</code>, with `result.value` of type <code>[GetDataSourceRunOutput](src/models/get-data-source-run-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEnvironmentCredentials(request: Operations.GetEnvironmentCredentialsRequest, options?: RequestOptions): ApiPromise&lt;GetEnvironmentCredentialsOutput, Operations.GetEnvironmentCredentialsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the credentials of an environment in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getEnvironmentCredentials({
    domainIdentifier: "some example string",
    environmentIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type GetEnvironmentCredentialsOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetEnvironmentCredentialsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getEnvironmentCredentials({
    domainIdentifier: "some example string",
    environmentIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetEnvironmentCredentialsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain in which this environment and its credentials exist. |
| <code>environmentIdentifier</code> | <code>string</code> | The ID of the environment whose credentials this operation gets. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getEnvironmentCredentials(request)`

- **OnSuccess**: <code>[GetEnvironmentCredentialsOutput](src/models/get-environment-credentials-output.ts)</code>
- **OnError**: throws <code>[Operations.GetEnvironmentCredentialsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getEnvironmentCredentials(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetEnvironmentCredentialsOutput, Operations.GetEnvironmentCredentialsError&gt;</code>, with `result.value` of type <code>[GetEnvironmentCredentialsOutput](src/models/get-environment-credentials-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getIamPortalLoginUrl(request: Operations.GetIamPortalLoginUrlRequest, options?: RequestOptions): ApiPromise&lt;GetIamPortalLoginUrlOutput, Operations.GetIamPortalLoginUrlError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the data portal URL for the specified Amazon DataZone domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getIamPortalLoginUrl({ domainIdentifier: "some example string" });
  // TODO: Handle 'response' of type GetIamPortalLoginUrlOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetIamPortalLoginUrlError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getIamPortalLoginUrl({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetIamPortalLoginUrlOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | the ID of the Amazon DataZone domain the data portal of which you want to get. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getIamPortalLoginUrl(request)`

- **OnSuccess**: <code>[GetIamPortalLoginUrlOutput](src/models/get-iam-portal-login-url-output.ts)</code>
- **OnError**: throws <code>[Operations.GetIamPortalLoginUrlError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getIamPortalLoginUrl(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetIamPortalLoginUrlOutput, Operations.GetIamPortalLoginUrlError&gt;</code>, with `result.value` of type <code>[GetIamPortalLoginUrlOutput](src/models/get-iam-portal-login-url-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getJobRun(request: Operations.GetJobRunRequest, options?: RequestOptions): ApiPromise&lt;GetJobRunOutput, Operations.GetJobRunError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The details of the job run.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getJobRun({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type GetJobRunOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetJobRunError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getJobRun({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetJobRunOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain. |
| <code>identifier</code> | <code>string</code> | The ID of the job run. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getJobRun(request)`

- **OnSuccess**: <code>[GetJobRunOutput](src/models/get-job-run-output.ts)</code>
- **OnError**: throws <code>[Operations.GetJobRunError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getJobRun(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetJobRunOutput, Operations.GetJobRunError&gt;</code>, with `result.value` of type <code>[GetJobRunOutput](src/models/get-job-run-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getNotebookExport(request: Operations.GetNotebookExportRequest, options?: RequestOptions): ApiPromise&lt;GetNotebookExportOutput, Operations.GetNotebookExportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the details of a notebook export in Amazon SageMaker Unified Studio.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getNotebookExport({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type GetNotebookExportOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetNotebookExportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getNotebookExport({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetNotebookExportOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon SageMaker Unified Studio domain in which the notebook export exists. |
| <code>identifier</code> | <code>string</code> | The identifier of the notebook export. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getNotebookExport(request)`

- **OnSuccess**: <code>[GetNotebookExportOutput](src/models/get-notebook-export-output.ts)</code>
- **OnError**: throws <code>[Operations.GetNotebookExportError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getNotebookExport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetNotebookExportOutput, Operations.GetNotebookExportError&gt;</code>, with `result.value` of type <code>[GetNotebookExportOutput](src/models/get-notebook-export-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAccountsInAccountPool(request: Operations.ListAccountsInAccountPoolRequest, options?: RequestOptions): ApiPromise&lt;ListAccountsInAccountPoolOutput, Operations.ListAccountsInAccountPoolError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the accounts in the specified account pool.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listAccountsInAccountPool({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type ListAccountsInAccountPoolOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListAccountsInAccountPoolError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listAccountsInAccountPool({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAccountsInAccountPoolOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain in which the accounts in the specified account pool are to be listed. |
| <code>identifier</code> | <code>string</code> | The ID of the account pool whose accounts are to be listed. |
| <code>nextToken?</code> | <code>string</code> | When the number of accounts is greater than the default value for the MaxResults parameter, or if you explicitly specify a value for MaxResults that is less than the number of accounts, the response includes a pagination token named NextToken. You can specify this NextToken value in a subsequent call to ListAccountsInAccountPool to list the next set of accounts. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of accounts to return in a single call to ListAccountsInAccountPool. When the number of accounts to be listed is greater than the value of MaxResults, the response contains a NextToken value that you can use in a subsequent call to ListAccountsInAccountPool to list the next set of accounts. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listAccountsInAccountPool(request)`

- **OnSuccess**: <code>[ListAccountsInAccountPoolOutput](src/models/list-accounts-in-account-pool-output.ts)</code>
- **OnError**: throws <code>[Operations.ListAccountsInAccountPoolError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listAccountsInAccountPool(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAccountsInAccountPoolOutput, Operations.ListAccountsInAccountPoolError&gt;</code>, with `result.value` of type <code>[ListAccountsInAccountPoolOutput](src/models/list-accounts-in-account-pool-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDataSourceRunActivities(request: Operations.ListDataSourceRunActivitiesRequest, options?: RequestOptions): ApiPromise&lt;ListDataSourceRunActivitiesOutput, Operations.ListDataSourceRunActivitiesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists data source run activities.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listDataSourceRunActivities({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type ListDataSourceRunActivitiesOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListDataSourceRunActivitiesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listDataSourceRunActivities({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDataSourceRunActivitiesOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain in which to list data source run activities. |
| <code>identifier</code> | <code>string</code> | The identifier of the data source run. |
| <code>status?</code> | <code>[StatusListDataSourceRunActivities](src/models/status-list-data-source-run-activities.ts)</code> | The status of the data source run. |
| <code>nextToken?</code> | <code>string</code> | When the number of activities is greater than the default value for the MaxResults parameter, or if you explicitly specify a value for MaxResults that is less than the number of activities, the response includes a pagination token named NextToken. You can specify this NextToken value in a subsequent call to ListDataSourceRunActivities to list the next set of activities. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of activities to return in a single call to ListDataSourceRunActivities. When the number of activities to be listed is greater than the value of MaxResults, the response contains a NextToken value that you can use in a subsequent call to ListDataSourceRunActivities to list the next set of activities. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listDataSourceRunActivities(request)`

- **OnSuccess**: <code>[ListDataSourceRunActivitiesOutput](src/models/list-data-source-run-activities-output.ts)</code>
- **OnError**: throws <code>[Operations.ListDataSourceRunActivitiesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listDataSourceRunActivities(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDataSourceRunActivitiesOutput, Operations.ListDataSourceRunActivitiesError&gt;</code>, with `result.value` of type <code>[ListDataSourceRunActivitiesOutput](src/models/list-data-source-run-activities-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listEntityOwners(request: Operations.ListEntityOwnersRequest, options?: RequestOptions): ApiPromise&lt;ListEntityOwnersOutput, Operations.ListEntityOwnersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the entity (domain units) owners.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listEntityOwners({
    domainIdentifier: "some example string",
    entityType: EntityTypeAmazonDataZoneOperationsApi.DomainUnit,
    entityIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type ListEntityOwnersOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListEntityOwnersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listEntityOwners({
    domainIdentifier: "some example string",
    entityType: EntityTypeAmazonDataZoneOperationsApi.DomainUnit,
    entityIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListEntityOwnersOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain where you want to list entity owners. |
| <code>entityType</code> | <code>[EntityTypeAmazonDataZoneOperationsApi](src/models/entity-type-amazon-data-zone-operations-api.ts)</code> | The type of the entity that you want to list. |
| <code>entityIdentifier</code> | <code>string</code> | The ID of the entity that you want to list. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of entities to return in a single call to ListEntityOwners. When the number of entities to be listed is greater than the value of MaxResults, the response contains a NextToken value that you can use in a subsequent call to ListEntityOwners to list the next set of entities. |
| <code>nextToken?</code> | <code>string</code> | When the number of entities is greater than the default value for the MaxResults parameter, or if you explicitly specify a value for MaxResults that is less than the number of entities, the response includes a pagination token named NextToken. You can specify this NextToken value in a subsequent call to ListEntityOwners to list the next set of entities. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listEntityOwners(request)`

- **OnSuccess**: <code>[ListEntityOwnersOutput](src/models/list-entity-owners-output.ts)</code>
- **OnError**: throws <code>[Operations.ListEntityOwnersError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listEntityOwners(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListEntityOwnersOutput, Operations.ListEntityOwnersError&gt;</code>, with `result.value` of type <code>[ListEntityOwnersOutput](src/models/list-entity-owners-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listLineageNodeHistory(request: Operations.ListLineageNodeHistoryRequest, options?: RequestOptions): ApiPromise&lt;ListLineageNodeHistoryOutput, Operations.ListLineageNodeHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the history of the specified data lineage node.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listLineageNodeHistory({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type ListLineageNodeHistoryOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListLineageNodeHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listLineageNodeHistory({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListLineageNodeHistoryOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain where you want to list the history of the specified data lineage node. |
| <code>identifier</code> | <code>string</code> | The ID of the data lineage node whose history you want to list. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of history items to return in a single call to ListLineageNodeHistory. When the number of memberships to be listed is greater than the value of MaxResults, the response contains a NextToken value that you can use in a subsequent call to ListLineageNodeHistory to list the next set of items. |
| <code>nextToken?</code> | <code>string</code> | When the number of history items is greater than the default value for the MaxResults parameter, or if you explicitly specify a value for MaxResults that is less than the number of items, the response includes a pagination token named NextToken. You can specify this NextToken value in a subsequent call to ListLineageNodeHistory to list the next set of items. |
| <code>direction?</code> | <code>[Direction](src/models/direction.ts)</code> | The direction of the data lineage node refers to the lineage node having neighbors in that direction. For example, if direction is UPSTREAM, the ListLineageNodeHistory API responds with historical versions with upstream neighbors only. |
| <code>timestampGte?</code> | <code>string</code> | Specifies whether the action is to return data lineage node history from the time after the event timestamp. |
| <code>timestampLte?</code> | <code>string</code> | Specifies whether the action is to return data lineage node history from the time prior of the event timestamp. |
| <code>sortOrder?</code> | <code>[SortOrder](src/models/sort-order.ts)</code> | The order by which you want data lineage node history to be sorted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listLineageNodeHistory(request)`

- **OnSuccess**: <code>[ListLineageNodeHistoryOutput](src/models/list-lineage-node-history-output.ts)</code>
- **OnError**: throws <code>[Operations.ListLineageNodeHistoryError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listLineageNodeHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListLineageNodeHistoryOutput, Operations.ListLineageNodeHistoryError&gt;</code>, with `result.value` of type <code>[ListLineageNodeHistoryOutput](src/models/list-lineage-node-history-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listNotifications(request: Operations.ListNotificationsRequest, options?: RequestOptions): ApiPromise&lt;ListNotificationsOutput, Operations.ListNotificationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all Amazon DataZone notifications.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listNotifications({
    domainIdentifier: "some example string",
    type: TypeListNotifications.Task,
  });
  // TODO: Handle 'response' of type ListNotificationsOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListNotificationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listNotifications({ domainIdentifier: "some example string", type: TypeListNotifications.Task })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListNotificationsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain. |
| <code>type</code> | <code>[TypeListNotifications](src/models/type-list-notifications.ts)</code> | The type of notifications. |
| <code>afterTimestamp?</code> | <code>string</code> | The time after which you want to list notifications. |
| <code>beforeTimestamp?</code> | <code>string</code> | The time before which you want to list notifications. |
| <code>subjects?</code> | <code>string[]</code> | The subjects of notifications. |
| <code>taskStatus?</code> | <code>[TaskStatus](src/models/task-status.ts)</code> | The task status of notifications. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of notifications to return in a single call to ListNotifications. When the number of notifications to be listed is greater than the value of MaxResults, the response contains a NextToken value that you can use in a subsequent call to ListNotifications to list the next set of notifications. |
| <code>nextToken?</code> | <code>string</code> | When the number of notifications is greater than the default value for the MaxResults parameter, or if you explicitly specify a value for MaxResults that is less than the number of notifications, the response includes a pagination token named NextToken. You can specify this NextToken value in a subsequent call to ListNotifications to list the next set of notifications. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listNotifications(request)`

- **OnSuccess**: <code>[ListNotificationsOutput](src/models/list-notifications-output.ts)</code>
- **OnError**: throws <code>[Operations.ListNotificationsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listNotifications(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListNotificationsOutput, Operations.ListNotificationsError&gt;</code>, with `result.value` of type <code>[ListNotificationsOutput](src/models/list-notifications-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPolicyGrants(request: Operations.ListPolicyGrantsRequest, options?: RequestOptions): ApiPromise&lt;ListPolicyGrantsOutput, Operations.ListPolicyGrantsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists policy grants.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listPolicyGrants({
    domainIdentifier: "some example string",
    entityType: EntityTypeEnvironmentblueprintconfiguration.DomainUnit,
    entityIdentifier: "some example string",
    policyType: PolicyTypeListPolicyGrants.CreateDomainUnit,
  });
  // TODO: Handle 'response' of type ListPolicyGrantsOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListPolicyGrantsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listPolicyGrants({
    domainIdentifier: "some example string",
    entityType: EntityTypeEnvironmentblueprintconfiguration.DomainUnit,
    entityIdentifier: "some example string",
    policyType: PolicyTypeListPolicyGrants.CreateDomainUnit,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListPolicyGrantsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain where you want to list policy grants. |
| <code>entityType</code> | <code>[EntityTypeEnvironmentblueprintconfiguration](src/models/entity-type-environmentblueprintconfiguration.ts)</code> | The type of entity for which you want to list policy grants. |
| <code>entityIdentifier</code> | <code>string</code> | The ID of the entity for which you want to list policy grants. |
| <code>policyType</code> | <code>[PolicyTypeListPolicyGrants](src/models/policy-type-list-policy-grants.ts)</code> | The type of policy that you want to list. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of grants to return in a single call to ListPolicyGrants. When the number of grants to be listed is greater than the value of MaxResults, the response contains a NextToken value that you can use in a subsequent call to ListPolicyGrants to list the next set of grants. |
| <code>nextToken?</code> | <code>string</code> | When the number of grants is greater than the default value for the MaxResults parameter, or if you explicitly specify a value for MaxResults that is less than the number of grants, the response includes a pagination token named NextToken. You can specify this NextToken value in a subsequent call to ListPolicyGrants to list the next set of grants. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listPolicyGrants(request)`

- **OnSuccess**: <code>[ListPolicyGrantsOutput](src/models/list-policy-grants-output.ts)</code>
- **OnError**: throws <code>[Operations.ListPolicyGrantsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listPolicyGrants(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListPolicyGrantsOutput, Operations.ListPolicyGrantsError&gt;</code>, with `result.value` of type <code>[ListPolicyGrantsOutput](src/models/list-policy-grants-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listProjectMemberships(request: Operations.ListProjectMembershipsRequest, options?: RequestOptions): ApiPromise&lt;ListProjectMembershipsOutput, Operations.ListProjectMembershipsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all members of the specified project.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listProjectMemberships({
    domainIdentifier: "some example string",
    projectIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type ListProjectMembershipsOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListProjectMembershipsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listProjectMemberships({
    domainIdentifier: "some example string",
    projectIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListProjectMembershipsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain in which you want to list project memberships. |
| <code>projectIdentifier</code> | <code>string</code> | The identifier of the project whose memberships you want to list. |
| <code>sortBy?</code> | <code>[SortBy](src/models/sort-by.ts)</code> | The method by which you want to sort the project memberships. |
| <code>sortOrder?</code> | <code>[SortOrder](src/models/sort-order.ts)</code> | The sort order of the project memberships. |
| <code>nextToken?</code> | <code>string</code> | When the number of memberships is greater than the default value for the MaxResults parameter, or if you explicitly specify a value for MaxResults that is less than the number of memberships, the response includes a pagination token named NextToken. You can specify this NextToken value in a subsequent call to ListProjectMemberships to list the next set of memberships. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of memberships to return in a single call to ListProjectMemberships. When the number of memberships to be listed is greater than the value of MaxResults, the response contains a NextToken value that you can use in a subsequent call to ListProjectMemberships to list the next set of memberships. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listProjectMemberships(request)`

- **OnSuccess**: <code>[ListProjectMembershipsOutput](src/models/list-project-memberships-output.ts)</code>
- **OnError**: throws <code>[Operations.ListProjectMembershipsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listProjectMemberships(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListProjectMembershipsOutput, Operations.ListProjectMembershipsError&gt;</code>, with `result.value` of type <code>[ListProjectMembershipsOutput](src/models/list-project-memberships-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRules(request: Operations.ListRulesRequest, options?: RequestOptions): ApiPromise&lt;ListRulesOutput, Operations.ListRulesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists existing rules. In Amazon DataZone, a rule is a formal agreement that enforces specific requirements across user workflows (e.g., publishing assets to the catalog, requesting subscriptions, creating projects) within the Amazon DataZone data portal. These rules help maintain consistency, ensure compliance, and uphold governance standards in data management processes. For instance, a metadata enforcement rule can specify the required information for creating a subscription request or publishing a data asset to the catalog, ensuring alignment with organizational standards.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listRules({
    domainIdentifier: "some example string",
    targetType: TargetTypeListRules.DomainUnit,
    targetIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type ListRulesOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListRulesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listRules({
    domainIdentifier: "some example string",
    targetType: TargetTypeListRules.DomainUnit,
    targetIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListRulesOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain in which the rules are to be listed. |
| <code>targetType</code> | <code>[TargetTypeListRules](src/models/target-type-list-rules.ts)</code> | The target type of the rule. |
| <code>targetIdentifier</code> | <code>string</code> | The target ID of the rule. |
| <code>ruleType?</code> | <code>[RuleTypeListRules](src/models/rule-type-list-rules.ts)</code> | The type of the rule. |
| <code>ruleAction?</code> | <code>[RuleAction](src/models/rule-action.ts)</code> | The action of the rule. |
| <code>projectIds?</code> | <code>string[]</code> | The IDs of projects in which rules are to be listed. |
| <code>assetTypes?</code> | <code>string[]</code> | The asset types of the rule. |
| <code>dataProduct?</code> | <code>boolean</code> | The data product of the rule. |
| <code>includeCascaded?</code> | <code>boolean</code> | Specifies whether to include cascading rules in the results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of rules to return in a single call to ListRules. When the number of rules to be listed is greater than the value of MaxResults, the response contains a NextToken value that you can use in a subsequent call to ListRules to list the next set of rules. |
| <code>nextToken?</code> | <code>string</code> | When the number of rules is greater than the default value for the MaxResults parameter, or if you explicitly specify a value for MaxResults that is less than the number of rules, the response includes a pagination token named NextToken. You can specify this NextToken value in a subsequent call to ListRules to list the next set of rules. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listRules(request)`

- **OnSuccess**: <code>[ListRulesOutput](src/models/list-rules-output.ts)</code>
- **OnError**: throws <code>[Operations.ListRulesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listRules(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListRulesOutput, Operations.ListRulesError&gt;</code>, with `result.value` of type <code>[ListRulesOutput](src/models/list-rules-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>queryGraph(request: Operations.QueryGraphRequest, options?: RequestOptions): ApiPromise&lt;QueryGraphOutput, Operations.QueryGraphError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Queries entities in the graph store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.queryGraph({ domainIdentifier: "some example string" });
  // TODO: Handle 'response' of type QueryGraphOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.QueryGraphError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.queryGraph({ domainIdentifier: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type QueryGraphOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of entities to return in a single call to QueryGraph. When the number of entities to be listed is greater than the value of MaxResults, the response contains a NextToken value that you can use in a subsequent call to QueryGraph to list the next set of entities. |
| <code>nextToken?</code> | <code>string</code> | When the number of entities is greater than the default value for the MaxResults parameter, or if you explicitly specify a value for MaxResults that is less than the number of entities, the response includes a pagination token named NextToken. You can specify this NextToken value in a subsequent call to QueryGraph to list the next set of entities. |
| <code>body?</code> | <code>[V2DomainsGraphQueryRequest](src/models/v2-domains-graph-query-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.queryGraph(request)`

- **OnSuccess**: <code>[QueryGraphOutput](src/models/query-graph-output.ts)</code>
- **OnError**: throws <code>[Operations.QueryGraphError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.queryGraph(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;QueryGraphOutput, Operations.QueryGraphError&gt;</code>, with `result.value` of type <code>[QueryGraphOutput](src/models/query-graph-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>rejectPredictions(request: Operations.RejectPredictionsRequest, options?: RequestOptions): ApiPromise&lt;RejectPredictionsOutput, Operations.RejectPredictionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Rejects automatically generated business-friendly metadata for your Amazon DataZone assets.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.rejectPredictions({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type RejectPredictionsOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.RejectPredictionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .rejectPredictions({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RejectPredictionsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain. |
| <code>identifier</code> | <code>string</code> | The identifier of the prediction. |
| <code>revision?</code> | <code>string</code> | The revision that is to be made to the asset. |
| <code>body?</code> | <code>[V2DomainsAssetsRejectPredictionsRequest](src/models/v2-domains-assets-reject-predictions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.rejectPredictions(request)`

- **OnSuccess**: <code>[RejectPredictionsOutput](src/models/reject-predictions-output.ts)</code>
- **OnError**: throws <code>[Operations.RejectPredictionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.rejectPredictions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RejectPredictionsOutput, Operations.RejectPredictionsError&gt;</code>, with `result.value` of type <code>[RejectPredictionsOutput](src/models/reject-predictions-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>rejectSubscriptionRequest(request: Operations.RejectSubscriptionRequestRequest, options?: RequestOptions): ApiPromise&lt;RejectSubscriptionRequestOutput, Operations.RejectSubscriptionRequestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Rejects the specified subscription request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.rejectSubscriptionRequest({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type RejectSubscriptionRequestOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.RejectSubscriptionRequestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .rejectSubscriptionRequest({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RejectSubscriptionRequestOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain in which the subscription request was rejected. |
| <code>identifier</code> | <code>string</code> | The identifier of the subscription request that was rejected. |
| <code>body?</code> | <code>[V2DomainsSubscriptionRequestsRejectRequest](src/models/v2-domains-subscription-requests-reject-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.rejectSubscriptionRequest(request)`

- **OnSuccess**: <code>[RejectSubscriptionRequestOutput](src/models/reject-subscription-request-output.ts)</code>
- **OnError**: throws <code>[Operations.RejectSubscriptionRequestError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.rejectSubscriptionRequest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RejectSubscriptionRequestOutput, Operations.RejectSubscriptionRequestError&gt;</code>, with `result.value` of type <code>[RejectSubscriptionRequestOutput](src/models/reject-subscription-request-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeEntityOwner(request: Operations.RemoveEntityOwnerRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.RemoveEntityOwnerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes an owner from an entity.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.removeEntityOwner({
    domainIdentifier: "some example string",
    entityType: EntityTypeAmazonDataZoneOperationsApi.DomainUnit,
    entityIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.RemoveEntityOwnerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .removeEntityOwner({
    domainIdentifier: "some example string",
    entityType: EntityTypeAmazonDataZoneOperationsApi.DomainUnit,
    entityIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain where you want to remove an owner from an entity. |
| <code>entityType</code> | <code>[EntityTypeAmazonDataZoneOperationsApi](src/models/entity-type-amazon-data-zone-operations-api.ts)</code> | The type of the entity from which you want to remove an owner. |
| <code>entityIdentifier</code> | <code>string</code> | The ID of the entity from which you want to remove an owner. |
| <code>body?</code> | <code>[V2DomainsEntitiesEntityIdentifierRemoveOwnerRequest](src/models/v2-domains-entities-entity-identifier-remove-owner-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.removeEntityOwner(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.RemoveEntityOwnerError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.removeEntityOwner(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.RemoveEntityOwnerError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removePolicyGrant(request: Operations.RemovePolicyGrantRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.RemovePolicyGrantError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes a policy grant.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.removePolicyGrant({
    domainIdentifier: "some example string",
    entityType: EntityTypeEnvironmentblueprintconfiguration.DomainUnit,
    entityIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.RemovePolicyGrantError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .removePolicyGrant({
    domainIdentifier: "some example string",
    entityType: EntityTypeEnvironmentblueprintconfiguration.DomainUnit,
    entityIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain where you want to remove a policy grant. |
| <code>entityType</code> | <code>[EntityTypeEnvironmentblueprintconfiguration](src/models/entity-type-environmentblueprintconfiguration.ts)</code> | The type of the entity from which you want to remove a policy grant. |
| <code>entityIdentifier</code> | <code>string</code> | The ID of the entity from which you want to remove a policy grant. |
| <code>body?</code> | <code>[V2DomainsPoliciesManagedEntityIdentifierRemoveGrantRequest](src/models/v2-domains-policies-managed-entity-identifier-remove-grant-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.removePolicyGrant(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.RemovePolicyGrantError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.removePolicyGrant(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.RemovePolicyGrantError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>revokeSubscription(request: Operations.RevokeSubscriptionRequest, options?: RequestOptions): ApiPromise&lt;RevokeSubscriptionOutput, Operations.RevokeSubscriptionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Revokes a specified subscription in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.revokeSubscription({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type RevokeSubscriptionOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.RevokeSubscriptionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .revokeSubscription({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RevokeSubscriptionOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain where you want to revoke a subscription. |
| <code>identifier</code> | <code>string</code> | The identifier of the revoked subscription. |
| <code>body?</code> | <code>[V2DomainsSubscriptionsRevokeRequest](src/models/v2-domains-subscriptions-revoke-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.revokeSubscription(request)`

- **OnSuccess**: <code>[RevokeSubscriptionOutput](src/models/revoke-subscription-output.ts)</code>
- **OnError**: throws <code>[Operations.RevokeSubscriptionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.revokeSubscription(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RevokeSubscriptionOutput, Operations.RevokeSubscriptionError&gt;</code>, with `result.value` of type <code>[RevokeSubscriptionOutput](src/models/revoke-subscription-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>search(request: Operations.SearchRequest, options?: RequestOptions): ApiPromise&lt;SearchOutput, Operations.SearchError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Searches for assets in Amazon DataZone. Search in Amazon DataZone is a powerful capability that enables users to discover and explore data assets, glossary terms, and data products across their organization. It provides both basic and advanced search functionality, allowing users to find resources based on names, descriptions, metadata, and other attributes. Search can be scoped to specific types of resources (like assets, glossary terms, or data products) and can be filtered using various criteria such as creation date, owner, or status. The search functionality is essential for making the wealth of data resources in an organization discoverable and usable, helping users find the right data for their needs quickly and efficiently. Many search commands in Amazon DataZone are paginated, including search and search-types. When the result set is large, Amazon DataZone returns a nextToken in the response. This token can be used to retrieve the next page of results. Prerequisites: The --domain-identifier must refer to an existing Amazon DataZone domain. --search-scope must be one of: ASSET, GLOSSARY_TERM, DATA_PRODUCT, or GLOSSARY. The user must have search permissions in the specified 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.search({ domainIdentifier: "some example string" });
  // TODO: Handle 'response' of type SearchOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.SearchError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.search({ domainIdentifier: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SearchOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain. |
| <code>body?</code> | <code>[V2DomainsSearchRequest](src/models/v2-domains-search-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.search(request)`

- **OnSuccess**: <code>[SearchOutput](src/models/search-output.ts)</code>
- **OnError**: throws <code>[Operations.SearchError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.search(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SearchOutput, Operations.SearchError&gt;</code>, with `result.value` of type <code>[SearchOutput](src/models/search-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>searchGroupProfiles(request: Operations.SearchGroupProfilesRequest, options?: RequestOptions): ApiPromise&lt;SearchGroupProfilesOutput, Operations.SearchGroupProfilesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Searches group profiles in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.searchGroupProfiles({ domainIdentifier: "some example string" });
  // TODO: Handle 'response' of type SearchGroupProfilesOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.SearchGroupProfilesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .searchGroupProfiles({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SearchGroupProfilesOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain in which you want to search group profiles. |
| <code>body?</code> | <code>[V2DomainsSearchGroupProfilesRequest](src/models/v2-domains-search-group-profiles-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.searchGroupProfiles(request)`

- **OnSuccess**: <code>[SearchGroupProfilesOutput](src/models/search-group-profiles-output.ts)</code>
- **OnError**: throws <code>[Operations.SearchGroupProfilesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.searchGroupProfiles(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SearchGroupProfilesOutput, Operations.SearchGroupProfilesError&gt;</code>, with `result.value` of type <code>[SearchGroupProfilesOutput](src/models/search-group-profiles-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>searchTypes(request: Operations.SearchTypesRequest, options?: RequestOptions): ApiPromise&lt;SearchTypesOutput, Operations.SearchTypesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Searches for types in Amazon DataZone. Prerequisites: The --domain-identifier must refer to an existing Amazon DataZone domain. --search-scope must be one of the valid values including: ASSET_TYPE, GLOSSARY_TERM_TYPE, DATA_PRODUCT_TYPE. The --managed flag must be present without a value. The user must have permissions for form or asset types in the domain. If using --filters, ensure that the JSON is valid. Filters contain correct structure (attribute, value, operator).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.searchTypes({ domainIdentifier: "some example string" });
  // TODO: Handle 'response' of type SearchTypesOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.SearchTypesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.searchTypes({ domainIdentifier: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SearchTypesOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain in which to invoke the SearchTypes action. |
| <code>body?</code> | <code>[V2DomainsTypesSearchRequest](src/models/v2-domains-types-search-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.searchTypes(request)`

- **OnSuccess**: <code>[SearchTypesOutput](src/models/search-types-output.ts)</code>
- **OnError**: throws <code>[Operations.SearchTypesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.searchTypes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SearchTypesOutput, Operations.SearchTypesError&gt;</code>, with `result.value` of type <code>[SearchTypesOutput](src/models/search-types-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>searchUserProfiles(request: Operations.SearchUserProfilesRequest, options?: RequestOptions): ApiPromise&lt;SearchUserProfilesOutput, Operations.SearchUserProfilesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Searches user profiles in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.searchUserProfiles({ domainIdentifier: "some example string" });
  // TODO: Handle 'response' of type SearchUserProfilesOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.SearchUserProfilesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .searchUserProfiles({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SearchUserProfilesOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain in which you want to search user profiles. |
| <code>body?</code> | <code>[V2DomainsSearchUserProfilesRequest](src/models/v2-domains-search-user-profiles-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.searchUserProfiles(request)`

- **OnSuccess**: <code>[SearchUserProfilesOutput](src/models/search-user-profiles-output.ts)</code>
- **OnError**: throws <code>[Operations.SearchUserProfilesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.searchUserProfiles(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SearchUserProfilesOutput, Operations.SearchUserProfilesError&gt;</code>, with `result.value` of type <code>[SearchUserProfilesOutput](src/models/search-user-profiles-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startNotebookExport(request: Operations.StartNotebookExportRequest, options?: RequestOptions): ApiPromise&lt;StartNotebookExportOutput, Operations.StartNotebookExportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a notebook export in Amazon SageMaker Unified Studio. This operation exports a notebook to a specified file format and stores the output in Amazon Simple Storage Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.startNotebookExport({ domainIdentifier: "some example string" });
  // TODO: Handle 'response' of type StartNotebookExportOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartNotebookExportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .startNotebookExport({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartNotebookExportOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon SageMaker Unified Studio domain in which to export the notebook. |
| <code>body?</code> | <code>[V2DomainsNotebookExportsRequest](src/models/v2-domains-notebook-exports-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startNotebookExport(request)`

- **OnSuccess**: <code>[StartNotebookExportOutput](src/models/start-notebook-export-output.ts)</code>
- **OnError**: throws <code>[Operations.StartNotebookExportError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startNotebookExport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartNotebookExportOutput, Operations.StartNotebookExportError&gt;</code>, with `result.value` of type <code>[StartNotebookExportOutput](src/models/start-notebook-export-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startNotebookImport(request: Operations.StartNotebookImportRequest, options?: RequestOptions): ApiPromise&lt;StartNotebookImportOutput, Operations.StartNotebookImportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a notebook import in Amazon SageMaker Unified Studio. This operation imports a notebook from an Amazon Simple Storage Service location into a project.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.startNotebookImport({ domainIdentifier: "some example string" });
  // TODO: Handle 'response' of type StartNotebookImportOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartNotebookImportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .startNotebookImport({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartNotebookImportOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon SageMaker Unified Studio domain in which to import the notebook. |
| <code>body?</code> | <code>[V2DomainsNotebookImportsRequest](src/models/v2-domains-notebook-imports-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startNotebookImport(request)`

- **OnSuccess**: <code>[StartNotebookImportOutput](src/models/start-notebook-import-output.ts)</code>
- **OnError**: throws <code>[Operations.StartNotebookImportError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startNotebookImport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartNotebookImportOutput, Operations.StartNotebookImportError&gt;</code>, with `result.value` of type <code>[StartNotebookImportOutput](src/models/start-notebook-import-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startNotebookSync(request: Operations.StartNotebookSyncRequest, options?: RequestOptions): ApiPromise&lt;StartNotebookSyncOutput, Operations.StartNotebookSyncError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a notebook sync in Amazon SageMaker Unified Studio. This operation syncs a notebook from a Git repository into a project.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.startNotebookSync({ domainIdentifier: "some example string" });
  // TODO: Handle 'response' of type StartNotebookSyncOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartNotebookSyncError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .startNotebookSync({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartNotebookSyncOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon SageMaker Unified Studio domain in which to sync the notebook. |
| <code>body?</code> | <code>[V2DomainsNotebookSyncsRequest](src/models/v2-domains-notebook-syncs-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startNotebookSync(request)`

- **OnSuccess**: <code>[StartNotebookSyncOutput](src/models/start-notebook-sync-output.ts)</code>
- **OnError**: throws <code>[Operations.StartNotebookSyncError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startNotebookSync(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartNotebookSyncOutput, Operations.StartNotebookSyncError&gt;</code>, with `result.value` of type <code>[StartNotebookSyncOutput](src/models/start-notebook-sync-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopNotebookRun(request: Operations.StopNotebookRunRequest, options?: RequestOptions): ApiPromise&lt;StopNotebookRunOutput, Operations.StopNotebookRunError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops a running notebook run in Amazon SageMaker Unified Studio.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.stopNotebookRun({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type StopNotebookRunOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.StopNotebookRunError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .stopNotebookRun({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StopNotebookRunOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon SageMaker Unified Studio domain in which the notebook run is stopped. |
| <code>identifier</code> | <code>string</code> | The identifier of the notebook run to stop. |
| <code>body?</code> | <code>[V2DomainsNotebookRunsStopRequest](src/models/v2-domains-notebook-runs-stop-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.stopNotebookRun(request)`

- **OnSuccess**: <code>[StopNotebookRunOutput](src/models/stop-notebook-run-output.ts)</code>
- **OnError**: throws <code>[Operations.StopNotebookRunError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.stopNotebookRun(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StopNotebookRunOutput, Operations.StopNotebookRunError&gt;</code>, with `result.value` of type <code>[StopNotebookRunOutput](src/models/stop-notebook-run-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateRootDomainUnitOwner(request: Operations.UpdateRootDomainUnitOwnerRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.UpdateRootDomainUnitOwnerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the owner of the root domain unit.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.updateRootDomainUnitOwner({
    domainIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateRootDomainUnitOwnerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateRootDomainUnitOwner({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain where the root domain unit owner is to be updated. |
| <code>body?</code> | <code>[V2DomainsRootDomainUnitOwnerRequest](src/models/v2-domains-root-domain-unit-owner-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateRootDomainUnitOwner(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.UpdateRootDomainUnitOwnerError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateRootDomainUnitOwner(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.UpdateRootDomainUnitOwnerError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateSubscriptionGrantStatus(request: Operations.UpdateSubscriptionGrantStatusRequest, options?: RequestOptions): ApiPromise&lt;UpdateSubscriptionGrantStatusOutput, Operations.UpdateSubscriptionGrantStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the status of the specified subscription grant status in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.updateSubscriptionGrantStatus({
    domainIdentifier: "some example string",
    identifier: "some example string",
    assetIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type UpdateSubscriptionGrantStatusOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateSubscriptionGrantStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateSubscriptionGrantStatus({
    domainIdentifier: "some example string",
    identifier: "some example string",
    assetIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateSubscriptionGrantStatusOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain in which a subscription grant status is to be updated. |
| <code>identifier</code> | <code>string</code> | The identifier of the subscription grant the status of which is to be updated. |
| <code>assetIdentifier</code> | <code>string</code> | The identifier of the asset the subscription grant status of which is to be updated. |
| <code>body?</code> | <code>[V2DomainsSubscriptionGrantsStatusAssetIdentifierRequest](src/models/v2-domains-subscription-grants-status-asset-identifier-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateSubscriptionGrantStatus(request)`

- **OnSuccess**: <code>[UpdateSubscriptionGrantStatusOutput](src/models/update-subscription-grant-status-output.ts)</code>
- **OnError**: throws <code>[Operations.UpdateSubscriptionGrantStatusError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateSubscriptionGrantStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateSubscriptionGrantStatusOutput, Operations.UpdateSubscriptionGrantStatusError&gt;</code>, with `result.value` of type <code>[UpdateSubscriptionGrantStatusOutput](src/models/update-subscription-grant-status-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ProjectProfiles

> Source: [ProjectProfiles](src/resources/project-profiles.ts)

<details>
<summary><code>createProjectProfile(request: ProjectProfiles.CreateProjectProfileRequest, options?: RequestOptions): ApiPromise&lt;CreateProjectProfileOutput, ProjectProfiles.CreateProjectProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a project profile.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.projectProfiles.createProjectProfile({
    domainIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type CreateProjectProfileOutput
} catch (err) {
  // TODO: Handle 'err' of type ProjectProfiles.CreateProjectProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.projectProfiles
  .createProjectProfile({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateProjectProfileOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | A domain ID of the project profile. |
| <code>body?</code> | <code>[V2DomainsProjectProfilesRequest](src/models/v2-domains-project-profiles-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.projectProfiles.createProjectProfile(request)`

- **OnSuccess**: <code>[CreateProjectProfileOutput](src/models/create-project-profile-output.ts)</code>
- **OnError**: throws <code>[ProjectProfiles.CreateProjectProfileError](src/resources/project-profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.projectProfiles.createProjectProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateProjectProfileOutput, ProjectProfiles.CreateProjectProfileError&gt;</code>, with `result.value` of type <code>[CreateProjectProfileOutput](src/models/create-project-profile-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteProjectProfile(request: ProjectProfiles.DeleteProjectProfileRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ProjectProfiles.DeleteProjectProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a project profile.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.projectProfiles.deleteProjectProfile({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ProjectProfiles.DeleteProjectProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.projectProfiles
  .deleteProjectProfile({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain where a project profile is deleted. |
| <code>identifier</code> | <code>string</code> | The ID of the project profile that is deleted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.projectProfiles.deleteProjectProfile(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ProjectProfiles.DeleteProjectProfileError](src/resources/project-profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.projectProfiles.deleteProjectProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ProjectProfiles.DeleteProjectProfileError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getProjectProfile(request: ProjectProfiles.GetProjectProfileRequest, options?: RequestOptions): ApiPromise&lt;GetProjectProfileOutput, ProjectProfiles.GetProjectProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The details of the project profile.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.projectProfiles.getProjectProfile({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type GetProjectProfileOutput
} catch (err) {
  // TODO: Handle 'err' of type ProjectProfiles.GetProjectProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.projectProfiles
  .getProjectProfile({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetProjectProfileOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain. |
| <code>identifier</code> | <code>string</code> | The ID of the project profile. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.projectProfiles.getProjectProfile(request)`

- **OnSuccess**: <code>[GetProjectProfileOutput](src/models/get-project-profile-output.ts)</code>
- **OnError**: throws <code>[ProjectProfiles.GetProjectProfileError](src/resources/project-profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.projectProfiles.getProjectProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetProjectProfileOutput, ProjectProfiles.GetProjectProfileError&gt;</code>, with `result.value` of type <code>[GetProjectProfileOutput](src/models/get-project-profile-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listProjectProfiles(request: ProjectProfiles.ListProjectProfilesRequest, options?: RequestOptions): ApiPromise&lt;ListProjectProfilesOutput, ProjectProfiles.ListProjectProfilesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists project profiles.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.projectProfiles.listProjectProfiles({
    domainIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type ListProjectProfilesOutput
} catch (err) {
  // TODO: Handle 'err' of type ProjectProfiles.ListProjectProfilesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.projectProfiles
  .listProjectProfiles({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListProjectProfilesOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain where you want to list project profiles. |
| <code>name?</code> | <code>string</code> | The name of a project profile. |
| <code>sortBy?</code> | <code>[SortBy](src/models/sort-by.ts)</code> | Specifies by what to sort project profiles. |
| <code>sortOrder?</code> | <code>[SortOrder](src/models/sort-order.ts)</code> | Specifies the sort order of the project profiles. |
| <code>nextToken?</code> | <code>string</code> | When the number of project profiles is greater than the default value for the MaxResults parameter, or if you explicitly specify a value for MaxResults that is less than the number of project profiles, the response includes a pagination token named NextToken. You can specify this NextToken value in a subsequent call to ListProjectProfiles to list the next set of project profiles. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of project profiles to return in a single call to ListProjectProfiles. When the number of project profiles to be listed is greater than the value of MaxResults, the response contains a NextToken value that you can use in a subsequent call to ListProjectProfiles to list the next set of project profiles. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.projectProfiles.listProjectProfiles(request)`

- **OnSuccess**: <code>[ListProjectProfilesOutput](src/models/list-project-profiles-output.ts)</code>
- **OnError**: throws <code>[ProjectProfiles.ListProjectProfilesError](src/resources/project-profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.projectProfiles.listProjectProfiles(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListProjectProfilesOutput, ProjectProfiles.ListProjectProfilesError&gt;</code>, with `result.value` of type <code>[ListProjectProfilesOutput](src/models/list-project-profiles-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateProjectProfile(request: ProjectProfiles.UpdateProjectProfileRequest, options?: RequestOptions): ApiPromise&lt;UpdateProjectProfileOutput, ProjectProfiles.UpdateProjectProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a project profile.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.projectProfiles.updateProjectProfile({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type UpdateProjectProfileOutput
} catch (err) {
  // TODO: Handle 'err' of type ProjectProfiles.UpdateProjectProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.projectProfiles
  .updateProjectProfile({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateProjectProfileOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain where a project profile is to be updated. |
| <code>identifier</code> | <code>string</code> | The ID of a project profile that is to be updated. |
| <code>body?</code> | <code>[V2DomainsProjectProfilesRequestUpdateProjectProfile](src/models/v2-domains-project-profiles-request-update-project-profile.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.projectProfiles.updateProjectProfile(request)`

- **OnSuccess**: <code>[UpdateProjectProfileOutput](src/models/update-project-profile-output.ts)</code>
- **OnError**: throws <code>[ProjectProfiles.UpdateProjectProfileError](src/resources/project-profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.projectProfiles.updateProjectProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateProjectProfileOutput, ProjectProfiles.UpdateProjectProfileError&gt;</code>, with `result.value` of type <code>[UpdateProjectProfileOutput](src/models/update-project-profile-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Projects

> Source: [Projects](src/resources/projects.ts)

<details>
<summary><code>createProject(request: Projects.CreateProjectRequest, options?: RequestOptions): ApiPromise&lt;CreateProjectOutput, Projects.CreateProjectError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an Amazon DataZone project.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.projects.createProject({ domainIdentifier: "some example string" });
  // TODO: Handle 'response' of type CreateProjectOutput
} catch (err) {
  // TODO: Handle 'err' of type Projects.CreateProjectError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.projects.createProject({ domainIdentifier: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateProjectOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain in which this project is created. |
| <code>body?</code> | <code>[V2DomainsProjectsRequest](src/models/v2-domains-projects-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.projects.createProject(request)`

- **OnSuccess**: <code>[CreateProjectOutput](src/models/create-project-output.ts)</code>
- **OnError**: throws <code>[Projects.CreateProjectError](src/resources/projects.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.projects.createProject(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateProjectOutput, Projects.CreateProjectError&gt;</code>, with `result.value` of type <code>[CreateProjectOutput](src/models/create-project-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteProject(request: Projects.DeleteProjectRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Projects.DeleteProjectError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a project in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.projects.deleteProject({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Projects.DeleteProjectError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.projects
  .deleteProject({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain in which the project is deleted. |
| <code>identifier</code> | <code>string</code> | The identifier of the project that is to be deleted. |
| <code>skipDeletionCheck?</code> | <code>boolean</code> | Specifies the optional flag to delete all child entities within the project. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.projects.deleteProject(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Projects.DeleteProjectError](src/resources/projects.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.projects.deleteProject(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Projects.DeleteProjectError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getProject(request: Projects.GetProjectRequest, options?: RequestOptions): ApiPromise&lt;GetProjectOutput, Projects.GetProjectError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a project in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.projects.getProject({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type GetProjectOutput
} catch (err) {
  // TODO: Handle 'err' of type Projects.GetProjectError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.projects
  .getProject({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetProjectOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain in which the project exists. |
| <code>identifier</code> | <code>string</code> | The ID of the project. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.projects.getProject(request)`

- **OnSuccess**: <code>[GetProjectOutput](src/models/get-project-output.ts)</code>
- **OnError**: throws <code>[Projects.GetProjectError](src/resources/projects.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.projects.getProject(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetProjectOutput, Projects.GetProjectError&gt;</code>, with `result.value` of type <code>[GetProjectOutput](src/models/get-project-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listProjects(request: Projects.ListProjectsRequest, options?: RequestOptions): ApiPromise&lt;ListProjectsOutput, Projects.ListProjectsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists Amazon DataZone projects.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.projects.listProjects({ domainIdentifier: "some example string" });
  // TODO: Handle 'response' of type ListProjectsOutput
} catch (err) {
  // TODO: Handle 'err' of type Projects.ListProjectsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.projects.listProjects({ domainIdentifier: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListProjectsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain. |
| <code>userIdentifier?</code> | <code>string</code> | The identifier of the Amazon DataZone user. |
| <code>groupIdentifier?</code> | <code>string</code> | The identifier of a group. |
| <code>name?</code> | <code>string</code> | The name of the project. |
| <code>projectCategory?</code> | <code>string</code> | A parameter to filter projects by their category. |
| <code>nextToken?</code> | <code>string</code> | When the number of projects is greater than the default value for the MaxResults parameter, or if you explicitly specify a value for MaxResults that is less than the number of projects, the response includes a pagination token named NextToken. You can specify this NextToken value in a subsequent call to ListProjects to list the next set of projects. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of projects to return in a single call to ListProjects. When the number of projects to be listed is greater than the value of MaxResults, the response contains a NextToken value that you can use in a subsequent call to ListProjects to list the next set of projects. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.projects.listProjects(request)`

- **OnSuccess**: <code>[ListProjectsOutput](src/models/list-projects-output.ts)</code>
- **OnError**: throws <code>[Projects.ListProjectsError](src/resources/projects.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.projects.listProjects(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListProjectsOutput, Projects.ListProjectsError&gt;</code>, with `result.value` of type <code>[ListProjectsOutput](src/models/list-projects-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateProject(request: Projects.UpdateProjectRequest, options?: RequestOptions): ApiPromise&lt;UpdateProjectOutput, Projects.UpdateProjectError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the specified project in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.projects.updateProject({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type UpdateProjectOutput
} catch (err) {
  // TODO: Handle 'err' of type Projects.UpdateProjectError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.projects
  .updateProject({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateProjectOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain where a project is being updated. |
| <code>identifier</code> | <code>string</code> | The identifier of the project that is to be updated. |
| <code>body?</code> | <code>[V2DomainsProjectsRequestUpdateProject](src/models/v2-domains-projects-request-update-project.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.projects.updateProject(request)`

- **OnSuccess**: <code>[UpdateProjectOutput](src/models/update-project-output.ts)</code>
- **OnError**: throws <code>[Projects.UpdateProjectError](src/resources/projects.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.projects.updateProject(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateProjectOutput, Projects.UpdateProjectError&gt;</code>, with `result.value` of type <code>[UpdateProjectOutput](src/models/update-project-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Revisions

> Source: [Revisions](src/resources/revisions.ts)

<details>
<summary><code>createAssetRevision(request: Revisions.CreateAssetRevisionRequest, options?: RequestOptions): ApiPromise&lt;CreateAssetRevisionOutput, Revisions.CreateAssetRevisionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a revision of the asset. Asset revisions represent new versions of existing assets, capturing changes to either the underlying data or its metadata. They maintain a historical record of how assets evolve over time, who made changes, and when those changes occurred. This versioning capability is crucial for governance and compliance, allowing organizations to track changes, understand their impact, and roll back if necessary. Prerequisites: Asset must already exist in the domain with identifier. formsInput is required when asset has the form type. typeRevision should be the latest version of form type. The form content must include all required fields (e.g., bucketArn for S3ObjectCollectionForm). The owning project of the original asset must still exist and be active. User must have write access to the project and domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.revisions.createAssetRevision({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type CreateAssetRevisionOutput
} catch (err) {
  // TODO: Handle 'err' of type Revisions.CreateAssetRevisionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.revisions
  .createAssetRevision({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateAssetRevisionOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The unique identifier of the domain where the asset is being revised. |
| <code>identifier</code> | <code>string</code> | The identifier of the asset. |
| <code>body?</code> | <code>[V2DomainsAssetsRevisionsRequest](src/models/v2-domains-assets-revisions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.revisions.createAssetRevision(request)`

- **OnSuccess**: <code>[CreateAssetRevisionOutput](src/models/create-asset-revision-output.ts)</code>
- **OnError**: throws <code>[Revisions.CreateAssetRevisionError](src/resources/revisions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.revisions.createAssetRevision(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateAssetRevisionOutput, Revisions.CreateAssetRevisionError&gt;</code>, with `result.value` of type <code>[CreateAssetRevisionOutput](src/models/create-asset-revision-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createDataProductRevision(request: Revisions.CreateDataProductRevisionRequest, options?: RequestOptions): ApiPromise&lt;CreateDataProductRevisionOutput, Revisions.CreateDataProductRevisionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a data product revision. Prerequisites: The original data product must exist in the given domain. User must have permissions on the data product. The domain must be valid and accessible. The new revision name must comply with naming constraints (if required).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.revisions.createDataProductRevision({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type CreateDataProductRevisionOutput
} catch (err) {
  // TODO: Handle 'err' of type Revisions.CreateDataProductRevisionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.revisions
  .createDataProductRevision({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateDataProductRevisionOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain where the data product revision is created. |
| <code>identifier</code> | <code>string</code> | The ID of the data product revision. |
| <code>body?</code> | <code>[V2DomainsDataProductsRevisionsRequest](src/models/v2-domains-data-products-revisions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.revisions.createDataProductRevision(request)`

- **OnSuccess**: <code>[CreateDataProductRevisionOutput](src/models/create-data-product-revision-output.ts)</code>
- **OnError**: throws <code>[Revisions.CreateDataProductRevisionError](src/resources/revisions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.revisions.createDataProductRevision(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateDataProductRevisionOutput, Revisions.CreateDataProductRevisionError&gt;</code>, with `result.value` of type <code>[CreateDataProductRevisionOutput](src/models/create-data-product-revision-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAssetRevisions(request: Revisions.ListAssetRevisionsRequest, options?: RequestOptions): ApiPromise&lt;ListAssetRevisionsOutput, Revisions.ListAssetRevisionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the revisions for the asset. Prerequisites: The asset must exist in the domain. There must be at least one revision of the asset (which happens automatically after creation). The domain must be valid and active. User must have permissions on the asset and domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.revisions.listAssetRevisions({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type ListAssetRevisionsOutput
} catch (err) {
  // TODO: Handle 'err' of type Revisions.ListAssetRevisionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.revisions
  .listAssetRevisions({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAssetRevisionsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the domain. |
| <code>identifier</code> | <code>string</code> | The identifier of the asset. |
| <code>nextToken?</code> | <code>string</code> | When the number of revisions is greater than the default value for the MaxResults parameter, or if you explicitly specify a value for MaxResults that is less than the number of revisions, the response includes a pagination token named NextToken. You can specify this NextToken value in a subsequent call to ListAssetRevisions to list the next set of revisions. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of revisions to return in a single call to ListAssetRevisions. When the number of revisions to be listed is greater than the value of MaxResults, the response contains a NextToken value that you can use in a subsequent call to ListAssetRevisions to list the next set of revisions. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.revisions.listAssetRevisions(request)`

- **OnSuccess**: <code>[ListAssetRevisionsOutput](src/models/list-asset-revisions-output.ts)</code>
- **OnError**: throws <code>[Revisions.ListAssetRevisionsError](src/resources/revisions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.revisions.listAssetRevisions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAssetRevisionsOutput, Revisions.ListAssetRevisionsError&gt;</code>, with `result.value` of type <code>[ListAssetRevisionsOutput](src/models/list-asset-revisions-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDataProductRevisions(request: Revisions.ListDataProductRevisionsRequest, options?: RequestOptions): ApiPromise&lt;ListDataProductRevisionsOutput, Revisions.ListDataProductRevisionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists data product revisions. Prerequisites: The data product ID must exist within the domain. User must have view permissions on the data product. The domain must be in a valid and accessible state.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.revisions.listDataProductRevisions({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type ListDataProductRevisionsOutput
} catch (err) {
  // TODO: Handle 'err' of type Revisions.ListDataProductRevisionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.revisions
  .listDataProductRevisions({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDataProductRevisionsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain of the data product revisions that you want to list. |
| <code>identifier</code> | <code>string</code> | The ID of the data product revision. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of asset filters to return in a single call to ListDataProductRevisions. When the number of data product revisions to be listed is greater than the value of MaxResults, the response contains a NextToken value that you can use in a subsequent call to ListDataProductRevisions to list the next set of data product revisions. |
| <code>nextToken?</code> | <code>string</code> | When the number of data product revisions is greater than the default value for the MaxResults parameter, or if you explicitly specify a value for MaxResults that is less than the number of data product revisions, the response includes a pagination token named NextToken. You can specify this NextToken value in a subsequent call to ListDataProductRevisions to list the next set of data product revisions. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.revisions.listDataProductRevisions(request)`

- **OnSuccess**: <code>[ListDataProductRevisionsOutput](src/models/list-data-product-revisions-output.ts)</code>
- **OnError**: throws <code>[Revisions.ListDataProductRevisionsError](src/resources/revisions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.revisions.listDataProductRevisions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDataProductRevisionsOutput, Revisions.ListDataProductRevisionsError&gt;</code>, with `result.value` of type <code>[ListDataProductRevisionsOutput](src/models/list-data-product-revisions-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Rules

> Source: [Rules](src/resources/rules.ts)

<details>
<summary><code>createRule(request: Rules.CreateRuleRequest, options?: RequestOptions): ApiPromise&lt;CreateRuleOutput, Rules.CreateRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a rule in Amazon DataZone. A rule is a formal agreement that enforces specific requirements across user workflows (e.g., publishing assets to the catalog, requesting subscriptions, creating projects) within the Amazon DataZone data portal. These rules help maintain consistency, ensure compliance, and uphold governance standards in data management processes. For instance, a metadata enforcement rule can specify the required information for creating a subscription request or publishing a data asset to the catalog, ensuring alignment with organizational standards.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.rules.createRule({ domainIdentifier: "some example string" });
  // TODO: Handle 'response' of type CreateRuleOutput
} catch (err) {
  // TODO: Handle 'err' of type Rules.CreateRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rules.createRule({ domainIdentifier: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateRuleOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain where the rule is created. |
| <code>body?</code> | <code>[V2DomainsRulesRequest](src/models/v2-domains-rules-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rules.createRule(request)`

- **OnSuccess**: <code>[CreateRuleOutput](src/models/create-rule-output.ts)</code>
- **OnError**: throws <code>[Rules.CreateRuleError](src/resources/rules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rules.createRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateRuleOutput, Rules.CreateRuleError&gt;</code>, with `result.value` of type <code>[CreateRuleOutput](src/models/create-rule-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRule(request: Rules.DeleteRuleRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Rules.DeleteRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a rule in Amazon DataZone. A rule is a formal agreement that enforces specific requirements across user workflows (e.g., publishing assets to the catalog, requesting subscriptions, creating projects) within the Amazon DataZone data portal. These rules help maintain consistency, ensure compliance, and uphold governance standards in data management processes. For instance, a metadata enforcement rule can specify the required information for creating a subscription request or publishing a data asset to the catalog, ensuring alignment with organizational standards.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.rules.deleteRule({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Rules.DeleteRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rules
  .deleteRule({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain that where the rule is to be deleted. |
| <code>identifier</code> | <code>string</code> | The ID of the rule that is to be deleted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rules.deleteRule(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Rules.DeleteRuleError](src/resources/rules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rules.deleteRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Rules.DeleteRuleError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRule(request: Rules.GetRuleRequest, options?: RequestOptions): ApiPromise&lt;GetRuleOutput, Rules.GetRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the details of a rule in Amazon DataZone. A rule is a formal agreement that enforces specific requirements across user workflows (e.g., publishing assets to the catalog, requesting subscriptions, creating projects) within the Amazon DataZone data portal. These rules help maintain consistency, ensure compliance, and uphold governance standards in data management processes. For instance, a metadata enforcement rule can specify the required information for creating a subscription request or publishing a data asset to the catalog, ensuring alignment with organizational standards.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.rules.getRule({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type GetRuleOutput
} catch (err) {
  // TODO: Handle 'err' of type Rules.GetRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rules
  .getRule({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetRuleOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain where the GetRule action is to be invoked. |
| <code>identifier</code> | <code>string</code> | The ID of the rule. |
| <code>revision?</code> | <code>string</code> | The revision of the rule. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rules.getRule(request)`

- **OnSuccess**: <code>[GetRuleOutput](src/models/get-rule-output.ts)</code>
- **OnError**: throws <code>[Rules.GetRuleError](src/resources/rules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rules.getRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetRuleOutput, Rules.GetRuleError&gt;</code>, with `result.value` of type <code>[GetRuleOutput](src/models/get-rule-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateRule(request: Rules.UpdateRuleRequest, options?: RequestOptions): ApiPromise&lt;UpdateRuleOutput, Rules.UpdateRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a rule. In Amazon DataZone, a rule is a formal agreement that enforces specific requirements across user workflows (e.g., publishing assets to the catalog, requesting subscriptions, creating projects) within the Amazon DataZone data portal. These rules help maintain consistency, ensure compliance, and uphold governance standards in data management processes. For instance, a metadata enforcement rule can specify the required information for creating a subscription request or publishing a data asset to the catalog, ensuring alignment with organizational standards.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.rules.updateRule({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type UpdateRuleOutput
} catch (err) {
  // TODO: Handle 'err' of type Rules.UpdateRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rules
  .updateRule({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateRuleOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain in which a rule is to be updated. |
| <code>identifier</code> | <code>string</code> | The ID of the rule that is to be updated |
| <code>body?</code> | <code>[V2DomainsRulesRequestUpdateRule](src/models/v2-domains-rules-request-update-rule.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rules.updateRule(request)`

- **OnSuccess**: <code>[UpdateRuleOutput](src/models/update-rule-output.ts)</code>
- **OnError**: throws <code>[Rules.UpdateRuleError](src/resources/rules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rules.updateRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateRuleOutput, Rules.UpdateRuleError&gt;</code>, with `result.value` of type <code>[UpdateRuleOutput](src/models/update-rule-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Runs

> Source: [Runs](src/resources/runs.ts)

<details>
<summary><code>listDataSourceRuns(request: Runs.ListDataSourceRunsRequest, options?: RequestOptions): ApiPromise&lt;ListDataSourceRunsOutput, Runs.ListDataSourceRunsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists data source runs in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.runs.listDataSourceRuns({
    domainIdentifier: "some example string",
    dataSourceIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type ListDataSourceRunsOutput
} catch (err) {
  // TODO: Handle 'err' of type Runs.ListDataSourceRunsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.runs
  .listDataSourceRuns({
    domainIdentifier: "some example string",
    dataSourceIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDataSourceRunsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain in which to invoke the ListDataSourceRuns action. |
| <code>dataSourceIdentifier</code> | <code>string</code> | The identifier of the data source. |
| <code>status?</code> | <code>[StatusListDataSourceRuns](src/models/status-list-data-source-runs.ts)</code> | The status of the data source. |
| <code>nextToken?</code> | <code>string</code> | When the number of runs is greater than the default value for the MaxResults parameter, or if you explicitly specify a value for MaxResults that is less than the number of runs, the response includes a pagination token named NextToken. You can specify this NextToken value in a subsequent call to ListDataSourceRuns to list the next set of runs. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of runs to return in a single call to ListDataSourceRuns. When the number of runs to be listed is greater than the value of MaxResults, the response contains a NextToken value that you can use in a subsequent call to ListDataSourceRuns to list the next set of runs. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.runs.listDataSourceRuns(request)`

- **OnSuccess**: <code>[ListDataSourceRunsOutput](src/models/list-data-source-runs-output.ts)</code>
- **OnError**: throws <code>[Runs.ListDataSourceRunsError](src/resources/runs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.runs.listDataSourceRuns(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDataSourceRunsOutput, Runs.ListDataSourceRunsError&gt;</code>, with `result.value` of type <code>[ListDataSourceRunsOutput](src/models/list-data-source-runs-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listJobRuns(request: Runs.ListJobRunsRequest, options?: RequestOptions): ApiPromise&lt;ListJobRunsOutput, Runs.ListJobRunsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists job runs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.runs.listJobRuns({
    domainIdentifier: "some example string",
    jobIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type ListJobRunsOutput
} catch (err) {
  // TODO: Handle 'err' of type Runs.ListJobRunsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.runs
  .listJobRuns({ domainIdentifier: "some example string", jobIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListJobRunsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the domain where you want to list job runs. |
| <code>jobIdentifier</code> | <code>string</code> | The ID of the job run. |
| <code>status?</code> | <code>[StatusListJobRuns](src/models/status-list-job-runs.ts)</code> | The status of a job run. |
| <code>sortOrder?</code> | <code>[SortOrder](src/models/sort-order.ts)</code> | Specifies the order in which job runs are to be sorted. |
| <code>nextToken?</code> | <code>string</code> | When the number of job runs is greater than the default value for the MaxResults parameter, or if you explicitly specify a value for MaxResults that is less than the number of job runs, the response includes a pagination token named NextToken. You can specify this NextToken value in a subsequent call to ListJobRuns to list the next set of job runs. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of job runs to return in a single call to ListJobRuns. When the number of job runs to be listed is greater than the value of MaxResults, the response contains a NextToken value that you can use in a subsequent call to ListJobRuns to list the next set of job runs. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.runs.listJobRuns(request)`

- **OnSuccess**: <code>[ListJobRunsOutput](src/models/list-job-runs-output.ts)</code>
- **OnError**: throws <code>[Runs.ListJobRunsError](src/resources/runs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.runs.listJobRuns(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListJobRunsOutput, Runs.ListJobRunsError&gt;</code>, with `result.value` of type <code>[ListJobRunsOutput](src/models/list-job-runs-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startDataSourceRun(request: Runs.StartDataSourceRunRequest, options?: RequestOptions): ApiPromise&lt;StartDataSourceRunOutput, Runs.StartDataSourceRunError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Start the run of the specified data source in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.runs.startDataSourceRun({
    domainIdentifier: "some example string",
    dataSourceIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type StartDataSourceRunOutput
} catch (err) {
  // TODO: Handle 'err' of type Runs.StartDataSourceRunError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.runs
  .startDataSourceRun({
    domainIdentifier: "some example string",
    dataSourceIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartDataSourceRunOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain in which to start a data source run. |
| <code>dataSourceIdentifier</code> | <code>string</code> | The identifier of the data source. |
| <code>body?</code> | <code>[V2DomainsDataSourcesRunsRequest](src/models/v2-domains-data-sources-runs-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.runs.startDataSourceRun(request)`

- **OnSuccess**: <code>[StartDataSourceRunOutput](src/models/start-data-source-run-output.ts)</code>
- **OnError**: throws <code>[Runs.StartDataSourceRunError](src/resources/runs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.runs.startDataSourceRun(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartDataSourceRunOutput, Runs.StartDataSourceRunError&gt;</code>, with `result.value` of type <code>[StartDataSourceRunOutput](src/models/start-data-source-run-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## SubscriptionGrants

> Source: [SubscriptionGrants](src/resources/subscription-grants.ts)

<details>
<summary><code>createSubscriptionGrant(request: SubscriptionGrants.CreateSubscriptionGrantRequest, options?: RequestOptions): ApiPromise&lt;CreateSubscriptionGrantOutput, SubscriptionGrants.CreateSubscriptionGrantError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a subsscription grant in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subscriptionGrants.createSubscriptionGrant({
    domainIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type CreateSubscriptionGrantOutput
} catch (err) {
  // TODO: Handle 'err' of type SubscriptionGrants.CreateSubscriptionGrantError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscriptionGrants
  .createSubscriptionGrant({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateSubscriptionGrantOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain in which the subscription grant is created. |
| <code>body?</code> | <code>[V2DomainsSubscriptionGrantsRequest](src/models/v2-domains-subscription-grants-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscriptionGrants.createSubscriptionGrant(request)`

- **OnSuccess**: <code>[CreateSubscriptionGrantOutput](src/models/create-subscription-grant-output.ts)</code>
- **OnError**: throws <code>[SubscriptionGrants.CreateSubscriptionGrantError](src/resources/subscription-grants.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscriptionGrants.createSubscriptionGrant(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateSubscriptionGrantOutput, SubscriptionGrants.CreateSubscriptionGrantError&gt;</code>, with `result.value` of type <code>[CreateSubscriptionGrantOutput](src/models/create-subscription-grant-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteSubscriptionGrant(request: SubscriptionGrants.DeleteSubscriptionGrantRequest, options?: RequestOptions): ApiPromise&lt;DeleteSubscriptionGrantOutput, SubscriptionGrants.DeleteSubscriptionGrantError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes and subscription grant in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subscriptionGrants.deleteSubscriptionGrant({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type DeleteSubscriptionGrantOutput
} catch (err) {
  // TODO: Handle 'err' of type SubscriptionGrants.DeleteSubscriptionGrantError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscriptionGrants
  .deleteSubscriptionGrant({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteSubscriptionGrantOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain where the subscription grant is deleted. |
| <code>identifier</code> | <code>string</code> | The ID of the subscription grant that is deleted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscriptionGrants.deleteSubscriptionGrant(request)`

- **OnSuccess**: <code>[DeleteSubscriptionGrantOutput](src/models/delete-subscription-grant-output.ts)</code>
- **OnError**: throws <code>[SubscriptionGrants.DeleteSubscriptionGrantError](src/resources/subscription-grants.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscriptionGrants.deleteSubscriptionGrant(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteSubscriptionGrantOutput, SubscriptionGrants.DeleteSubscriptionGrantError&gt;</code>, with `result.value` of type <code>[DeleteSubscriptionGrantOutput](src/models/delete-subscription-grant-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSubscriptionGrant(request: SubscriptionGrants.GetSubscriptionGrantRequest, options?: RequestOptions): ApiPromise&lt;GetSubscriptionGrantOutput, SubscriptionGrants.GetSubscriptionGrantError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the subscription grant in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subscriptionGrants.getSubscriptionGrant({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type GetSubscriptionGrantOutput
} catch (err) {
  // TODO: Handle 'err' of type SubscriptionGrants.GetSubscriptionGrantError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscriptionGrants
  .getSubscriptionGrant({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetSubscriptionGrantOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain in which the subscription grant exists. |
| <code>identifier</code> | <code>string</code> | The ID of the subscription grant. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscriptionGrants.getSubscriptionGrant(request)`

- **OnSuccess**: <code>[GetSubscriptionGrantOutput](src/models/get-subscription-grant-output.ts)</code>
- **OnError**: throws <code>[SubscriptionGrants.GetSubscriptionGrantError](src/resources/subscription-grants.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscriptionGrants.getSubscriptionGrant(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetSubscriptionGrantOutput, SubscriptionGrants.GetSubscriptionGrantError&gt;</code>, with `result.value` of type <code>[GetSubscriptionGrantOutput](src/models/get-subscription-grant-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSubscriptionGrants(request: SubscriptionGrants.ListSubscriptionGrantsRequest, options?: RequestOptions): ApiPromise&lt;ListSubscriptionGrantsOutput, SubscriptionGrants.ListSubscriptionGrantsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists subscription grants.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subscriptionGrants.listSubscriptionGrants({
    domainIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type ListSubscriptionGrantsOutput
} catch (err) {
  // TODO: Handle 'err' of type SubscriptionGrants.ListSubscriptionGrantsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscriptionGrants
  .listSubscriptionGrants({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListSubscriptionGrantsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain. |
| <code>environmentId?</code> | <code>string</code> | The identifier of the Amazon DataZone environment. |
| <code>subscriptionTargetId?</code> | <code>string</code> | The identifier of the subscription target. |
| <code>subscribedListingId?</code> | <code>string</code> | The identifier of the subscribed listing. |
| <code>subscriptionId?</code> | <code>string</code> | The identifier of the subscription. |
| <code>owningProjectId?</code> | <code>string</code> | The ID of the owning project of the subscription grants. |
| <code>owningIamPrincipalArn?</code> | <code>string</code> | The ARN of the owning IAM principal. |
| <code>owningUserId?</code> | <code>string</code> | The ID of the owning user. |
| <code>owningGroupId?</code> | <code>string</code> | The ID of the owning group. |
| <code>sortBy?</code> | <code>[SortByAmazonDataZoneNotebooksApi](src/models/sort-by-amazon-data-zone-notebooks-api.ts)</code> | Specifies the way of sorting the results of this action. |
| <code>sortOrder?</code> | <code>[SortOrder](src/models/sort-order.ts)</code> | Specifies the sort order of this action. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of subscription grants to return in a single call to ListSubscriptionGrants. When the number of subscription grants to be listed is greater than the value of MaxResults, the response contains a NextToken value that you can use in a subsequent call to ListSubscriptionGrants to list the next set of subscription grants. |
| <code>nextToken?</code> | <code>string</code> | When the number of subscription grants is greater than the default value for the MaxResults parameter, or if you explicitly specify a value for MaxResults that is less than the number of subscription grants, the response includes a pagination token named NextToken. You can specify this NextToken value in a subsequent call to ListSubscriptionGrants to list the next set of subscription grants. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscriptionGrants.listSubscriptionGrants(request)`

- **OnSuccess**: <code>[ListSubscriptionGrantsOutput](src/models/list-subscription-grants-output.ts)</code>
- **OnError**: throws <code>[SubscriptionGrants.ListSubscriptionGrantsError](src/resources/subscription-grants.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscriptionGrants.listSubscriptionGrants(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListSubscriptionGrantsOutput, SubscriptionGrants.ListSubscriptionGrantsError&gt;</code>, with `result.value` of type <code>[ListSubscriptionGrantsOutput](src/models/list-subscription-grants-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## SubscriptionRequests

> Source: [SubscriptionRequests](src/resources/subscription-requests.ts)

<details>
<summary><code>createSubscriptionRequest(request: SubscriptionRequests.CreateSubscriptionRequestRequest, options?: RequestOptions): ApiPromise&lt;CreateSubscriptionRequestOutput, SubscriptionRequests.CreateSubscriptionRequestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a subscription request in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subscriptionRequests.createSubscriptionRequest({
    domainIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type CreateSubscriptionRequestOutput
} catch (err) {
  // TODO: Handle 'err' of type SubscriptionRequests.CreateSubscriptionRequestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscriptionRequests
  .createSubscriptionRequest({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateSubscriptionRequestOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain in which the subscription request is created. |
| <code>body?</code> | <code>[V2DomainsSubscriptionRequestsRequest](src/models/v2-domains-subscription-requests-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscriptionRequests.createSubscriptionRequest(request)`

- **OnSuccess**: <code>[CreateSubscriptionRequestOutput](src/models/create-subscription-request-output.ts)</code>
- **OnError**: throws <code>[SubscriptionRequests.CreateSubscriptionRequestError](src/resources/subscription-requests.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscriptionRequests.createSubscriptionRequest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateSubscriptionRequestOutput, SubscriptionRequests.CreateSubscriptionRequestError&gt;</code>, with `result.value` of type <code>[CreateSubscriptionRequestOutput](src/models/create-subscription-request-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteSubscriptionRequest(request: SubscriptionRequests.DeleteSubscriptionRequestRequest, options?: RequestOptions): ApiPromise&lt;string, SubscriptionRequests.DeleteSubscriptionRequestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a subscription request in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subscriptionRequests.deleteSubscriptionRequest({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type SubscriptionRequests.DeleteSubscriptionRequestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscriptionRequests
  .deleteSubscriptionRequest({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain in which the subscription request is deleted. |
| <code>identifier</code> | <code>string</code> | The ID of the subscription request that is deleted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscriptionRequests.deleteSubscriptionRequest(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[SubscriptionRequests.DeleteSubscriptionRequestError](src/resources/subscription-requests.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscriptionRequests.deleteSubscriptionRequest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, SubscriptionRequests.DeleteSubscriptionRequestError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSubscriptionRequestDetails(request: SubscriptionRequests.GetSubscriptionRequestDetailsRequest, options?: RequestOptions): ApiPromise&lt;GetSubscriptionRequestDetailsOutput, SubscriptionRequests.GetSubscriptionRequestDetailsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the details of the specified subscription request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subscriptionRequests.getSubscriptionRequestDetails({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type GetSubscriptionRequestDetailsOutput
} catch (err) {
  // TODO: Handle 'err' of type SubscriptionRequests.GetSubscriptionRequestDetailsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscriptionRequests
  .getSubscriptionRequestDetails({
    domainIdentifier: "some example string",
    identifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetSubscriptionRequestDetailsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain in which to get the subscription request details. |
| <code>identifier</code> | <code>string</code> | The identifier of the subscription request the details of which to get. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscriptionRequests.getSubscriptionRequestDetails(request)`

- **OnSuccess**: <code>[GetSubscriptionRequestDetailsOutput](src/models/get-subscription-request-details-output.ts)</code>
- **OnError**: throws <code>[SubscriptionRequests.GetSubscriptionRequestDetailsError](src/resources/subscription-requests.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscriptionRequests.getSubscriptionRequestDetails(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetSubscriptionRequestDetailsOutput, SubscriptionRequests.GetSubscriptionRequestDetailsError&gt;</code>, with `result.value` of type <code>[GetSubscriptionRequestDetailsOutput](src/models/get-subscription-request-details-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSubscriptionRequests(request: SubscriptionRequests.ListSubscriptionRequestsRequest, options?: RequestOptions): ApiPromise&lt;ListSubscriptionRequestsOutput, SubscriptionRequests.ListSubscriptionRequestsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists Amazon DataZone subscription requests.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subscriptionRequests.listSubscriptionRequests({
    domainIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type ListSubscriptionRequestsOutput
} catch (err) {
  // TODO: Handle 'err' of type SubscriptionRequests.ListSubscriptionRequestsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscriptionRequests
  .listSubscriptionRequests({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListSubscriptionRequestsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain. |
| <code>status?</code> | <code>[StatusListSubscriptionRequests](src/models/status-list-subscription-requests.ts)</code> | Specifies the status of the subscription requests. This is not a required parameter, but if not specified, by default, Amazon DataZone returns only PENDING subscription requests. |
| <code>subscribedListingId?</code> | <code>string</code> | The identifier of the subscribed listing. |
| <code>owningProjectId?</code> | <code>string</code> | The identifier of the project for the subscription requests. |
| <code>owningIamPrincipalArn?</code> | <code>string</code> | The ARN of the owning IAM principal. |
| <code>approverProjectId?</code> | <code>string</code> | The identifier of the subscription request approver's project. |
| <code>owningUserId?</code> | <code>string</code> | The ID of the owning user. |
| <code>owningGroupId?</code> | <code>string</code> | The ID of the owning group. |
| <code>sortBy?</code> | <code>[SortByAmazonDataZoneNotebooksApi](src/models/sort-by-amazon-data-zone-notebooks-api.ts)</code> | Specifies the way to sort the results of this action. |
| <code>sortOrder?</code> | <code>[SortOrder](src/models/sort-order.ts)</code> | Specifies the sort order for the results of this action. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of subscription requests to return in a single call to ListSubscriptionRequests. When the number of subscription requests to be listed is greater than the value of MaxResults, the response contains a NextToken value that you can use in a subsequent call to ListSubscriptionRequests to list the next set of subscription requests. |
| <code>nextToken?</code> | <code>string</code> | When the number of subscription requests is greater than the default value for the MaxResults parameter, or if you explicitly specify a value for MaxResults that is less than the number of subscription requests, the response includes a pagination token named NextToken. You can specify this NextToken value in a subsequent call to ListSubscriptionRequests to list the next set of subscription requests. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscriptionRequests.listSubscriptionRequests(request)`

- **OnSuccess**: <code>[ListSubscriptionRequestsOutput](src/models/list-subscription-requests-output.ts)</code>
- **OnError**: throws <code>[SubscriptionRequests.ListSubscriptionRequestsError](src/resources/subscription-requests.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscriptionRequests.listSubscriptionRequests(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListSubscriptionRequestsOutput, SubscriptionRequests.ListSubscriptionRequestsError&gt;</code>, with `result.value` of type <code>[ListSubscriptionRequestsOutput](src/models/list-subscription-requests-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateSubscriptionRequest(request: SubscriptionRequests.UpdateSubscriptionRequestRequest, options?: RequestOptions): ApiPromise&lt;UpdateSubscriptionRequestOutput, SubscriptionRequests.UpdateSubscriptionRequestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a specified subscription request in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subscriptionRequests.updateSubscriptionRequest({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type UpdateSubscriptionRequestOutput
} catch (err) {
  // TODO: Handle 'err' of type SubscriptionRequests.UpdateSubscriptionRequestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscriptionRequests
  .updateSubscriptionRequest({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateSubscriptionRequestOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain in which a subscription request is to be updated. |
| <code>identifier</code> | <code>string</code> | The identifier of the subscription request that is to be updated. |
| <code>body?</code> | <code>[V2DomainsSubscriptionRequestsRequestUpdateSubscriptionRequest](src/models/v2-domains-subscription-requests-request-update-subscription-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscriptionRequests.updateSubscriptionRequest(request)`

- **OnSuccess**: <code>[UpdateSubscriptionRequestOutput](src/models/update-subscription-request-output.ts)</code>
- **OnError**: throws <code>[SubscriptionRequests.UpdateSubscriptionRequestError](src/resources/subscription-requests.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscriptionRequests.updateSubscriptionRequest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateSubscriptionRequestOutput, SubscriptionRequests.UpdateSubscriptionRequestError&gt;</code>, with `result.value` of type <code>[UpdateSubscriptionRequestOutput](src/models/update-subscription-request-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## SubscriptionTargets

> Source: [SubscriptionTargets](src/resources/subscription-targets.ts)

<details>
<summary><code>createSubscriptionTarget(request: SubscriptionTargets.CreateSubscriptionTargetRequest, options?: RequestOptions): ApiPromise&lt;CreateSubscriptionTargetOutput, SubscriptionTargets.CreateSubscriptionTargetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a subscription target in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subscriptionTargets.createSubscriptionTarget({
    domainIdentifier: "some example string",
    environmentIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type CreateSubscriptionTargetOutput
} catch (err) {
  // TODO: Handle 'err' of type SubscriptionTargets.CreateSubscriptionTargetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscriptionTargets
  .createSubscriptionTarget({
    domainIdentifier: "some example string",
    environmentIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateSubscriptionTargetOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain in which subscription target is created. |
| <code>environmentIdentifier</code> | <code>string</code> | The ID of the environment in which subscription target is created. |
| <code>body?</code> | <code>[V2DomainsEnvironmentsSubscriptionTargetsRequest](src/models/v2-domains-environments-subscription-targets-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscriptionTargets.createSubscriptionTarget(request)`

- **OnSuccess**: <code>[CreateSubscriptionTargetOutput](src/models/create-subscription-target-output.ts)</code>
- **OnError**: throws <code>[SubscriptionTargets.CreateSubscriptionTargetError](src/resources/subscription-targets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscriptionTargets.createSubscriptionTarget(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateSubscriptionTargetOutput, SubscriptionTargets.CreateSubscriptionTargetError&gt;</code>, with `result.value` of type <code>[CreateSubscriptionTargetOutput](src/models/create-subscription-target-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteSubscriptionTarget(request: SubscriptionTargets.DeleteSubscriptionTargetRequest, options?: RequestOptions): ApiPromise&lt;string, SubscriptionTargets.DeleteSubscriptionTargetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a subscription target in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subscriptionTargets.deleteSubscriptionTarget({
    domainIdentifier: "some example string",
    environmentIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type SubscriptionTargets.DeleteSubscriptionTargetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscriptionTargets
  .deleteSubscriptionTarget({
    domainIdentifier: "some example string",
    environmentIdentifier: "some example string",
    identifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain in which the subscription target is deleted. |
| <code>environmentIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone environment in which the subscription target is deleted. |
| <code>identifier</code> | <code>string</code> | The ID of the subscription target that is deleted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscriptionTargets.deleteSubscriptionTarget(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[SubscriptionTargets.DeleteSubscriptionTargetError](src/resources/subscription-targets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscriptionTargets.deleteSubscriptionTarget(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, SubscriptionTargets.DeleteSubscriptionTargetError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSubscriptionTarget(request: SubscriptionTargets.GetSubscriptionTargetRequest, options?: RequestOptions): ApiPromise&lt;GetSubscriptionTargetOutput, SubscriptionTargets.GetSubscriptionTargetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the subscription target in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subscriptionTargets.getSubscriptionTarget({
    domainIdentifier: "some example string",
    environmentIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type GetSubscriptionTargetOutput
} catch (err) {
  // TODO: Handle 'err' of type SubscriptionTargets.GetSubscriptionTargetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscriptionTargets
  .getSubscriptionTarget({
    domainIdentifier: "some example string",
    environmentIdentifier: "some example string",
    identifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetSubscriptionTargetOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain in which the subscription target exists. |
| <code>environmentIdentifier</code> | <code>string</code> | The ID of the environment associated with the subscription target. |
| <code>identifier</code> | <code>string</code> | The ID of the subscription target. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscriptionTargets.getSubscriptionTarget(request)`

- **OnSuccess**: <code>[GetSubscriptionTargetOutput](src/models/get-subscription-target-output.ts)</code>
- **OnError**: throws <code>[SubscriptionTargets.GetSubscriptionTargetError](src/resources/subscription-targets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscriptionTargets.getSubscriptionTarget(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetSubscriptionTargetOutput, SubscriptionTargets.GetSubscriptionTargetError&gt;</code>, with `result.value` of type <code>[GetSubscriptionTargetOutput](src/models/get-subscription-target-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSubscriptionTargets(request: SubscriptionTargets.ListSubscriptionTargetsRequest, options?: RequestOptions): ApiPromise&lt;ListSubscriptionTargetsOutput, SubscriptionTargets.ListSubscriptionTargetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists subscription targets in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subscriptionTargets.listSubscriptionTargets({
    domainIdentifier: "some example string",
    environmentIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type ListSubscriptionTargetsOutput
} catch (err) {
  // TODO: Handle 'err' of type SubscriptionTargets.ListSubscriptionTargetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscriptionTargets
  .listSubscriptionTargets({
    domainIdentifier: "some example string",
    environmentIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListSubscriptionTargetsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain where you want to list subscription targets. |
| <code>environmentIdentifier</code> | <code>string</code> | The identifier of the environment where you want to list subscription targets. |
| <code>sortBy?</code> | <code>[SortByAmazonDataZoneNotebooksApi](src/models/sort-by-amazon-data-zone-notebooks-api.ts)</code> | Specifies the way in which the results of this action are to be sorted. |
| <code>sortOrder?</code> | <code>[SortOrder](src/models/sort-order.ts)</code> | Specifies the sort order for the results of this action. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of subscription targets to return in a single call to ListSubscriptionTargets. When the number of subscription targets to be listed is greater than the value of MaxResults, the response contains a NextToken value that you can use in a subsequent call to ListSubscriptionTargets to list the next set of subscription targets. |
| <code>nextToken?</code> | <code>string</code> | When the number of subscription targets is greater than the default value for the MaxResults parameter, or if you explicitly specify a value for MaxResults that is less than the number of subscription targets, the response includes a pagination token named NextToken. You can specify this NextToken value in a subsequent call to ListSubscriptionTargets to list the next set of subscription targets. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscriptionTargets.listSubscriptionTargets(request)`

- **OnSuccess**: <code>[ListSubscriptionTargetsOutput](src/models/list-subscription-targets-output.ts)</code>
- **OnError**: throws <code>[SubscriptionTargets.ListSubscriptionTargetsError](src/resources/subscription-targets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscriptionTargets.listSubscriptionTargets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListSubscriptionTargetsOutput, SubscriptionTargets.ListSubscriptionTargetsError&gt;</code>, with `result.value` of type <code>[ListSubscriptionTargetsOutput](src/models/list-subscription-targets-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateSubscriptionTarget(request: SubscriptionTargets.UpdateSubscriptionTargetRequest, options?: RequestOptions): ApiPromise&lt;UpdateSubscriptionTargetOutput, SubscriptionTargets.UpdateSubscriptionTargetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the specified subscription target in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subscriptionTargets.updateSubscriptionTarget({
    domainIdentifier: "some example string",
    environmentIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type UpdateSubscriptionTargetOutput
} catch (err) {
  // TODO: Handle 'err' of type SubscriptionTargets.UpdateSubscriptionTargetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscriptionTargets
  .updateSubscriptionTarget({
    domainIdentifier: "some example string",
    environmentIdentifier: "some example string",
    identifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateSubscriptionTargetOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain in which a subscription target is to be updated. |
| <code>environmentIdentifier</code> | <code>string</code> | The identifier of the environment in which a subscription target is to be updated. |
| <code>identifier</code> | <code>string</code> | Identifier of the subscription target that is to be updated. |
| <code>body?</code> | <code>[V2DomainsEnvironmentsSubscriptionTargetsIdentifierRequest](src/models/v2-domains-environments-subscription-targets-identifier-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscriptionTargets.updateSubscriptionTarget(request)`

- **OnSuccess**: <code>[UpdateSubscriptionTargetOutput](src/models/update-subscription-target-output.ts)</code>
- **OnError**: throws <code>[SubscriptionTargets.UpdateSubscriptionTargetError](src/resources/subscription-targets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscriptionTargets.updateSubscriptionTarget(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateSubscriptionTargetOutput, SubscriptionTargets.UpdateSubscriptionTargetError&gt;</code>, with `result.value` of type <code>[UpdateSubscriptionTargetOutput](src/models/update-subscription-target-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Subscriptions

> Source: [Subscriptions](src/resources/subscriptions.ts)

<details>
<summary><code>createSubscriptionRequest2(request: Subscriptions.CreateSubscriptionRequest2Request, options?: RequestOptions): ApiPromise&lt;CreateSubscriptionRequestOutput, Subscriptions.CreateSubscriptionRequest2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a subscription request in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subscriptions.createSubscriptionRequest2({
    domainIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type CreateSubscriptionRequestOutput
} catch (err) {
  // TODO: Handle 'err' of type Subscriptions.CreateSubscriptionRequest2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscriptions
  .createSubscriptionRequest2({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateSubscriptionRequestOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain in which the subscription request is created. |
| <code>body?</code> | <code>[V2DomainsSubscriptionRequestsRequest](src/models/v2-domains-subscription-requests-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscriptions.createSubscriptionRequest2(request)`

- **OnSuccess**: <code>[CreateSubscriptionRequestOutput](src/models/create-subscription-request-output.ts)</code>
- **OnError**: throws <code>[Subscriptions.CreateSubscriptionRequest2Error](src/resources/subscriptions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscriptions.createSubscriptionRequest2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateSubscriptionRequestOutput, Subscriptions.CreateSubscriptionRequest2Error&gt;</code>, with `result.value` of type <code>[CreateSubscriptionRequestOutput](src/models/create-subscription-request-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSubscription(request: Subscriptions.GetSubscriptionRequest, options?: RequestOptions): ApiPromise&lt;GetSubscriptionOutput, Subscriptions.GetSubscriptionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a subscription in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subscriptions.getSubscription({
    domainIdentifier: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type GetSubscriptionOutput
} catch (err) {
  // TODO: Handle 'err' of type Subscriptions.GetSubscriptionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscriptions
  .getSubscription({ domainIdentifier: "some example string", identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetSubscriptionOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain in which the subscription exists. |
| <code>identifier</code> | <code>string</code> | The ID of the subscription. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscriptions.getSubscription(request)`

- **OnSuccess**: <code>[GetSubscriptionOutput](src/models/get-subscription-output.ts)</code>
- **OnError**: throws <code>[Subscriptions.GetSubscriptionError](src/resources/subscriptions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscriptions.getSubscription(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetSubscriptionOutput, Subscriptions.GetSubscriptionError&gt;</code>, with `result.value` of type <code>[GetSubscriptionOutput](src/models/get-subscription-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSubscriptionRequests2(request: Subscriptions.ListSubscriptionRequests2Request, options?: RequestOptions): ApiPromise&lt;ListSubscriptionRequestsOutput, Subscriptions.ListSubscriptionRequests2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists Amazon DataZone subscription requests.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subscriptions.listSubscriptionRequests2({
    domainIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type ListSubscriptionRequestsOutput
} catch (err) {
  // TODO: Handle 'err' of type Subscriptions.ListSubscriptionRequests2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscriptions
  .listSubscriptionRequests2({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListSubscriptionRequestsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain. |
| <code>status?</code> | <code>[StatusListSubscriptionRequests](src/models/status-list-subscription-requests.ts)</code> | Specifies the status of the subscription requests. This is not a required parameter, but if not specified, by default, Amazon DataZone returns only PENDING subscription requests. |
| <code>subscribedListingId?</code> | <code>string</code> | The identifier of the subscribed listing. |
| <code>owningProjectId?</code> | <code>string</code> | The identifier of the project for the subscription requests. |
| <code>owningIamPrincipalArn?</code> | <code>string</code> | The ARN of the owning IAM principal. |
| <code>approverProjectId?</code> | <code>string</code> | The identifier of the subscription request approver's project. |
| <code>owningUserId?</code> | <code>string</code> | The ID of the owning user. |
| <code>owningGroupId?</code> | <code>string</code> | The ID of the owning group. |
| <code>sortBy?</code> | <code>[SortByAmazonDataZoneNotebooksApi](src/models/sort-by-amazon-data-zone-notebooks-api.ts)</code> | Specifies the way to sort the results of this action. |
| <code>sortOrder?</code> | <code>[SortOrder](src/models/sort-order.ts)</code> | Specifies the sort order for the results of this action. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of subscription requests to return in a single call to ListSubscriptionRequests. When the number of subscription requests to be listed is greater than the value of MaxResults, the response contains a NextToken value that you can use in a subsequent call to ListSubscriptionRequests to list the next set of subscription requests. |
| <code>nextToken?</code> | <code>string</code> | When the number of subscription requests is greater than the default value for the MaxResults parameter, or if you explicitly specify a value for MaxResults that is less than the number of subscription requests, the response includes a pagination token named NextToken. You can specify this NextToken value in a subsequent call to ListSubscriptionRequests to list the next set of subscription requests. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscriptions.listSubscriptionRequests2(request)`

- **OnSuccess**: <code>[ListSubscriptionRequestsOutput](src/models/list-subscription-requests-output.ts)</code>
- **OnError**: throws <code>[Subscriptions.ListSubscriptionRequests2Error](src/resources/subscriptions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscriptions.listSubscriptionRequests2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListSubscriptionRequestsOutput, Subscriptions.ListSubscriptionRequests2Error&gt;</code>, with `result.value` of type <code>[ListSubscriptionRequestsOutput](src/models/list-subscription-requests-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSubscriptions(request: Subscriptions.ListSubscriptionsRequest, options?: RequestOptions): ApiPromise&lt;ListSubscriptionsOutput, Subscriptions.ListSubscriptionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists subscriptions in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subscriptions.listSubscriptions({ domainIdentifier: "some example string" });
  // TODO: Handle 'response' of type ListSubscriptionsOutput
} catch (err) {
  // TODO: Handle 'err' of type Subscriptions.ListSubscriptionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscriptions
  .listSubscriptions({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListSubscriptionsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain. |
| <code>subscriptionRequestIdentifier?</code> | <code>string</code> | The identifier of the subscription request for the subscriptions that you want to list. |
| <code>status?</code> | <code>[StatusListSubscriptions](src/models/status-list-subscriptions.ts)</code> | The status of the subscriptions that you want to list. This is not a required parameter, but if not provided, by default, Amazon DataZone returns only APPROVED subscriptions. |
| <code>subscribedListingId?</code> | <code>string</code> | The identifier of the subscribed listing for the subscriptions that you want to list. |
| <code>owningProjectId?</code> | <code>string</code> | The identifier of the owning project. |
| <code>owningIamPrincipalArn?</code> | <code>string</code> | The ARN of the owning IAM principal. |
| <code>owningUserId?</code> | <code>string</code> | The ID of the owning user. |
| <code>owningGroupId?</code> | <code>string</code> | The ID of the owning group. |
| <code>approverProjectId?</code> | <code>string</code> | The identifier of the project for the subscription's approver. |
| <code>sortBy?</code> | <code>[SortByAmazonDataZoneNotebooksApi](src/models/sort-by-amazon-data-zone-notebooks-api.ts)</code> | Specifies the way in which the results of this action are to be sorted. |
| <code>sortOrder?</code> | <code>[SortOrder](src/models/sort-order.ts)</code> | Specifies the sort order for the results of this action. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of subscriptions to return in a single call to ListSubscriptions. When the number of subscriptions to be listed is greater than the value of MaxResults, the response contains a NextToken value that you can use in a subsequent call to ListSubscriptions to list the next set of Subscriptions. |
| <code>nextToken?</code> | <code>string</code> | When the number of subscriptions is greater than the default value for the MaxResults parameter, or if you explicitly specify a value for MaxResults that is less than the number of subscriptions, the response includes a pagination token named NextToken. You can specify this NextToken value in a subsequent call to ListSubscriptions to list the next set of subscriptions. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscriptions.listSubscriptions(request)`

- **OnSuccess**: <code>[ListSubscriptionsOutput](src/models/list-subscriptions-output.ts)</code>
- **OnError**: throws <code>[Subscriptions.ListSubscriptionsError](src/resources/subscriptions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscriptions.listSubscriptions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListSubscriptionsOutput, Subscriptions.ListSubscriptionsError&gt;</code>, with `result.value` of type <code>[ListSubscriptionsOutput](src/models/list-subscriptions-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>listTagsForResource(request: Tags.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists tags for the specified resource in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.listTagsForResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type ListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.listTagsForResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the resource whose tags you want to list. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResource(request)`

- **OnSuccess**: <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[Tags.ListTagsForResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Tags.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Tags a resource in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.tagResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.tagResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the resource to be tagged in Amazon DataZone. |
| <code>body?</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.TagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Tags.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Untags a resource in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.untagResource({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .untagResource({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the resource to be untagged in Amazon DataZone. |
| <code>tagKeys</code> | <code>string[]</code> | Specifies the tag keys for the UntagResource action. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.untagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.UntagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## TimeSeriesDataPoints

> Source: [TimeSeriesDataPoints](src/resources/time-series-data-points.ts)

<details>
<summary><code>deleteTimeSeriesDataPoints(request: TimeSeriesDataPoints.DeleteTimeSeriesDataPointsRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, TimeSeriesDataPoints.DeleteTimeSeriesDataPointsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified time series form for the specified asset.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.timeSeriesDataPoints.deleteTimeSeriesDataPoints({
    domainIdentifier: "some example string",
    entityIdentifier: "some example string",
    entityType: EntityTypeVariantEbmuhk.Asset,
    formName: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type TimeSeriesDataPoints.DeleteTimeSeriesDataPointsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.timeSeriesDataPoints
  .deleteTimeSeriesDataPoints({
    domainIdentifier: "some example string",
    entityIdentifier: "some example string",
    entityType: EntityTypeVariantEbmuhk.Asset,
    formName: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain that houses the asset for which you want to delete a time series form. |
| <code>entityIdentifier</code> | <code>string</code> | The ID of the asset for which you want to delete a time series form. |
| <code>entityType</code> | <code>[EntityTypeVariantEbmuhk](src/models/entity-type-variant-ebmuhk.ts)</code> | The type of the asset for which you want to delete a time series form. |
| <code>formName</code> | <code>string</code> | The name of the time series form that you want to delete. |
| <code>clientToken?</code> | <code>string</code> | A unique, case-sensitive identifier to ensure idempotency of the request. This field is automatically populated if not provided. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.timeSeriesDataPoints.deleteTimeSeriesDataPoints(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[TimeSeriesDataPoints.DeleteTimeSeriesDataPointsError](src/resources/time-series-data-points.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.timeSeriesDataPoints.deleteTimeSeriesDataPoints(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, TimeSeriesDataPoints.DeleteTimeSeriesDataPointsError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTimeSeriesDataPoint(request: TimeSeriesDataPoints.GetTimeSeriesDataPointRequest, options?: RequestOptions): ApiPromise&lt;GetTimeSeriesDataPointOutput, TimeSeriesDataPoints.GetTimeSeriesDataPointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the existing data point for the asset.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.timeSeriesDataPoints.getTimeSeriesDataPoint({
    domainIdentifier: "some example string",
    entityIdentifier: "some example string",
    entityType: EntityTypeVariantEbmuhk.Asset,
    identifier: "some example string",
    formName: "some example string",
  });
  // TODO: Handle 'response' of type GetTimeSeriesDataPointOutput
} catch (err) {
  // TODO: Handle 'err' of type TimeSeriesDataPoints.GetTimeSeriesDataPointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.timeSeriesDataPoints
  .getTimeSeriesDataPoint({
    domainIdentifier: "some example string",
    entityIdentifier: "some example string",
    entityType: EntityTypeVariantEbmuhk.Asset,
    identifier: "some example string",
    formName: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetTimeSeriesDataPointOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain that houses the asset for which you want to get the data point. |
| <code>entityIdentifier</code> | <code>string</code> | The ID of the asset for which you want to get the data point. |
| <code>entityType</code> | <code>[EntityTypeVariantEbmuhk](src/models/entity-type-variant-ebmuhk.ts)</code> | The type of the asset for which you want to get the data point. |
| <code>identifier</code> | <code>string</code> | The ID of the data point that you want to get. |
| <code>formName</code> | <code>string</code> | The name of the time series form that houses the data point that you want to get. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.timeSeriesDataPoints.getTimeSeriesDataPoint(request)`

- **OnSuccess**: <code>[GetTimeSeriesDataPointOutput](src/models/get-time-series-data-point-output.ts)</code>
- **OnError**: throws <code>[TimeSeriesDataPoints.GetTimeSeriesDataPointError](src/resources/time-series-data-points.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.timeSeriesDataPoints.getTimeSeriesDataPoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetTimeSeriesDataPointOutput, TimeSeriesDataPoints.GetTimeSeriesDataPointError&gt;</code>, with `result.value` of type <code>[GetTimeSeriesDataPointOutput](src/models/get-time-series-data-point-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTimeSeriesDataPoints(request: TimeSeriesDataPoints.ListTimeSeriesDataPointsRequest, options?: RequestOptions): ApiPromise&lt;ListTimeSeriesDataPointsOutput, TimeSeriesDataPoints.ListTimeSeriesDataPointsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists time series data points.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.timeSeriesDataPoints.listTimeSeriesDataPoints({
    domainIdentifier: "some example string",
    entityIdentifier: "some example string",
    entityType: EntityTypeVariantEbmuhk.Asset,
    formName: "some example string",
  });
  // TODO: Handle 'response' of type ListTimeSeriesDataPointsOutput
} catch (err) {
  // TODO: Handle 'err' of type TimeSeriesDataPoints.ListTimeSeriesDataPointsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.timeSeriesDataPoints
  .listTimeSeriesDataPoints({
    domainIdentifier: "some example string",
    entityIdentifier: "some example string",
    entityType: EntityTypeVariantEbmuhk.Asset,
    formName: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTimeSeriesDataPointsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain that houses the assets for which you want to list time series data points. |
| <code>entityIdentifier</code> | <code>string</code> | The ID of the asset for which you want to list data points. |
| <code>entityType</code> | <code>[EntityTypeVariantEbmuhk](src/models/entity-type-variant-ebmuhk.ts)</code> | The type of the asset for which you want to list data points. |
| <code>formName</code> | <code>string</code> | The name of the time series data points form. |
| <code>startedAt?</code> | <code>string</code> | The timestamp at which the data points that you want to list started. |
| <code>endedAt?</code> | <code>string</code> | The timestamp at which the data points that you wanted to list ended. |
| <code>nextToken?</code> | <code>string</code> | When the number of data points is greater than the default value for the MaxResults parameter, or if you explicitly specify a value for MaxResults that is less than the number of data points, the response includes a pagination token named NextToken. You can specify this NextToken value in a subsequent call to ListTimeSeriesDataPoints to list the next set of data points. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of data points to return in a single call to ListTimeSeriesDataPoints. When the number of data points to be listed is greater than the value of MaxResults, the response contains a NextToken value that you can use in a subsequent call to ListTimeSeriesDataPoints to list the next set of data points. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.timeSeriesDataPoints.listTimeSeriesDataPoints(request)`

- **OnSuccess**: <code>[ListTimeSeriesDataPointsOutput](src/models/list-time-series-data-points-output.ts)</code>
- **OnError**: throws <code>[TimeSeriesDataPoints.ListTimeSeriesDataPointsError](src/resources/time-series-data-points.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.timeSeriesDataPoints.listTimeSeriesDataPoints(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTimeSeriesDataPointsOutput, TimeSeriesDataPoints.ListTimeSeriesDataPointsError&gt;</code>, with `result.value` of type <code>[ListTimeSeriesDataPointsOutput](src/models/list-time-series-data-points-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postTimeSeriesDataPoints(request: TimeSeriesDataPoints.PostTimeSeriesDataPointsRequest, options?: RequestOptions): ApiPromise&lt;PostTimeSeriesDataPointsOutput, TimeSeriesDataPoints.PostTimeSeriesDataPointsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Posts time series data points to Amazon DataZone for the specified asset.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.timeSeriesDataPoints.postTimeSeriesDataPoints({
    domainIdentifier: "some example string",
    entityIdentifier: "some example string",
    entityType: EntityTypeVariantEbmuhk.Asset,
  });
  // TODO: Handle 'response' of type PostTimeSeriesDataPointsOutput
} catch (err) {
  // TODO: Handle 'err' of type TimeSeriesDataPoints.PostTimeSeriesDataPointsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.timeSeriesDataPoints
  .postTimeSeriesDataPoints({
    domainIdentifier: "some example string",
    entityIdentifier: "some example string",
    entityType: EntityTypeVariantEbmuhk.Asset,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PostTimeSeriesDataPointsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The ID of the Amazon DataZone domain in which you want to post time series data points. |
| <code>entityIdentifier</code> | <code>string</code> | The ID of the asset for which you want to post time series data points. |
| <code>entityType</code> | <code>[EntityTypeVariantEbmuhk](src/models/entity-type-variant-ebmuhk.ts)</code> | The type of the asset for which you want to post data points. |
| <code>body?</code> | <code>[V2DomainsEntitiesEntityIdentifierTimeSeriesDataPointsRequest](src/models/v2-domains-entities-entity-identifier-time-series-data-points-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.timeSeriesDataPoints.postTimeSeriesDataPoints(request)`

- **OnSuccess**: <code>[PostTimeSeriesDataPointsOutput](src/models/post-time-series-data-points-output.ts)</code>
- **OnError**: throws <code>[TimeSeriesDataPoints.PostTimeSeriesDataPointsError](src/resources/time-series-data-points.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.timeSeriesDataPoints.postTimeSeriesDataPoints(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PostTimeSeriesDataPointsOutput, TimeSeriesDataPoints.PostTimeSeriesDataPointsError&gt;</code>, with `result.value` of type <code>[PostTimeSeriesDataPointsOutput](src/models/post-time-series-data-points-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## UserProfiles

> Source: [UserProfiles](src/resources/user-profiles.ts)

<details>
<summary><code>createUserProfile(request: UserProfiles.CreateUserProfileRequest, options?: RequestOptions): ApiPromise&lt;CreateUserProfileOutput, UserProfiles.CreateUserProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a user profile in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.userProfiles.createUserProfile({ domainIdentifier: "some example string" });
  // TODO: Handle 'response' of type CreateUserProfileOutput
} catch (err) {
  // TODO: Handle 'err' of type UserProfiles.CreateUserProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.userProfiles
  .createUserProfile({ domainIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateUserProfileOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain in which a user profile is created. |
| <code>body?</code> | <code>[V2DomainsUserProfilesRequest](src/models/v2-domains-user-profiles-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.userProfiles.createUserProfile(request)`

- **OnSuccess**: <code>[CreateUserProfileOutput](src/models/create-user-profile-output.ts)</code>
- **OnError**: throws <code>[UserProfiles.CreateUserProfileError](src/resources/user-profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.userProfiles.createUserProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateUserProfileOutput, UserProfiles.CreateUserProfileError&gt;</code>, with `result.value` of type <code>[CreateUserProfileOutput](src/models/create-user-profile-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getUserProfile(request: UserProfiles.GetUserProfileRequest, options?: RequestOptions): ApiPromise&lt;GetUserProfileOutput, UserProfiles.GetUserProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a user profile in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.userProfiles.getUserProfile({
    domainIdentifier: "some example string",
    userIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type GetUserProfileOutput
} catch (err) {
  // TODO: Handle 'err' of type UserProfiles.GetUserProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.userProfiles
  .getUserProfile({ domainIdentifier: "some example string", userIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetUserProfileOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | the ID of the Amazon DataZone domain the data portal of which you want to get. |
| <code>userIdentifier</code> | <code>string</code> | The identifier of the user for which you want to get the user profile. |
| <code>type?</code> | <code>[TypeGetUserProfile](src/models/type-get-user-profile.ts)</code> | The type of the user profile. |
| <code>sessionName?</code> | <code>string</code> | The session name for IAM role sessions. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.userProfiles.getUserProfile(request)`

- **OnSuccess**: <code>[GetUserProfileOutput](src/models/get-user-profile-output.ts)</code>
- **OnError**: throws <code>[UserProfiles.GetUserProfileError](src/resources/user-profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.userProfiles.getUserProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetUserProfileOutput, UserProfiles.GetUserProfileError&gt;</code>, with `result.value` of type <code>[GetUserProfileOutput](src/models/get-user-profile-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateUserProfile(request: UserProfiles.UpdateUserProfileRequest, options?: RequestOptions): ApiPromise&lt;UpdateUserProfileOutput, UserProfiles.UpdateUserProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the specified user profile in Amazon DataZone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.userProfiles.updateUserProfile({
    domainIdentifier: "some example string",
    userIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type UpdateUserProfileOutput
} catch (err) {
  // TODO: Handle 'err' of type UserProfiles.UpdateUserProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.userProfiles
  .updateUserProfile({ domainIdentifier: "some example string", userIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateUserProfileOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainIdentifier</code> | <code>string</code> | The identifier of the Amazon DataZone domain in which a user profile is updated. |
| <code>userIdentifier</code> | <code>string</code> | The identifier of the user whose user profile is to be updated. |
| <code>body?</code> | <code>[V2DomainsUserProfilesRequestUpdateUserProfile](src/models/v2-domains-user-profiles-request-update-user-profile.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.userProfiles.updateUserProfile(request)`

- **OnSuccess**: <code>[UpdateUserProfileOutput](src/models/update-user-profile-output.ts)</code>
- **OnError**: throws <code>[UserProfiles.UpdateUserProfileError](src/resources/user-profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.userProfiles.updateUserProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateUserProfileOutput, UserProfiles.UpdateUserProfileError&gt;</code>, with `result.value` of type <code>[UpdateUserProfileOutput](src/models/update-user-profile-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDatazoneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

