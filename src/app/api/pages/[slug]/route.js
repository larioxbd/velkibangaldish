import { getConnection } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET(request, { params }) {
  try {
    const conn = await getConnection();
    const [rows] = await conn.execute('SELECT * FROM pages WHERE slug = ?', [params.slug]);
    
    if (rows.length === 0) {
      return NextResponse.json({ error: 'Page not found' }, { status: 404 });
    }
    
    return NextResponse.json(rows[0]);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch page' }, { status: 500 });
  }
}

export async function POST(request, { params }) {
  try {
    const conn = await getConnection();
    const [rows] = await conn.execute('SELECT title, slug, content FROM pages WHERE id = ?', [params.slug]);
    
    if (rows.length === 0) {
      return NextResponse.json({ error: 'Page not found' }, { status: 404 });
    }
    
    return NextResponse.json(rows[0]);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch page' }, { status: 500 });
  }
}


export async function PUT(request, { params }) {
  try {
    const { title, slug, content } = await request.json();
    
    const conn = await getConnection();
    
    await conn.execute(
      'UPDATE pages SET title = ?, slug = ?, content = ? WHERE id = ?',
      [title, slug, content || '', params.slug]
    );
    
    return NextResponse.json({ success: true, message: 'Page updated successfully' });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update page' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const conn = await getConnection();
    await conn.execute('DELETE FROM pages WHERE id = ?', [params.slug]);
    return NextResponse.json({ success: true, message: 'Page deleted successfully' });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete page' }, { status: 500 });
  }
}