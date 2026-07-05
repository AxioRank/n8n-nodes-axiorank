import type {
	IExecuteFunctions,
	IExecuteSingleFunctions,
	IHookFunctions,
	ILoadOptionsFunctions,
	IHttpRequestMethods,
	IDataObject,
	IHttpRequestOptions,
	INodeListSearchResult,
} from 'n8n-workflow';

const DEFAULT_BASE_URL = 'https://app.axiorank.com';

/**
 * Resolve the AxioRank base URL from the credential, trimming any trailing slash
 * so path joins stay clean. Defaults to AxioRank Cloud.
 */
export async function axiorankBaseUrl(
	this: IHookFunctions | IExecuteFunctions | IExecuteSingleFunctions | ILoadOptionsFunctions,
): Promise<string> {
	const credentials = await this.getCredentials('axioRankApi');
	return ((credentials.baseUrl as string) || DEFAULT_BASE_URL).replace(/\/+$/, '');
}

/**
 * Authenticated request against the AxioRank automation API. Uses n8n's built-in
 * HTTP helper so the package ships with no runtime dependencies.
 */
export async function axiorankApiRequest(
	this: IHookFunctions | IExecuteFunctions | IExecuteSingleFunctions | ILoadOptionsFunctions,
	method: IHttpRequestMethods,
	resource: string,
	qs: IDataObject = {},
	body: IDataObject | undefined = undefined,
) {
	const baseUrl = await axiorankBaseUrl.call(this);

	const options: IHttpRequestOptions = {
		method,
		qs,
		body,
		url: `${baseUrl}${resource}`,
		json: true,
	};

	return this.helpers.httpRequestWithAuthentication.call(this, 'axioRankApi', options);
}

/**
 * Shared backend for the resource-locator "From list" pickers. Calls the
 * read-only list surface and maps AxioRank's `[{ id, label }]` into n8n search
 * items, filtering client side by the user's search term.
 */
export async function searchListItems(
	this: ILoadOptionsFunctions,
	resource: string,
	filter?: string,
): Promise<INodeListSearchResult> {
	const response = (await axiorankApiRequest.call(
		this,
		'GET',
		'/api/v1/automation/list',
		{ resource },
	)) as Array<{ id: string; label?: string }>;

	const items = Array.isArray(response) ? response : [];
	let results = items.map((item) => ({ name: item.label || item.id, value: item.id }));

	if (filter) {
		const needle = filter.toLowerCase();
		results = results.filter((result) => result.name.toLowerCase().includes(needle));
	}

	return { results };
}
