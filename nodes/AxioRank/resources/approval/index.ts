import type { INodeProperties } from 'n8n-workflow';
import { approvalLocator } from '../../shared/descriptions';

const showForApproval = {
	resource: ['approval'],
};

export const approvalDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: showForApproval,
		},
		options: [
			{
				name: 'Approve or Deny',
				value: 'resolve',
				action: 'Approve or deny a hold',
				description: 'Resolve a held action by approving or denying it',
				routing: {
					request: {
						method: 'POST',
						url: '=/api/v1/automation/actions/approvals/{{$parameter.approvalId}}',
					},
				},
			},
		],
		default: 'resolve',
	},
	{
		...approvalLocator,
		displayOptions: {
			show: showForApproval,
		},
	},
	{
		displayName: 'Decision',
		name: 'decision',
		type: 'options',
		required: true,
		default: 'approve',
		displayOptions: {
			show: showForApproval,
		},
		options: [
			{ name: 'Approve', value: 'approve' },
			{ name: 'Deny', value: 'deny' },
		],
		description: 'Approve or deny the held action',
		routing: {
			send: {
				type: 'body',
				property: 'decision',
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
			show: showForApproval,
		},
		options: [
			{
				displayName: 'Reason',
				name: 'reason',
				type: 'string',
				default: '',
				description: 'Rationale recorded with the decision',
				routing: {
					send: {
						type: 'body',
						property: 'reason',
					},
				},
			},
		],
	},
];
