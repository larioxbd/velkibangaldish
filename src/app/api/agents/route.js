import { getConnection } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search');
    const type = searchParams.get('type');
    
    const conn = await getConnection();
    
    let query = 'SELECT * FROM agents WHERE 1=1';
    let params = [];
    
    if (search) {
      query += ' AND (agent_id LIKE ? OR name LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }
    
    if (type && type !== 'all') {
      query += ' AND agent_type = ?';
      params.push(type);
    }
    
    query += ' ORDER BY created_at DESC';
    
    const [rows] = await conn.execute(query, params);
    
    return NextResponse.json({
      agents: rows,
      total: rows.length,
      page: 1,
      totalPages: 1
    });
  } catch (error) {
    console.error('Get agents error:', error);
    return NextResponse.json({ error: 'Failed to fetch agents' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { agent_id, agent_type, parent_agent_id, phone } = await request.json();
    
    if (!agent_id || !agent_type) {
      return NextResponse.json({ error: 'Required fields missing' }, { status: 400 });
    }
    
    const conn = await getConnection();
    
    await conn.execute(
      'INSERT INTO agents (agent_id, agent_type, parent_agent_id, phone) VALUES (?, ?, ?, ?)',
      [agent_id, agent_type, parent_agent_id || null, phone || null]
    );
    
    return NextResponse.json({ success: true, message: 'Agent created successfully' }, { status: 201 });
  } catch (error) {
    console.error('Create agent error:', error);
    if (error.code === 'ER_DUP_ENTRY') {
      return NextResponse.json({ error: 'Agent ID already exists' }, { status: 400 });
    } else {
      return NextResponse.json({ error: 'Failed to create agent' }, { status: 500 });
    }
  }
}