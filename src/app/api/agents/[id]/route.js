import { getConnection } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET(request, { params }) {
	try {
		const conn = await getConnection();
		const [rows] = await conn.execute('SELECT * FROM agents WHERE agent_id = ?', [params.id]);

		if (rows.length === 0) {
			return NextResponse.json({ error: 'Agent not found' }, { status: 404 });
		}

		return NextResponse.json(rows[0]);
	} catch (error) {
		return NextResponse.json({ error: 'Failed to fetch agent' }, { status: 500 });
	}
}

export async function PUT(request, { params }) {
	try {
		const { agent_type, parent_agent_id, phone, complain_count } = await request.json();

		const conn = await getConnection();

		await conn.execute('UPDATE agents SET agent_type = ?, parent_agent_id = ?, phone = ?, complain_count = ? WHERE agent_id = ?', [
			agent_type,
			parent_agent_id || null,
			phone || null,
			complain_count || 0,
			params.id,
		]);

		return NextResponse.json({ success: true, message: 'Agent updated successfully' });
	} catch (error) {
		console.error('Update agent error:', error);
		return NextResponse.json({ error: 'Failed to update agent' }, { status: 500 });
	}
}

export async function DELETE(request, { params }) {
	try {
		const conn = await getConnection();

		// Check if agent has children
		const [children] = await conn.execute('SELECT COUNT(*) as count FROM agents WHERE parent_agent_id = ?', [params.id]);

		if (children[0].count > 0) {
			return NextResponse.json({ error: 'Cannot delete agent with sub-agents' }, { status: 400 });
		}

		await conn.execute('DELETE FROM agents WHERE agent_id = ?', [params.id]);
		return NextResponse.json({ success: true, message: 'Agent deleted successfully' });
	} catch (error) {
		return NextResponse.json({ error: 'Failed to delete agent' }, { status: 500 });
	}
}
