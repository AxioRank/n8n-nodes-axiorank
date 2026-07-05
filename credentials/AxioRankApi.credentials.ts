import type {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class AxioRankApi implements ICredentialType {
	name = 'axioRankApi';

	displayName = 'AxioRank API';

	icon: Icon = { light: 'file:../icons/axiorank.svg', dark: 'file:../icons/axiorank.dark.svg' };

	documentationUrl = 'https://github.com/AxioRank/n8n-nodes-axiorank#credentials';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
			description:
				'Workspace API key with the automation scope. Create one in AxioRank under Settings, then API keys, choosing the Workspace option. It starts with axr_.',
		},
		{
			displayName: 'Base URL',
			name: 'baseUrl',
			type: 'string',
			default: 'https://app.axiorank.com',
			description:
				'Change this only for a self hosted or staging AxioRank deployment. Leave the default for AxioRank Cloud.',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials.apiKey}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: '={{$credentials.baseUrl}}',
			url: '/api/v1/automation/me',
			method: 'GET',
		},
	};
}
