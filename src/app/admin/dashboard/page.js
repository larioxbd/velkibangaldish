'use client';

import { useState, useEffect } from 'react';
import DashboardStats from '@/components/DashboardStats';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Users, TriangleAlert as AlertTriangle, TrendingUp, Clock, Eye, Search } from 'lucide-react';

import { useSystem } from '@/lib/system';

export default function AdminDashboard() {
	const { loading, setLoading } = useSystem();
	const [recentAgents, setRecentAgents] = useState([]);
	const [recentComplaints, setRecentComplaints] = useState([]);

	useEffect(() => {
		fetchDashboardData();
		// Auto-refresh every 60 seconds
		const interval = setInterval(fetchDashboardData, 60000);
		return () => clearInterval(interval);
	}, []);

	const fetchDashboardData = async () => {
		try {
			// Fetch recent agents
			const agentsResponse = await fetch('/api/agents?limit=5');
			if (agentsResponse.ok) {
				const agentsData = await agentsResponse.json();
				setRecentAgents(agentsData.agents);
			}

			// Fetch agents with complaints for recent activity
			const complaintsResponse = await fetch('/api/agents?limit=10');
			if (complaintsResponse.ok) {
				const complaintsData = await complaintsResponse.json();
				setRecentComplaints(
					complaintsData.agents
						.filter((agent) => agent.complain_count > 0)
						.sort((a, b) => b.complain_count - a.complain_count)
						.slice(0, 5)
				);
			}
		} catch (error) {
			console.error('Error fetching dashboard data:', error);
		} finally {
			setLoading(false);
		}
	};

	const getTypeColor = (type) => {
		switch (type) {
			case 'সাব এডমিন':
				return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
			case 'সুপার এজেন্ট':
				return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
			case 'মাস্টার এজেন্ট':
				return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
			case 'এজেন্ট':
				return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
			default:
				return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
		}
	};

	return (
		<div className="p-6 space-y-6">
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-3xl font-bold text-gray-900 dark:text-white">ড্যাশবোর্ড</h1>
					<p className="text-gray-600 dark:text-gray-400 mt-1">সিস্টেমের সার্বিক অবস্থা দেখুন</p>
				</div>
				<Button
					onClick={fetchDashboardData}
					variant="outline"
				>
					<TrendingUp className="h-4 w-4 mr-2" />
					রিফ্রেশ
				</Button>
			</div>

			<DashboardStats />

			<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
				<Card>
					<CardHeader className="flex flex-row items-center justify-between">
						<CardTitle className="flex items-center space-x-2">
							<Users className="h-5 w-5" />
							<span>সাম্প্রতিক এজেন্ট</span>
						</CardTitle>
						<Button
							variant="ghost"
							size="sm"
						>
							<Eye className="h-4 w-4" />
						</Button>
					</CardHeader>
					<CardContent>
						{loading ? (
							<div className="space-y-3">
								{[1, 2, 3].map((i) => (
									<div
										key={i}
										className="animate-pulse"
									>
										<div className="h-12 bg-gray-200 dark:bg-gray-700 rounded"></div>
									</div>
								))}
							</div>
						) : recentAgents.length > 0 ? (
							<div className="space-y-3">
								{recentAgents.map((agent) => (
									<div
										key={agent.agent_id}
										className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
									>
										<div className="space-y-1">
											<p className="font-medium text-gray-900 dark:text-white">{agent.name}</p>
											<p className="text-sm text-gray-500 dark:text-gray-400">
												#{agent.agent_id}
											</p>
										</div>
										<div className="text-right space-y-1">
											<Badge className={getTypeColor(agent.agent_type)}>{agent.agent_type}</Badge>
											<p className="text-xs text-gray-500 dark:text-gray-400 flex items-center">
												<Clock className="h-3 w-3 mr-1" />
												{new Date(agent.created_at).toLocaleDateString('bn-BD')}
											</p>
										</div>
									</div>
								))}
							</div>
						) : (
							<div className="text-center py-8 text-gray-500 dark:text-gray-400">
								<Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
								<p>কোনো সাম্প্রতিক এজেন্ট নেই</p>
							</div>
						)}
					</CardContent>
				</Card>

				<Card>
					<CardHeader className="flex flex-row items-center justify-between">
						<CardTitle className="flex items-center space-x-2">
							<AlertTriangle className="h-5 w-5" />
							<span>বেশি অভিযোগ</span>
						</CardTitle>
						<Button
							variant="ghost"
							size="sm"
						>
							<Search className="h-4 w-4" />
						</Button>
					</CardHeader>
					<CardContent>
						{loading ? (
							<div className="space-y-3">
								{[1, 2, 3].map((i) => (
									<div
										key={i}
										className="animate-pulse"
									>
										<div className="h-12 bg-gray-200 dark:bg-gray-700 rounded"></div>
									</div>
								))}
							</div>
						) : recentComplaints.length > 0 ? (
							<div className="space-y-3">
								{recentComplaints.map((agent) => (
									<div
										key={agent.agent_id}
										className="flex items-center justify-between p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg border border-orange-200 dark:border-orange-800"
									>
										<div className="space-y-1">
											<p className="font-medium text-gray-900 dark:text-white">{agent.name}</p>
											<p className="text-sm text-gray-500 dark:text-gray-400">
												#{agent.agent_id}
											</p>
										</div>
										<div className="text-right space-y-1">
											<Badge variant="destructive">{agent.complain_count} অভিযোগ</Badge>
											<Badge className={getTypeColor(agent.agent_type)}>{agent.agent_type}</Badge>
										</div>
									</div>
								))}
							</div>
						) : (
							<div className="text-center py-8 text-gray-500 dark:text-gray-400">
								<AlertTriangle className="h-12 w-12 mx-auto mb-4 opacity-50" />
								<p>কোনো অভিযোগ নেই</p>
							</div>
						)}
					</CardContent>
				</Card>
			</div>

			<Card>
				<CardHeader>
					<CardTitle>দ্রুত অ্যাকশন</CardTitle>
				</CardHeader>
				<CardContent>
					<div className="grid grid-cols-1 md:grid-cols-4 gap-4">
						<Button
							variant="outline"
							className="h-auto p-4 flex-col space-y-2"
						>
							<Users className="h-6 w-6" />
							<span>নতুন এজেন্ট</span>
						</Button>
						<Button
							variant="outline"
							className="h-auto p-4 flex-col space-y-2"
						>
							<Search className="h-6 w-6" />
							<span>এজেন্ট খুঁজুন</span>
						</Button>
						<Button
							variant="outline"
							className="h-auto p-4 flex-col space-y-2"
						>
							<AlertTriangle className="h-6 w-6" />
							<span>অভিযোগ দেখুন</span>
						</Button>
						<Button
							variant="outline"
							className="h-auto p-4 flex-col space-y-2"
						>
							<TrendingUp className="h-6 w-6" />
							<span>রিপোর্ট</span>
						</Button>
					</div>
				</CardContent>
			</Card>
		</div>
	);
}
