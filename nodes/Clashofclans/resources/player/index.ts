import type { INodeProperties } from 'n8n-workflow';

const showOnlyForPlayers = {
	resource: ['player'],
};

export const playerDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: showOnlyForPlayers,
		},
		options: [
			{
				name: 'Battlelog',
				value: 'battlelog',
				action: 'Get player battlelog',
				description: 'Get the battlelog of a player',
				routing: {
					request: {
						method: 'GET',
						url: '=/players/{{ encodeURIComponent($parameter["tag"]) }}/battlelog',
					},
				},
			},
			{
				name: 'League History',
				value: 'leaguehistory',
				action: 'Get player league history',
				description: 'Get the league history of a player',
				routing: {
					request: {
						method: 'POST',
						url: '=/players/{{ encodeURIComponent($parameter["tag"]) }}/leaguehistory',
					},
				},
			},
			{
				name: 'Player Data',
				value: 'player',
				action: 'Get player information',
				description: 'Get information about a player',
				routing: {
					request: {
						method: 'GET',
						url: '=/players/{{ encodeURIComponent($parameter["tag"]) }}',
					},
				},
			},
		],
		default: 'player',
	},
];