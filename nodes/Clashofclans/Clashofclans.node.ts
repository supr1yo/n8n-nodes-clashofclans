import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { clanDescription } from './resources/clan';
import { playerDescription } from './resources/player';

export class Clashofclans implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Clash of Clans',
		name: 'clashofclans',
		icon: { light: 'file:clashofclans.svg', dark: 'file:clashofclans.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Interact with the Clash of Clans API',
		defaults: {
			name: 'Supercell',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [{ name: 'clashofclansApi', required: true }],
		requestDefaults: {
			baseURL: 'https://api.clashofclans.com/v1',
			headers: {
				Accept: 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{ name: 'Clan', value: 'clan' },
					{ name: 'Player', value: 'player' },
				],
				default: 'clan',
			},
			{
				displayName: 'Tag',
				name: 'tag',
				type: 'string',
				required: true,
				default: '',
				placeholder: '#9U2PL2JP',
				description: 'The clan or player tag, including the #',
				displayOptions: {
					hide: {
						operation: ['cwlwar'],
					},
				},
			},
			...clanDescription,
			...playerDescription,
		],
	};
}