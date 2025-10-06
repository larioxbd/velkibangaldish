import bcrypt from 'bcryptjs';
import { getConnection } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function POST(request) {
	try {
		const { user_id, user_name, old_password, new_password } = await request.json();

		if (!old_password) {
			return NextResponse.json({ error: 'পুরানো পাসওয়ার্ড প্রয়োজন' }, { status: 400 });
		}

		const conn = await getConnection();
		const [rows] = await conn.execute('SELECT * FROM users WHERE id = ?', [user_id]);

		if (rows.length === 0) {
			return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
		}

		const user = rows[0];
		const isValid = bcrypt.compareSync(old_password, user.password_hash);

		if (!isValid) {
			return NextResponse.json({ error: 'Old Password Not Match' }, { status: 401 });
		}

		const msgs = [];
		if (old_password) {
			const hashedPassword = bcrypt.hashSync(new_password, 10);
			await conn.execute('UPDATE users SET password_hash = ? WHERE id = ?', [hashedPassword, user_id]);
			msgs.push('পাসওয়ার্ড');
		}

		if (user_name) {
			await conn.execute('UPDATE users SET username = ? WHERE id = ?', [user_name, user_id]);
			msgs.push('ব্যবহারকারীর নাম');
		}

		return NextResponse.json({ success: true, message: `${msgs.join(' ও ')} সফলভাবে আপডেট করা হয়েছে` });
	} catch (error) {
		console.error('Update settings error:', error);
		return NextResponse.json({ error: 'Failed to update settings' }, { status: 500 });
	}
}
