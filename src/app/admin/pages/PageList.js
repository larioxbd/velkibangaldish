import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, Edit, Trash2, FileText, Eye } from 'lucide-react';

export default function PageList({ pages, onDeletePage, setCreatePage, setEditPage }) {
	if (pages.length === 0)
		return (
			<Card>
				<CardContent className="p-8 text-center">
					<FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
					<h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">কোনো পেইজ নেই</h3>
					<p className="text-gray-500 dark:text-gray-400 mb-4">আপনার প্রথম ডায়নামিক পেইজ তৈরি করুন</p>
					<Button onClick={setCreatePage}>
						<Plus className="h-4 w-4 mr-2" />
						পেইজ তৈরি করুন
					</Button>
				</CardContent>
			</Card>
		);

	return (
		<div className="space-y-4">
			{pages.map((page) => (
				<Card
					key={page.slug}
					className="hover:shadow-md transition-shadow"
				>
					<CardContent className="p-6">
						<div className="flex items-start justify-between">
							<div className="space-y-2 flex-1">
								<div className="flex items-center space-x-3">
									<h3 className="text-lg font-semibold text-gray-900 dark:text-white">
										{page.title}
									</h3>
									<Badge variant="secondary">/{page.slug}</Badge>
								</div>

								<div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
									<p>
										<span className="font-medium">তৈরি:</span>{' '}
										{new Date(page.created_at).toLocaleDateString('bn-BD')}
									</p>
									{page.updated_at !== page.created_at && (
										<p>
											<span className="font-medium">আপডেট:</span>{' '}
											{new Date(page.updated_at).toLocaleDateString('bn-BD')}
										</p>
									)}
								</div>
							</div>

							<div className="flex items-center space-x-2 ml-4">
								<Button
									variant="ghost"
									size="sm"
									onClick={() => window.open(`/${page.slug}`, '_blank')}
								>
									<Eye className="h-4 w-4" />
								</Button>
								<Button
									variant="ghost"
									size="sm"
									onClick={() => setEditPage(page.id)}
								>
									<Edit className="h-4 w-4" />
								</Button>
								<Button
									variant="ghost"
									size="sm"
									onClick={() => onDeletePage(page.id)}
									className="text-red-600 hover:text-red-700"
								>
									<Trash2 className="h-4 w-4" />
								</Button>
							</div>
						</div>
					</CardContent>
				</Card>
			))}
		</div>
	);
}
