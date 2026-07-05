import type { INodeProperties } from 'n8n-workflow';
import { incidentLocator } from '../../shared/descriptions';

const showForIncident = {
	resource: ['incident'],
};

export const incidentDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: showForIncident,
		},
		options: [
			{
				name: 'Update Status',
				value: 'updateStatus',
				action: 'Update incident status',
				description: 'Acknowledge, resolve, or reopen an incident',
				routing: {
					request: {
						method: 'POST',
						url: '=/api/v1/automation/actions/incidents/{{$parameter.incidentId}}',
					},
				},
			},
			{
				name: 'Run Response',
				value: 'runResponse',
				action: 'Run incident response',
				description: 'Quarantine the implicated agent, create a containment policy, or open a SOAR ticket',
				routing: {
					request: {
						method: 'POST',
						url: '=/api/v1/automation/actions/incidents/{{$parameter.incidentId}}/respond',
					},
				},
			},
		],
		default: 'updateStatus',
	},
	{
		...incidentLocator,
		displayOptions: {
			show: showForIncident,
		},
	},
	{
		displayName: 'Status',
		name: 'status',
		type: 'options',
		required: true,
		default: 'acknowledged',
		displayOptions: {
			show: {
				resource: ['incident'],
				operation: ['updateStatus'],
			},
		},
		options: [
			{ name: 'Open', value: 'open' },
			{ name: 'Acknowledged', value: 'acknowledged' },
			{ name: 'Resolved', value: 'resolved' },
		],
		description: 'The status to set on the incident. Resolving cascades to its open alerts.',
		routing: {
			send: {
				type: 'body',
				property: 'status',
			},
		},
	},
	{
		displayName: 'Response',
		name: 'kind',
		type: 'options',
		required: true,
		default: 'quarantine',
		displayOptions: {
			show: {
				resource: ['incident'],
				operation: ['runResponse'],
			},
		},
		options: [
			{ name: 'Quarantine the Implicated Agent', value: 'quarantine' },
			{ name: 'Create a Containment Policy', value: 'policy' },
			{ name: 'Open a SOAR Ticket', value: 'soar' },
		],
		description: 'The one-click response to run for the incident',
		routing: {
			send: {
				type: 'body',
				property: 'kind',
			},
		},
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: ['incident'],
				operation: ['updateStatus'],
			},
		},
		options: [
			{
				displayName: 'Note',
				name: 'note',
				type: 'string',
				default: '',
				description: 'Triage note recorded with the status change',
				routing: {
					send: {
						type: 'body',
						property: 'note',
					},
				},
			},
		],
	},
];
