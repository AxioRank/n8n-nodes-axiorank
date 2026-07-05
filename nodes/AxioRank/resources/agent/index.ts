import type { INodeProperties } from 'n8n-workflow';
import { agentLocator } from '../../shared/descriptions';

const showForAgent = {
	resource: ['agent'],
};

export const agentDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: showForAgent,
		},
		options: [
			{
				name: 'Set Quarantine',
				value: 'setQuarantine',
				action: 'Set agent quarantine',
				description: 'Quarantine an agent as a reversible kill switch, or release it',
				routing: {
					request: {
						method: 'POST',
						url: '=/api/v1/automation/actions/agents/{{$parameter.agentId}}',
					},
				},
			},
		],
		default: 'setQuarantine',
	},
	{
		...agentLocator,
		displayOptions: {
			show: showForAgent,
		},
	},
	{
		displayName: 'Quarantine',
		name: 'quarantine',
		type: 'boolean',
		required: true,
		default: true,
		displayOptions: {
			show: showForAgent,
		},
		description: 'Whether to quarantine the agent. Turn off to release a quarantined agent.',
		routing: {
			send: {
				type: 'body',
				property: 'quarantine',
			},
		},
	},
];
