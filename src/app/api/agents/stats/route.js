import { getConnection } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
	try {
		const conn = await getConnection();

		// Get counts by agent type
		const [typeCounts] = await conn.execute(`
      SELECT 
        agent_type,
        COUNT(*) as count
      FROM agents WHERE agent_type != "সাব এডমিন"
      GROUP BY agent_type
    `);

		// Get total complaints
		const [complaintsTotal] = await conn.execute(`SELECT SUM(complain_count) as total_complaints FROM agents WHERE agent_type = "মাস্টার এজেন্ট"`);

		// Get total agents
		const [totalAgents] = await conn.execute(`SELECT COUNT(*) as total FROM agents WHERE agent_type != "সাব এডমিন" `);

		const stats = {
			totalAgents: totalAgents[0].total,
			totalComplaints: complaintsTotal[0].total_complaints || 0,
			byType: {},
		};

		typeCounts.forEach((row) => {
			stats.byType[row.agent_type] = row.count;
		});

		return NextResponse.json(stats);
	} catch (error) {
		console.error('Stats error:', error);
		return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 });
	}
}
