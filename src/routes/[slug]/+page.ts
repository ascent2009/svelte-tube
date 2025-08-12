import type { PageLoad } from '../$types';
import { api_key } from '@/constants';

const video_http = `https://www.googleapis.com/youtube/v3/videos?`;

export const load: PageLoad = async ({ fetch }: Parameters<PageLoad>[0]) => {
	try {
		const res = await fetch(
			video_http +
				new URLSearchParams({
					key: api_key,
					part: 'snippet',
					chart: 'mostPopular',
					maxResults: 50
				})
		);
		const data = await res.json();

		return data;
	} catch (error) {
		console.error('something is wrong!:', error);
	}
};
