import type { LayoutServerLoad } from './$types';
import { api_key } from '../constants';

const video_http = 'https://www.googleapis.com/youtube/v3/videos?';

export const load: LayoutServerLoad = async ({ fetch }: Parameters<LayoutServerLoad>[0]) => {
	try {
		const res = await fetch(
			video_http +
				new URLSearchParams({
					key: api_key,
					part: 'snippet',
					chart: 'mostPopular',
					maxResults: 100
					// regionCode: 'RU'
				})
		);
		const data = await res.json();

		return data;
	} catch (error) {
		console.error('something is wrong!:', error);
	}
};
