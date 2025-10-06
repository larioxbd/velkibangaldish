
import { headers } from 'next/headers';
import SinglePage from '@/home/SinglePage';	

const fetchPage = async (pageSlug) => {
	const headersList = headers();
	const host = headersList.get('host');
	const protocol = process.env.NODE_ENV === 'development' ? 'http' : 'https';

	const response = await fetch(`${protocol}://${host}/api/pages/${pageSlug}`);
	if (response.ok) {
		return await response.json();
	} else if (response.status === 404) {
		return null;
	}
};

export default async function DynamicPageRoot({ params }) {
	try {
		const pageSlug = Array.isArray(params.slug) ? params.slug.join('/') : params.slug;
		const page = await fetchPage(pageSlug);
		return <SinglePage page={page} />;
		
	} catch (error) {
		return <h1>{JSON.stringify(error)}</h1>;
	}
}
