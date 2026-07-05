import type { ILoadOptionsFunctions, INodeListSearchResult } from 'n8n-workflow';
import { searchListItems } from '../shared/transport';

export async function searchIncidents(
	this: ILoadOptionsFunctions,
	filter?: string,
): Promise<INodeListSearchResult> {
	return searchListItems.call(this, 'incidents', filter);
}
