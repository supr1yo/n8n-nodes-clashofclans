/* eslint-disable @n8n/community-nodes/icon-validation */
import type {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

// eslint-disable-next-line @n8n/community-nodes/cred-class-field-icon-missing
export class ClashofclansApi implements ICredentialType {
	name = 'clashofclansApi';

	displayName = 'Clash of Clans API';

	documentationUrl = 'https://developer.clashofclans.com';

	properties: INodeProperties[] = [
		{
			displayName: 'API Token',
			name: 'accessToken',
			type: 'string',
			typeOptions: { password: true },
			required: true,
			default: '',
			description: 'API key created at developer.clashofclans.com',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials.accessToken}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://api.clashofclans.com/v1',
			url: '/locations?limit=1',
		},
	};
}