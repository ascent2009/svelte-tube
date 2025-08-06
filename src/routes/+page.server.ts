import type { PageServerLoad } from './$types';
import { api_key } from '@/constants';

const video_http = 'https://www.googleapis.com/youtube/v3/videos?';

export const load: PageServerLoad = async ({ fetch }: Parameters<PageServerLoad>[0]) => {
	try {
		const res = await fetch(
			video_http +
				new URLSearchParams({
					key: api_key,
					part: 'snippet',
					chart: 'mostPopular',
					maxResults: 50
					// regionCode: 'RU'
				})
		);
		const data = await res.json();

		return data;
	} catch (error) {
		console.error('something is wrong!:', error);
	}
};
