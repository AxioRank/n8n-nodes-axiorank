import type { INodeProperties } from 'n8n-workflow';
import { alertLocator } from '../../shared/descriptions';

const showForAlert = {
	resource: ['alert'],
};

export const alertDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: showForAlert,
		},
		options: [
			{
				name: 'Update Status',
				value: 'updateStatus',
				action: 'Update alert status',
				description: 'Acknowledge, resolve, suppress, or reopen an alert',
				routing: {
					request: {
						method: 'POST',
						url: '=/api/v1/automation/actions/alerts/{{$parameter.alertId}}',
					},
				},
			},
		],
		default: 'updateStatus',
	},
	{
		...alertLocator,
		displayOptions: {
			show: showForAlert,
		},
	},
	{
		displayName: 'Status',
		name: 'status',
		type: 'options',
		required: true,
		default: 'acknowledged',
		displayOptions: {
			show: showForAlert,
		},
		options: [
			{ name: 'Open', value: 'open' },
			{ name: 'Acknowledged', value: 'acknowledged' },
			{ name: 'Resolved', value: 'resolved' },
			{ name: 'Suppressed', value: 'suppressed' },
		],
		description: 'The status to set on the alert',
		routing: {
			send: {
				type: 'body',
				property: 'status',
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
			show: showForAlert,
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
