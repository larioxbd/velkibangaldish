import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Save, Loader as Loader2 } from 'lucide-react';

import TextEditor from '@/lib/texteditor';

export default function CreatePage({ formData, setFormData, isUpdate, onSubmit, saving, generateSlug }) {
	return (
		<form
			onSubmit={onSubmit}
			className="space-y-6"
		>
			<Card>
				<CardHeader>
					<CardTitle>{isUpdate ? 'পেইজ আপডেট করুন' : 'নতুন পেইজ যুক্ত করুন'}</CardTitle>
				</CardHeader>
				<CardContent className="space-y-4">
					<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
						<div>
							<Label htmlFor="title">পেইজ শিরোনাম *</Label>
							<Input
								id="title"
								value={formData.title}
								onChange={(e) => setFormData({ ...formData, title: e.target.value })}
								placeholder="পেইজের শিরোনাম লিখুন"
							/>
						</div>

						<div>
							<Label htmlFor="slug">URL Slug *</Label>
							<Input
								id="slug"
								value={formData.slug}
								onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
								placeholder="page-url-slug"
							/>
							<p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
								URL: /{generateSlug(formData.slug.trim())}
							</p>
						</div>

						<div className="col-span-1 md:col-span-2">
							<Label htmlFor="content">পেইজ কন্টেন্ট</Label>
							<TextEditor
								defaultValue={formData.content}
								onChange={(content) => setFormData({ ...formData, content })}
								height={600}
							/>
							<p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
								HTML ট্যাগ ব্যবহার করতে পারেন
							</p>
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
							{isUpdate ? 'আপডেট করুন' : 'পেইজ তৈরি করুন'}
						</>
					)}
				</Button>
			</div>
		</form>
	);
}
