import { Card, CardContent } from '@/components/ui/card';

export default function PageLoading() {
	return (
		<div className="space-y-4">
			{Array.from({ length: 3 }, (_, index) => (
				<Card
					key={index}
					className="animate-pulse"
				>
					<CardContent className="p-6">
						<div className="space-y-4">
							<div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-1/3"></div>
							<div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-2/3"></div>
							<div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
						</div>
					</CardContent>
				</Card>
			))}
		</div>
	);
}
