import type {
	IHookFunctions,
	IWebhookFunctions,
	INodeType,
	INodeTypeDescription,
	IWebhookResponseData,
	IDataObject,
} from 'n8n-workflow';
import { NodeConnectionTypes } from 'n8n-workflow';

import { axiorankBaseUrl } from '../AxioRank/shared/transport';

export class AxioRankTrigger implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'AxioRank Trigger',
		name: 'axioRankTrigger',
		icon: { light: 'file:../../icons/axiorank.svg', dark: 'file:../../icons/axiorank.dark.svg' },
		group: ['trigger'],
		version: 1,
		subtitle: '={{$parameter["events"] ? $parameter["events"].join(", ") : ""}}',
		description: 'Starts the workflow when AxioRank reports a security event',
		defaults: {
			name: 'AxioRank Trigger',
		},
		usableAsTool: true,
		inputs: [],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'axioRankApi',
				required: true,
			},
		],
		webhooks: [
			{
				name: 'default',
				httpMethod: 'POST',
				responseMode: 'onReceived',
				path: 'webhook',
			},
		],
		properties: [
			{
				displayName: 'Trigger On',
				name: 'events',
				type: 'multiOptions',
				required: true,
				default: ['approval.pending'],
				description: 'The AxioRank events that start this workflow',
				options: [
					{
						name: 'Agent Quarantined',
						value: 'agent.quarantined',
						description: 'An agent was quarantined by a rule or an operator',
					},
					{
						name: 'Approval Resolved',
						value: 'approval.resolved',
						description: 'A held action was approved or denied',
					},
					{
						name: 'Hold Awaiting Approval',
						value: 'approval.pending',
						description: 'An action was held and is waiting for a human decision',
					},
					{
						name: 'Inbound Request Flagged',
						value: 'inbound.evaluated',
						description: 'Inbound agent traffic to a verified property was evaluated',
					},
					{
						name: 'Kill Chain Detected',
						value: 'kill_chain.detected',
						description: 'A multi step attack pattern was correlated on an agent',
					},
					{
						name: 'Tool Call Evaluated',
						value: 'tool_call.evaluated',
						description: 'Any tool call was evaluated, for any decision. This is high volume.',
					},
					{
						name: 'Tool Call Held',
						value: 'tool_call.held',
						description: 'A tool call was held for approval as high risk',
					},
				],
			},
		],
	};

	webhookMethods = {
		default: {
			async checkExists(this: IHookFunctions): Promise<boolean> {
				const staticData = this.getWorkflowStaticData('node');
				return Boolean(staticData.subscriptionId);
			},

			async create(this: IHookFunctions): Promise<boolean> {
				const webhookUrl = this.getNodeWebhookUrl('default');
				const events = this.getNodeParameter('events') as string[];
				const baseUrl = await axiorankBaseUrl.call(this);

				const response = (await this.helpers.httpRequestWithAuthentication.call(
					this,
					'axioRankApi',
					{
						method: 'POST',
						url: `${baseUrl}/api/v1/automation/subscriptions`,
						body: { targetUrl: webhookUrl, eventTypes: events },
						json: true,
					},
				)) as { id?: string };

				if (!response?.id) {
					return false;
				}

				const staticData = this.getWorkflowStaticData('node');
				staticData.subscriptionId = response.id;
				return true;
			},

			async delete(this: IHookFunctions): Promise<boolean> {
				const staticData = this.getWorkflowStaticData('node');
				const subscriptionId = staticData.subscriptionId as string | undefined;
				if (!subscriptionId) {
					return true;
				}

				const baseUrl = await axiorankBaseUrl.call(this);
				try {
					await this.helpers.httpRequestWithAuthentication.call(this, 'axioRankApi', {
						method: 'DELETE',
						url: `${baseUrl}/api/v1/automation/subscriptions/${subscriptionId}`,
						json: true,
					});
				} catch {
					// Best effort. Clear local state so the workflow can always deactivate cleanly.
				}

				delete staticData.subscriptionId;
				return true;
			},
		},
	};

	async webhook(this: IWebhookFunctions): Promise<IWebhookResponseData> {
		const body = this.getBodyData() as IDataObject;
		return {
			workflowData: [this.helpers.returnJsonArray([body])],
		};
	}
}
