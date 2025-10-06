import { promises as fs } from 'fs';
import path from 'path';
import { getConnection } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
	try {
		const conn = await getConnection();
		const [rows] = await conn.execute('SELECT * FROM settings');
		const settings = {};
		rows.forEach((row) => {
			settings[row.key_name] = row.value;
		});

		return NextResponse.json(settings);
	} catch (error) {
		return NextResponse.json({ error: 'Failed to fetch settings' }, { status: 500 });
	}
}
const publicDir = path.resolve('./public');
const uploadsDir = publicDir + '/uploads';
const uploadFile = async function (file) {
	const fileId = [Math.random().toString(36).substr(2), Math.random().toString(36).substr(2)].join('-').toUpperCase();
	const fileName = [fileId, path.extname(file.name)].join('');
	await fs.mkdir(uploadsDir, { recursive: true });
	const filePath = path.join(uploadsDir, fileName);

	const arrayBuffer = await file.arrayBuffer();
	const buffer = Buffer.from(arrayBuffer);

	await fs.writeFile(filePath, buffer);

  return '/uploads/' + fileName;
};

export async function POST(request) {
	try {
		const settings = await request.formData();
		const conn = await getConnection();
		const imgPaths = {};

		
		const uploadFiles = ['icon_logo_url',  'site_logo_url', 'app_icon_url'].map(async (key) =>{
			const file = settings.get(key);
			if (file && file.size > 0) {
				const fileName = await uploadFile(file);
				const [rows] =await conn.execute(`SELECT value FROM settings WHERE key_name = ?`, [key]);
				const oldFileName = rows[0]?.value;
				console.log(oldFileName);
				if (oldFileName) {
					await fs.unlink(path.join(publicDir, oldFileName));
				}
				imgPaths[key] = fileName;
				settings.set(key, fileName);
			} else {
				settings.delete(key);
			}
		});

		await Promise.all(uploadFiles);

		for (const [key, value] of settings.entries()) {
			await conn.execute('INSERT INTO settings (key_name, value) VALUES (?, ?) ON DUPLICATE KEY UPDATE value = VALUES(value)', [key, value]);
		}

		return NextResponse.json({ success: true, message: 'Settings updated successfully', imgPaths });
	} catch (error) {
		console.error('Update settings error:', error);
		return NextResponse.json({ error: 'Failed to update settings' }, { status: 500 });
	}
}
