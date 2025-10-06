'use client';
import Link from 'next/link';
import Header from './components/Header';
import FooterElement from './components/FooterElement';

import './style.css';
const NotFound = () => {
	return (
		<div>
			<h1>পেইজ পাওয়া যায়নি</h1>
			<p>আপনি যে পেইজটি খুঁজছেন তা বিদ্যমান নেই বা সরিয়ে ফেলা হয়েছে।</p>
			<Link href="/">
				<button>হোম পেইজে ফিরুন</button>
			</Link>
		</div>
	);
};

export default function SinglePage({ page }) {
	if (!page) return <NotFound />;
	return (
		<>
			<Header />
			<div className="single_page_container">
				<div className='single_page_wraper'>
					<h2>{page.title}</h2>
					<div
						className="single_page_content"
						dangerouslySetInnerHTML={{ __html: page.content || '' }}
					></div>
				</div>
			</div>
			<FooterElement />
		</>
	);
}
