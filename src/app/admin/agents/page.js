'use client';

import { useState, useEffect } from 'react';
import AgentCardAdmin from '@/components/AgentCardAdmin';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Plus, Search, Filter, Edit, Trash2, Users, Loader as Loader2 } from 'lucide-react';

import { useSystem } from '@/lib/system';

export default function AdminAgents() {
	const { loading, setLoading } = useSystem();
	const agentTypes = ['সাব এডমিন', 'সুপার এজেন্ট', 'মাস্টার এজেন্ট'];
	const [agents, setAgents] = useState([]);
	const [filteredAgents, setFilteredAgents] = useState([]);
	const [searchTerm, setSearchTerm] = useState('');
	const [typeFilter, setTypeFilter] = useState('all');
	const [showAddDialog, setShowAddDialog] = useState(false);
	const [showEditDialog, setShowEditDialog] = useState(false);
	const [selectedAgent, setSelectedAgent] = useState(null);
	const [parentAgents, setParentAgents] = useState([]);
	const [formData, setFormData] = useState({
		agent_id: '',
		agent_type: '',
		parent_agent_id: '',
		phone: '',
		complain_count: 0,
	});
	const [error, setError] = useState('');
	const [success, setSuccess] = useState('');
	const [submitting, setSubmitting] = useState(false);

	useEffect(() => {
		fetchAgents();
	}, []);

	useEffect(() => {
		const parentType = agentTypes.indexOf(formData.agent_type);
		if (parentType > 0) {
			const parentAgent = agentTypes[parentType - 1];
			setParentAgents(
				agents.filter(
					(agent) =>
						agent.agent_type === parentAgent &&
						(!selectedAgent || agent.agent_id !== selectedAgent.agent_id)
				)
			);
		} else {
			setParentAgents([]);
		}
	}, [formData]);

	useEffect(
		function filterAgents() {
			let filtered = agents;

			if (searchTerm) {
				filtered = filtered.filter((agent) => agent.agent_id.toLowerCase().includes(searchTerm.toLowerCase()));
			}

			if (typeFilter && typeFilter !== 'all') {
				filtered = filtered.filter((agent) => agent.agent_type === typeFilter);
			}

			setFilteredAgents(filtered);
		},
		[agents, searchTerm, typeFilter]
	);

	const fetchAgents = async () => {
		try {
			const response = await fetch('/api/agents?limit=1000');
			if (response.ok) {
				const data = await response.json();
				setAgents(data.agents);
			}
		} catch (error) {
			console.error('Error fetching agents:', error);
		} finally {
			setLoading(false);
		}
	};

	const handleAddAgent = async (e) => {
		e.preventDefault();
		setSubmitting(true);
		setError('');

		try {
			const response = await fetch('/api/agents', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(formData),
			});

			if (response.ok) {
				setSuccess('এজেন্ট সফলভাবে যোগ করা হয়েছে');
				setShowAddDialog(false);
				resetForm();
				fetchAgents();
			} else {
				const data = await response.json();
				setError(data.error || 'এজেন্ট যোগ করতে ব্যর্থ');
			}
		} catch (error) {
			setError('সংযোগে সমস্যা হয়েছে');
		} finally {
			setSubmitting(false);
		}
	};

	const handleEditAgent = async (e) => {
		e.preventDefault();
		setSubmitting(true);
		setError('');

		try {
			const response = await fetch(`/api/agents/${selectedAgent.agent_id}`, {
				method: 'PUT',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(formData),
			});

			if (response.ok) {
				setSuccess('এজেন্ট সফলভাবে আপডেট করা হয়েছে');
				setShowEditDialog(false);
				resetForm();
				fetchAgents();
			} else {
				const data = await response.json();
				setError(data.error || 'এজেন্ট আপডেট করতে ব্যর্থ');
			}
		} catch (error) {
			setError('সংযোগে সমস্যা হয়েছে');
		} finally {
			setSubmitting(false);
		}
	};

	const handleDeleteAgent = async (agentId) => {
		if (!confirm('আপনি কি নিশ্চিত যে এই এজেন্টকে মুছে ফেলতে চান?')) return;

		try {
			const response = await fetch(`/api/agents/${agentId}`, {
				method: 'DELETE',
			});

			if (response.ok) {
				setSuccess('এজেন্ট সফলভাবে মুছে ফেলা হয়েছে');
				fetchAgents();
			} else {
				const data = await response.json();
				setError(data.error || 'এজেন্ট মুছতে ব্যর্থ');
			}
		} catch (error) {
			setError('সংযোগে সমস্যা হয়েছে');
		}
	};

	const resetForm = () => {
		setFormData({
			agent_id: '',
			name: '',
			agent_type: '',
			parent_agent_id: '',
			app: '',
			phone: '',
			complain_count: 0,
		});
		setSelectedAgent(null);
	};

	const openEditDialog = (agent) => {
		setSelectedAgent(agent);
		setFormData({
			agent_id: agent.agent_id,
			agent_type: agent.agent_type,
			parent_agent_id: agent.parent_agent_id || '',
			phone: agent.phone || '',
			complain_count: agent.complain_count || 0,
		});
		setShowEditDialog(true);
	};

	return (
		<div className="p-6 space-y-6">
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-3xl font-bold text-gray-900 dark:text-white">এজেন্ট ম্যানেজমেন্ট</h1>
					<p className="text-gray-600 dark:text-gray-400 mt-1">
						সকল এজেন্ট দেখুন, যোগ করুন এবং পরিচালনা করুন
					</p>
				</div>

				<Dialog
					open={showAddDialog}
					onOpenChange={setShowAddDialog}
				>
					<DialogTrigger asChild>
						<Button onClick={resetForm}>
							<Plus className="h-4 w-4 mr-2" />
							নতুন এজেন্ট
						</Button>
					</DialogTrigger>
					<DialogContent className="max-w-md">
						<DialogHeader>
							<DialogTitle>নতুন এজেন্ট যোগ করুন</DialogTitle>
						</DialogHeader>
						<form
							onSubmit={handleAddAgent}
							className="space-y-4"
						>
							{error && (
								<Alert variant="destructive">
									<AlertDescription>{error}</AlertDescription>
								</Alert>
							)}

							<div className="grid grid-cols-2 gap-4">
								<div>
									<Label>এজেন্ট টাইপ *</Label>
									<Select
										value={formData.agent_type}
										onValueChange={(value) => setFormData({ ...formData, agent_type: value })}
									>
										<SelectTrigger>
											<SelectValue placeholder="টাইপ নির্বাচন করুন" />
										</SelectTrigger>
										<SelectContent>
											{agentTypes.map((type) => (
												<SelectItem
													key={type}
													value={type}
												>
													{type}
												</SelectItem>
											))}
										</SelectContent>
									</Select>
								</div>
								<div>
									<Label>প্যারেন্ট এজেন্ট</Label>
									<Select
										value={formData.parent_agent_id}
										onValueChange={(value) => setFormData({ ...formData, parent_agent_id: value })}
									>
										<SelectTrigger>
											<SelectValue placeholder="প্যারেন্ট নির্বাচন করুন" />
										</SelectTrigger>
										<SelectContent>
											<SelectItem value={null}>কোনো প্যারেন্ট নেই</SelectItem>
											{parentAgents.map((agent) => (
												<SelectItem
													key={agent.id}
													value={agent.id.toString()}
												>
													#{agent.agent_id}
												</SelectItem>
											))}
										</SelectContent>
									</Select>
								</div>
							</div>

							<div>
								<Label>এজেন্ট আইডি *</Label>
								<Input
									required
									value={formData.agent_id}
									onChange={(e) => setFormData({ ...formData, agent_id: e.target.value })}
								/>
							</div>

							<div>
								<Label>ফোন</Label>
								<Input
									value={formData.phone}
									onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
								/>
							</div>

							<div className="flex justify-end space-x-2 pt-4">
								<Button
									type="button"
									variant="outline"
									onClick={() => setShowAddDialog(false)}
								>
									বাতিল
								</Button>
								<Button
									type="submit"
									disabled={submitting}
								>
									{submitting ? (
										<>
											<Loader2 className="mr-2 h-4 w-4 animate-spin" />
											যোগ করা হচ্ছে...
										</>
									) : (
										'যোগ করুন'
									)}
								</Button>
							</div>
						</form>
					</DialogContent>
				</Dialog>
			</div>

			{success && (
				<Alert>
					<AlertDescription>{success}</AlertDescription>
				</Alert>
			)}
			{error && !showAddDialog && !showEditDialog && (
				<Alert variant="destructive">
					<AlertDescription>{error}</AlertDescription>
				</Alert>
			)}

			<Card>
				<CardHeader>
					<CardTitle className="flex items-center space-x-2">
						<Filter className="h-5 w-5" />
						<span>ফিল্টার এবং অনুসন্ধান</span>
					</CardTitle>
				</CardHeader>
				<CardContent>
					<div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
						<div className="flex-1">
							<div className="relative">
								<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
								<Input
									placeholder="এজেন্ট আইডি দিয়ে খুঁজুন..."
									className="pl-10"
									value={searchTerm}
									onChange={(e) => setSearchTerm(e.target.value)}
								/>
							</div>
						</div>

						<Select
							value={typeFilter}
							onValueChange={setTypeFilter}
						>
							<SelectTrigger className="w-full md:w-48">
								<SelectValue placeholder="এজেন্ট টাইপ" />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="all">সকল এজেন্ট</SelectItem>
								{agentTypes.map((type) => (
									<SelectItem
										key={type}
										value={type}
									>
										{type}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					</div>

					<div className="mt-4 flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
						<span>মোট: {agents.length} এজেন্ট</span>
						<span>•</span>
						<span>ফিল্টার্ড: {filteredAgents.length} এজেন্ট</span>
					</div>
				</CardContent>
			</Card>

			{loading ? (
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
					{[1, 2, 3, 4, 5, 6].map((i) => (
						<Card
							key={i}
							className="animate-pulse"
						>
							<CardContent className="p-6">
								<div className="space-y-4">
									<div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
									<div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
									<div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
								</div>
							</CardContent>
						</Card>
					))}
				</div>
			) : filteredAgents.length > 0 ? (
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
					{filteredAgents.map((agent, index) => (
						<div
							key={index}
							className="relative group"
						>
							<AgentCardAdmin agent={agent} />
							<div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex space-x-1">
								<Button
									size="sm"
									variant="secondary"
									onClick={() => openEditDialog(agent)}
								>
									<Edit className="h-3 w-3" />
								</Button>
								<Button
									size="sm"
									variant="destructive"
									onClick={() => handleDeleteAgent(agent.agent_id)}
								>
									<Trash2 className="h-3 w-3" />
								</Button>
							</div>
						</div>
					))}
				</div>
			) : (
				<Card>
					<CardContent className="p-8 text-center">
						<Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
						<h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
							কোনো এজেন্ট পাওয়া যায়নি
						</h3>
						<p className="text-gray-500 dark:text-gray-400">
							অনুসন্ধান বা ফিল্টার পরিবর্তন করে আবার চেষ্টা করুন
						</p>
					</CardContent>
				</Card>
			)}

			<Dialog
				open={showEditDialog}
				onOpenChange={setShowEditDialog}
			>
				<DialogContent className="max-w-md">
					<DialogHeader>
						<DialogTitle>এজেন্ট সম্পাদনা করুন</DialogTitle>
					</DialogHeader>
					<form
						onSubmit={handleEditAgent}
						className="space-y-4"
					>
						{error && (
							<Alert variant="destructive">
								<AlertDescription>{error}</AlertDescription>
							</Alert>
						)}

						<div className="grid grid-cols-2 gap-4">
							<div>
								<Label>এজেন্ট টাইপ *</Label>
								<Select
									value={formData.agent_type}
									onValueChange={(value) => setFormData({ ...formData, agent_type: value })}
								>
									<SelectTrigger>
										<SelectValue />
									</SelectTrigger>
									<SelectContent>
										{agentTypes.map((type) => (
											<SelectItem
												key={type}
												value={type}
											>
												{type}
											</SelectItem>
										))}
									</SelectContent>
								</Select>
							</div>
							<div>
								<Label>অভিযোগ সংখ্যা</Label>
								<Input
									type="number"
									min="0"
									value={formData.complain_count}
									onChange={(e) =>
										setFormData({ ...formData, complain_count: parseInt(e.target.value) || 0 })
									}
								/>
							</div>
						</div>

						<div>
							<Label>প্যারেন্ট এজেন্ট</Label>
							<Select
								value={formData.parent_agent_id}
								onValueChange={(value) => setFormData({ ...formData, parent_agent_id: value })}
							>
								<SelectTrigger>
									<SelectValue placeholder="প্যারেন্ট নির্বাচন করুন" />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value={null}>কোনো প্যারেন্ট নেই</SelectItem>
									{parentAgents.map((agent) => (
										<SelectItem
											key={agent.id}
											value={agent.id.toString()}
										>
											#{agent.agent_id}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
						</div>

						<div>
							<Label>এজেন্ট আইডি</Label>
							<Input
								disabled
								value={formData.agent_id}
							/>
						</div>
						<div>
							<Label>ফোন</Label>
							<Input
								value={formData.phone}
								onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
							/>
						</div>

						<div className="flex justify-end space-x-2 pt-4">
							<Button
								type="button"
								variant="outline"
								onClick={() => setShowEditDialog(false)}
							>
								বাতিল
							</Button>
							<Button
								type="submit"
								disabled={submitting}
							>
								{submitting ? (
									<>
										<Loader2 className="mr-2 h-4 w-4 animate-spin" />
										আপডেট হচ্ছে...
									</>
								) : (
									'আপডেট করুন'
								)}
							</Button>
						</div>
					</form>
				</DialogContent>
			</Dialog>
		</div>
	);
}
