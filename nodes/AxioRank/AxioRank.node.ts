import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';

import { approvalDescription } from './resources/approval';
import { agentDescription } from './resources/agent';
import { alertDescription } from './resources/alert';
import { incidentDescription } from './resources/incident';

import { searchApprovals } from './listSearch/searchApprovals';
import { searchAgents } from './listSearch/searchAgents';
import { searchAlerts } from './listSearch/searchAlerts';
import { searchIncidents } from './listSearch/searchIncidents';

export class AxioRank implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'AxioRank',
		name: 'axioRank',
		icon: { light: 'file:../../icons/axiorank.svg', dark: 'file:../../icons/axiorank.dark.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Act on AxioRank security events: resolve holds, quarantine agents, and update alerts and incidents',
		defaults: {
			name: 'AxioRank',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'axioRankApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{$credentials.baseUrl}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{ name: 'Agent', value: 'agent' },
					{ name: 'Alert', value: 'alert' },
					{ name: 'Approval', value: 'approval' },
					{ name: 'Incident', value: 'incident' },
				],
				default: 'approval',
			},
			...approvalDescription,
			...agentDescription,
			...alertDescription,
			...incidentDescription,
		],
	};

	methods = {
		listSearch: {
			searchApprovals,
			searchAgents,
			searchAlerts,
			searchIncidents,
		},
	};
}
