import { headers } from 'next/headers';
import System from '@/lib/system';


const defaultSettings = {
	site_name: '',
	icon_logo_url: '',
	site_logo_url: '',
	app_icon_url: '',
	notice_text: '',
	warning_title: '',
	warning_text: '',
};

const loadSettings = async function () {
	const headersList = headers();
	const host = headersList.get('host');
	const protocol = process.env.NODE_ENV === 'development' ? 'http' : 'https';

	try {
		const response = await fetch(`${protocol}://${host}/api/settings`);
		if (response.ok) {
			return await response.json();
		}
	} catch (error) {
		console.error('Error fetching settings:', error);
		return defaultSettings;
	}
};

export async function generateMetadata({ params }) {
	const settings = await loadSettings();

	const metadata = {
		title: settings.site_name || 'সাইটের নাম',
		description: settings.site_name,
		openGraph: {
			title: settings.site_name,
			description: settings.site_name,
			images: [
				{
					url: settings.icon_logo_url,
					alt: settings.site_name,
				},
			],
		},
	};

	if (settings.icon_logo_url) {
		metadata.icons = { icon: settings.icon_logo_url };
	}
	return metadata;
}

export default async function RootLayout({ children }) {
	const defaultSettings = await loadSettings();
	return (
		<html
			lang="bn"
			suppressHydrationWarning
		>
			<body suppressHydrationWarning>
				<System
					children={children}
					defaultSettings={defaultSettings}
				/>
			</body>
		</html>
	);
}
