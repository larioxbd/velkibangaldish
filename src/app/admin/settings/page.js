'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Settings, Save, Loader as Loader2 } from 'lucide-react';

import TextEditor from '@/lib/texteditor';

import { useSystem } from '@/lib/system';

const SiteSetting = function ({ setError, setSuccess }) {
	const { settings, setSettings } = useSystem();
	const [saving, setSaving] = useState(false);

	const handleSave = async (e) => {
		e.preventDefault();
		setSaving(true);
		setError('');
		setSuccess('');
		const formElement = e.target;
		const formData = new FormData(formElement);
		formData.append('warning_text', settings.warning_text);

		try {
			const response = await fetch('/api/settings', {
				method: 'POST',
				body: formData,
			});

			if (response.ok) {
				const data = await response.json();
				['icon_logo_url', 'site_logo_url', 'app_icon_url'].forEach((key) => {
					if (formElement[key]) {
						formElement[key].value = '';
					}
				});

				setSettings({
					...settings,
					...data.imgPaths,
				});
				setSuccess('সেটিংস সফলভাবে সংরক্ষণ করা হয়েছে');
			} else {
				const data = await response.json();
				setError(data.error || 'সেটিংস সংরক্ষণ করতে ব্যর্থ');
			}
		} catch (error) {
			setError('সংযোগে সমস্যা হয়েছে');
		} finally {
			setSaving(false);
		}
	};

	const handleInputChange = (key, value) => {
		setSettings((prev) => ({
			...prev,
			[key]: value,
		}));
	};
	return (
		<form
			onSubmit={handleSave}
			className="space-y-6"
			encType="multipart/form-data"
		>
			<Card>
				<CardHeader>
					<CardTitle>মূল সেটিংস</CardTitle>
				</CardHeader>
				<CardContent className="space-y-4">
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
						<div>
							<Label htmlFor="site_name">সাইটের নাম</Label>
							<Input
								id="site_name"
								name="site_name"
								value={settings.site_name || ''}
								onChange={(e) => handleInputChange('site_name', e.target.value)}
								placeholder="আপনার সাইটের নাম লিখুন"
							/>
						</div>

						<div>
							<Label htmlFor="icon_logo_url">আইকন লোগো</Label>
							<Input
								id="icon_logo_url"
								name="icon_logo_url"
								type="file"
							/>
							<p className="text-sm text-gray-500 dark:text-gray-400 mt-1">আইকন লোগো ইমেজ প্রদান করুন</p>
						</div>

						<div>
							<Label htmlFor="site_logo_url">লোগো</Label>
							<Input
								id="site_logo_url"
								name="site_logo_url"
								type="file"
							/>
							<p className="text-sm text-gray-500 dark:text-gray-400 mt-1">লোগো ইমেজ প্রদান করুন</p>
						</div>

						<div>
							<Label htmlFor="app_icon_url">অ্যাপ আইকন</Label>
							<Input
								id="app_icon_url"
								name="app_icon_url"
								type="file"
							/>
							<p className="text-sm text-gray-500 dark:text-gray-400 mt-1">অ্যাপ আইকন ইমেজ প্রদান করুন</p>
						</div>

						<div>
							<Label htmlFor="customer_service">কাস্টমার সার্ভিস</Label>
							<Input
								id="customer_service"
								name="customer_service"
								value={settings.customer_service || ''}
								onChange={(e) => handleInputChange('customer_service', e.target.value)}
								placeholder="আপনার সাইটের কাস্টমার সার্ভিস লিখুন"
							/>
						</div>

						<div>
							<Label htmlFor="complain_number">অভিযোগ নাম্বার</Label>
							<Input
								id="complain_number"
								name="complain_number"
								value={settings.complain_number || ''}
								onChange={(e) => handleInputChange('complain_number', e.target.value)}
								placeholder="আপনার সাইটের কাস্টমার সার্ভিস লিখুন"
							/>
						</div>

						<div className="col-span-1 md:col-span-2 lg:col-span-3">
							<Label htmlFor="about_us">আমাদের সম্পর্কে টেক্সট</Label>
							<Textarea
								id="about_us"
								name="about_us"
								value={settings.about_us || ''}
								onChange={(e) => handleInputChange('about_us', e.target.value)}
								placeholder="আমাদের সম্পর্কে টেক্সট এখানে লিখুন"
								rows={6}
							/>
							<p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
								এই টেক্সট সাইটের নিচে আমাদের সম্পর্কে হিসেবে দেখানো হবে
							</p>
						</div>
						<div>
							<Label htmlFor="contact_email_address">যোগাযোগ ইমেইল এ্যাড্রেস:</Label>
							<Input
								id="contact_email_address"
								name="contact_email_address"
								value={settings.contact_email_address || ''}
								onChange={(e) => handleInputChange('contact_email_address', e.target.value)}
								placeholder="আপনার সাইটের যোগাযোগ ইমেইল এ্যাড্রেস লিখুন"
							/>
						</div>

						<div className="col-span-1 md:col-span-2">
							<Label htmlFor="copy_right">কপি রাইট</Label>
							<Input
								id="copy_right"
								name="copy_right"
								value={settings.copy_right || ''}
								onChange={(e) => handleInputChange('copy_right', e.target.value)}
								placeholder="আপনার সাইটের কপি রাইট লিখুন"
							/>
						</div>
					</div>
				</CardContent>
			</Card>

			<Card>
				<CardHeader>
					<CardTitle>বিজ্ঞপ্তি সেটিংস</CardTitle>
				</CardHeader>
				<CardContent>
					<div>
						<Label htmlFor="notice_text">বিজ্ঞপ্তি টেক্সট</Label>
						<Textarea
							id="notice_text"
							name="notice_text"
							value={settings.notice_text || ''}
							onChange={(e) => handleInputChange('notice_text', e.target.value)}
							placeholder="গুরুত্বপূর্ণ বিজ্ঞপ্তি এখানে লিখুন"
							rows={6}
						/>
						<p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
							এই টেক্সট সাইটের উপরে স্ক্রলিং বার হিসেবে দেখানো হবে
						</p>
					</div>
				</CardContent>
			</Card>

			<Card>
				<CardHeader>
					<CardTitle>ডিসক্লেইমার এবং শতর্কতা সেটিংস</CardTitle>
				</CardHeader>
				<CardContent>
					<div className="col-span-1 md:col-span-2 lg:col-span-3 mb-8">
						<Label htmlFor="disclaimer_text">ডিসক্লেইমার টেক্সট</Label>
						<Textarea
							id="disclaimer_text"
							name="disclaimer_text"
							value={settings.disclaimer_text || ''}
							onChange={(e) => handleInputChange('disclaimer_text', e.target.value)}
							placeholder="ডিসক্লেইমার টেক্সট এখানে লিখুন"
							rows={6}
						/>
						<p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
							এই টেক্সট সাইটের নিচে ডিসক্লেইমার হিসেবে দেখানো হবে
						</p>
					</div>

					<div className='mb-4'>
						<Label htmlFor="warning_title">শতর্কতা সার্ভিস</Label>
						<Input
							id="warning_title"
							name="warning_title"
							value={settings.warning_title || ''}
							onChange={(e) => handleInputChange('warning_title', e.target.value)}
							placeholder="আপনার সাইটের শতর্কতার শিরোনাম লিখুন"
						/>
					</div>
					<div>
						<Label htmlFor="warning_text">শতর্কতা টেক্সট</Label>
						<TextEditor
							id="warning_text"
							defaultValue={settings.warning_text}
							onChange={(value) => handleInputChange('warning_text', value)}
							height={400}
						/>
						<p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
							এই টেক্সট সাইটের উপরে শতর্কতা হিসেবে দেখানো হবে
						</p>
					</div>
				</CardContent>
			</Card>

			<Card>
				<CardHeader>
					<CardTitle>প্রিভিউ</CardTitle>
				</CardHeader>
				<CardContent className="space-y-4">
					<div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-800">
						<h3 className="font-medium text-gray-900 dark:text-white mb-2">সাইটের নাম প্রিভিউ:</h3>
						<div className="flex items-center space-x-3">
							<div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
								<span className="text-white font-bold text-sm">BA</span>
							</div>
							<span className="text-xl font-bold text-gray-900 dark:text-white">
								{settings.site_name || 'বাংলা এডমিন সিস্টেম'}
							</span>
						</div>
					</div>

					{settings.notice_text && (
						<div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg bg-blue-50 dark:bg-blue-900/20">
							<h3 className="font-medium text-gray-900 dark:text-white mb-2">বিজ্ঞপ্তি প্রিভিউ:</h3>
							<div className="bg-blue-600 text-white px-4 py-2 rounded overflow-hidden">
								<div className="whitespace-nowrap animate-pulse">{settings.notice_text}</div>
							</div>
						</div>
					)}
				</CardContent>
			</Card>

			<div className="flex justify-end">
				<Button
					type="submit"
					disabled={saving}
					size="lg"
				>
					{saving ? (
						<>
							<Loader2 className="mr-2 h-4 w-4 animate-spin" />
							সংরক্ষণ হচ্ছে...
						</>
					) : (
						<>
							<Save className="mr-2 h-4 w-4" />
							পরিবর্তন সংরক্ষণ করুন
						</>
					)}
				</Button>
			</div>
		</form>
	);
};

const ChangePassword = function ({ setError, setSuccess }) {
	const { user } = useSystem();
	const [saving, setSaving] = useState(false);
	const [formData, setFormData] = useState({
		user_id: '',
		user_name: '',
		old_password: '',
		new_password: '',
	});

	useEffect(() => {
		if (user) {
			setFormData({ ...formData, user_id: user.id, user_name: user.username });
		}
	}, [user]);

	const handleSave = async (e) => {
		e.preventDefault();
		setSaving(true);
		setError('');
		setSuccess('');

		const data = { ...formData };
		if (user.username === data.user_name) {
			data.user_name = null;
		}

		try {
			const response = await fetch('/api/auth/change', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(formData),
			});

			if (response.ok) {
				setFormData({
					...formData,
					old_password: '',
					new_password: '',
				});
				setSuccess('পাসওয়ার্ড পরিবর্তন সফলভাবে সংরক্ষণ করা হয়েছে');
			} else {
				const data = await response.json();
				setError(data.error || 'পাসওয়ার্ড পরিবর্তন সংরক্ষণ করতে ব্যর্থ');
			}
		} catch (error) {
			setError('সংযোগে সমস্যা হয়েছে');
		} finally {
			setSaving(false);
		}
	};

	return (
		<form
			onSubmit={handleSave}
			className="space-y-6"
		>
			<Card>
				<CardHeader>
					<CardTitle>পাসওয়ার্ড পরিবর্তন করুন</CardTitle>
				</CardHeader>
				<CardContent className="space-y-4">
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
						<div>
							<Label htmlFor="user_name">ব্যবহারকারীর নাম</Label>
							<Input
								id="user_name"
								value={formData.user_name}
								onChange={(e) => setFormData({ ...formData, user_name: e.target.value })}
								placeholder="আপনার পুরাতন পাসওয়ার্ড লিখুন"
							/>
						</div>

						<div>
							<Label htmlFor="old_password">পুরাতন পাসওয়ার্ড</Label>
							<Input
								id="old_password"
								value={formData.old_password}
								onChange={(e) => setFormData({ ...formData, old_password: e.target.value })}
								placeholder="আপনার পুরাতন পাসওয়ার্ড লিখুন"
							/>
						</div>

						<div>
							<Label htmlFor="new_password">নতুন পাসওয়ার্ড</Label>
							<Input
								id="new_password"
								value={formData.new_password}
								onChange={(e) => setFormData({ ...formData, new_password: e.target.value })}
								placeholder="আপনার নতুন পাসওয়ার্ড লিখুন"
							/>
						</div>
					</div>
				</CardContent>
			</Card>

			<div className="flex justify-end mb-4">
				<Button
					type="submit"
					disabled={saving}
					size="lg"
				>
					{saving ? (
						<>
							<Loader2 className="mr-2 h-4 w-4 animate-spin" />
							সংরক্ষণ হচ্ছে...
						</>
					) : (
						<>
							<Save className="mr-2 h-4 w-4" />
							পরিবর্তন সংরক্ষণ করুন
						</>
					)}
				</Button>
			</div>
		</form>
	);
};

export default function AdminSettings() {
	const { loading } = useSystem();
	const [error, setError] = useState('');
	const [success, setSuccess] = useState('');

	if (loading) {
		return (
			<div className="p-6">
				<div className="animate-pulse space-y-6">
					<div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/3"></div>
					<div className="space-y-4">
						<div className="h-32 bg-gray-200 dark:bg-gray-700 rounded"></div>
						<div className="h-32 bg-gray-200 dark:bg-gray-700 rounded"></div>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className="p-6 space-y-6">
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-3xl font-bold text-gray-900 dark:text-white">সাইট সেটিংস</h1>
					<p className="text-gray-600 dark:text-gray-400 mt-1">আপনার সাইটের প্রধান সেটিংস পরিবর্তন করুন</p>
				</div>

				<div className="flex items-center space-x-2">
					<Settings className="h-6 w-6 text-gray-400" />
				</div>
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

			<ChangePassword
				setError={setError}
				setSuccess={setSuccess}
			/>
			<SiteSetting
				setError={setError}
				setSuccess={setSuccess}
			/>
		</div>
	);
}
