export interface Extension {
	name: string;
	description: string;
	image: string;
	url: string;
	github: string;
}

export const extensions: Extension[] = [
	{
		name: 'Cultural Comics',
		description: 'Read comics from comics.mw.',
		image: '/extensions/cultural-comics.png',
		url: 'https://comics.mw',
		github: 'https://github.com/sevenreup/extensions-source/tree/main/src/en/culturalcomics'
	}
];
