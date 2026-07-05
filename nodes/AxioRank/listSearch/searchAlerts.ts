import type { ILoadOptionsFunctions, INodeListSearchResult } from 'n8n-workflow';
import { searchListItems } from '../shared/transport';

export async function searchAlerts(
	this: ILoadOptionsFunctions,
	filter?: string,
): Promise<INodeListSearchResult> {
	return searchListItems.call(this, 'alerts', filter);
}
