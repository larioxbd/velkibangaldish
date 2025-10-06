'use client';

import { useState, useEffect } from 'react';

import Header from './components/Header';
import SearchBarComponent from './components/SearchBarComponent';
import AgentsTabel from './components/AgentsTabel';
import FooterElement from './components/FooterElement';
import { useSystem } from '@/lib/system';

import './style.css';

const buildTree = function (data) {
	const admin = {};
	const super_agent = {};
	data.forEach(function (item) {
		const { id, agent_id, agent_type, parent_agent_id, phone } = item;
		if (agent_type == 'সাব এডমিন') {
			if (!admin[id]) admin[id] = agent_id;
		} else if (parent_agent_id) {
			if (agent_type == 'সুপার এজেন্ট') {
				if (!super_agent[id]) super_agent[id] = { list: [] };
				Object.assign(super_agent[id], { agent_id, parent_agent_id });
			} else if (agent_type == 'মাস্টার এজেন্ট') {
				super_agent[parent_agent_id] = super_agent[parent_agent_id] || { list: [] };
				super_agent[parent_agent_id].list.push({ id, agent_id, agent_type, phone });
			}
		}
	});

	return Object.values(super_agent).map((item) => {
		item.parent_agent_id = admin[item.parent_agent_id];
		item.total = item.list.length;
		return item;
	});
};

export default function Home() {
	const { setLoading, settings } = useSystem();
	const [agents, setAgents] = useState([]);
	const [filteredAgents, setFilteredAgents] = useState([]);
	const [searchTerm, setSearchTerm] = useState('');
	const [typeFilter, setTypeFilter] = useState('all');

	useEffect(() => {
		(async () => {
			try {
				const response = await fetch('/api/agents');
				if (response.ok) {
					const data = await response.json();
					setAgents(buildTree(data.agents || []));
				}
			} catch (error) {
				console.error('Error fetching agents:', error);
			} finally {
				setLoading(false);
			}
		})();
	}, []);

	useEffect(() => {
		const filtered = agents
			.map(({ list, ...item }) => {
				if (searchTerm) {
					list = list.filter((agent) => agent.agent_id.toLowerCase().includes(searchTerm.toLowerCase()));
				}

				if (typeFilter && typeFilter !== 'all') {
					list = list.filter((agent) => agent.agent_type === typeFilter);
				}
				if (list.length === 0) {
					return null;
				}

				return { ...item, list };
			})
			.filter(Boolean);
		setFilteredAgents(filtered);
	}, [agents, searchTerm, typeFilter]);

	const onSearch = function (e) {
		e.preventDefault();
		const formEl = e.target;
		setSearchTerm(formEl.agentID.value || '');
		setTypeFilter(formEl.agentType.value || 'all');
	};

	return (
		<>
			<Header />
			<SearchBarComponent onSearch={onSearch} />
			{filteredAgents.length > 0 ? (
				filteredAgents.map((agent, index) => (
					<AgentsTabel
						key={index}
						{...agent}
					/>
				))
			) : (
				<div className='not_found'>
					<h3>
						কোনো এজেন্ট পাওয়া যায়নি
					</h3>
					<p>
						অনুসন্ধান বা ফিল্টার পরিবর্তন করে আবার চেষ্টা করুন
					</p>
				</div>
			)}

			{settings.disclaimer_text && (
				<div className="disclaimer">
					<strong>Disclaimer:</strong> {settings.disclaimer_text}
				</div>
			)}

			{settings.warning_title && (
				<div className="warning_text">
					<h3>{settings.warning_title}</h3>
					<div dangerouslySetInnerHTML={{ __html: settings.warning_text || '' }}></div>
				</div>
			)}

			<FooterElement />
		</>
	);
}
