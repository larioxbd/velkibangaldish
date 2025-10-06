'use client';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Plus, List } from 'lucide-react';

import { useSystem } from '@/lib/system';

import PageLoading from './PageLoading';
import PageList from './pageList';
import CreatePage from './CreatePage';

const defaultData = { title: '', slug: '', content: '' };

export default function AdminPages() {
	const { loading, setLoading } = useSystem();
	const [pages, setPages] = useState([]);
	const [error, setError] = useState('');
	const [success, setSuccess] = useState('');

	const [tab, setTab] = useState('list');
	const [pageId, setPageId] = useState(0);
	const [formData, setFormData] = useState(defaultData);
	const [saving, setSaving] = useState(false);

	useEffect(() => {
		fetchPages();
	}, []);

	const fetchPages = async function () {
		try {
			const response = await fetch('/api/pages');
			if (response.ok) {
				const data = await response.json();
				setPages(data);
			}
		} catch (error) {
			console.error('Error fetching pages:', error);
		} finally {
			setLoading(false);
		}
	};
	const generateSlug = (title) => {
		return title
			.toLowerCase()
			.replace(/\s+/g, '-')
			.trim();
	};

	const resetSystem = function () {
		setPageId(0);
		setFormData(defaultData);
		setSaving(false);
	};

	const setListPage = function () {
		resetSystem();
		setTab('list');
	};

	const setCreatePage = function () {
		resetSystem();
		setTab('create');
	};

	const setEditPage = async function (id) {
		resetSystem();
		setLoading(true);
		try {
			const response = await fetch(`/api/pages/${id}`, { method: 'POST' });
			if (response.ok) {
				const data = await response.json();
				setFormData(data);
				setPageId(id);
				setTab('create');
			}
		} catch (error) {
			console.error('Error fetching pages:', error);
		} finally {
			setLoading(false);
		}
	};

	const onSubmit = async function (e) {
		e.preventDefault();
		setSaving(true);
		setError('');
		setSuccess('');

		try {
			const data = { ...formData };
			const isUpdate = pageId > 0;
			data.slug = generateSlug(data.slug);

			const response = await fetch(`/api/pages${isUpdate ? `/${pageId}` : ''}`, {
				method: isUpdate ? 'PUT' : 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(data),
			});

			if (response.ok) {
				setSuccess(`পেইজ সফলভাবে ${isUpdate ? 'আপডেট' : 'যোগ'} করা হয়েছে`);
				fetchPages();
				setTab('list');
			} else {
				const data = await response.json();
				setError(data.error || `পেইজ ${isUpdate ? 'আপডেট' : 'যোগ'} করতে ব্যর্থ`);
			}
		} catch (error) {
			setError('সংযোগে সমস্যা হয়েছে');
		} finally {
			setSaving(false);
		}
	};

	const onDeletePage = async function (slug) {
		if (!confirm('আপনি কি নিশ্চিত যে এই পেইজ মুছে ফেলতে চান?')) return;

		try {
			const response = await fetch(`/api/pages/${slug}`, {
				method: 'DELETE',
			});

			if (response.ok) {
				setSuccess('পেইজ সফলভাবে মুছে ফেলা হয়েছে');
				fetchPages();
			} else {
				const data = await response.json();
				setError(data.error || 'পেইজ মুছতে ব্যর্থ');
			}
		} catch (error) {
			setError('সংযোগে সমস্যা হয়েছে');
		}
	};

	return (
		<div className="p-6 space-y-6">
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-3xl font-bold text-gray-900 dark:text-white">পেইজ ম্যানেজমেন্ট</h1>
					<p className="text-gray-600 dark:text-gray-400 mt-1">ডায়নামিক পেইজ তৈরি এবং পরিচালনা করুন</p>
				</div>

				{tab === 'list' ? (
					<Button onClick={setCreatePage}>
						<Plus className="h-4 w-4 mr-2" />
						নতুন পেইজ
					</Button>
				) : (
					<Button onClick={setListPage}>
						<List className="h-4 w-4 mr-2" />
						পেইজ লিস্ট
					</Button>
				)}
			</div>

			{success && (
				<Alert>
					<AlertDescription>{success}</AlertDescription>
				</Alert>
			)}
			{error && (
				<Alert variant="destructive">
					<AlertDescription>{error}</AlertDescription>
				</Alert>
			)}

			{loading ? (
				<PageLoading />
			) : tab === 'list' ? (
				<PageList
					pages={pages}
					setCreatePage={setCreatePage}
					setEditPage={setEditPage}
					onDeletePage={onDeletePage}
				/>
			) : (
				<CreatePage
					formData={formData}
					setFormData={setFormData}
					onSubmit={onSubmit}
					saving={saving}
					isUpdate={pageId > 0}
					generateSlug={generateSlug}
				/>
			)}
		</div>
	);
}
