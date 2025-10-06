import { getConnection } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const conn = await getConnection();
    const [rows] = await conn.execute('SELECT id, slug, title, created_at, updated_at FROM pages ORDER BY created_at DESC');
    return NextResponse.json(rows);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch pages' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { slug, title, content } = await request.json();
    
    if (!slug || !title) {
      return NextResponse.json({ error: 'Slug and title required' }, { status: 400 });
    }
    
    const conn = await getConnection();
    
    await conn.execute(
      'INSERT INTO pages (slug, title, content) VALUES (?, ?, ?)',
      [slug, title, content || '']
    );
    
    return NextResponse.json({ success: true, message: 'Page created successfully' }, { status: 201 });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return NextResponse.json({ error: 'Page slug already exists' }, { status: 400 });
    } else {
      return NextResponse.json({ error: 'Failed to create page' }, { status: 500 });
    }
  }
}