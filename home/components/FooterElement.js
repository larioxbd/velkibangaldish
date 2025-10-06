import { useState, useEffect, Fragment } from 'react';
import Link from 'next/link';

import { useSystem } from '@/lib/system';
export default function FooterElement() {
	const { settings } = useSystem();
	const [pages, setPages] = useState([]);

	useEffect(() => {
		fetch('/api/page_list')
			.then((response) => response.json())
			.then((data) => {
				if (Array.isArray(data)) {
					setPages(data);
				}
			})
			.catch((error) => console.error('Error fetching pages:', error));
	}, []);

	return (
		<footer
			style={{
				backgroundColor: '#111827',
				color: '#d1d5db',
				padding: '30px 20px',
				textAlign: 'center',
				fontFamily: 'sans-serif',
			}}
		>
			<div style={{ maxWidth: '1000px', margin: '0 auto' }}>
				<h2 style={{ fontSize: '20px', marginBottom: '10px' }}>আমাদের সম্পর্কে</h2>
				<p style={{ fontSize: '14px', color: '#9ca3af' }}>{settings.about_us}</p>

				<div style={{ marginTop: '20px' }}>
					<a
						href={`mailto:${settings.contact_email_address}`}
						style={{ color: '#60a5fa', textDecoration: 'none' }}
					>
						📧 যোগাযোগ: {settings.contact_email_address}
					</a>
				</div>

				<div style={{ marginTop: '10px' }}>
					{pages.map(({ slug, title }, index) => (
						<Fragment key={index}>
							{index == 0 ? '' : ' | '}
							<Link
								key={index}
								href={`/${slug}`}
								style={{ color: '#9ca3af', textDecoration: 'none' }}
							>
								{title}
							</Link>
						</Fragment>
					))}
				</div>

				<div style={{ marginTop: '25px', fontSize: '13px', color: '#6b7280' }}>${settings.copy_right}</div>
			</div>
		</footer>
	);
}
