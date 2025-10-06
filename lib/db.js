import mysql from 'mysql2/promise';

const config = {
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD ,
  database: process.env.DB_NAME ,
  charset: 'utf8mb4'
};

let connection;

export async function getConnection() {
  if (!connection) {
    connection = await mysql.createConnection(config);
    await initializeTables();
  }
  return connection;
}

async function initializeTables() {
  const conn = connection;
  
  // Create database if not exists
  // await conn.execute(`CREATE DATABASE IF NOT EXISTS ${config.database} CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
  // await conn.execute(`USE ${config.database}`);
  
  // Create agents table
  await conn.execute(`
    CREATE TABLE IF NOT EXISTS agents (
      id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
      agent_id VARCHAR(50) UNIQUE NOT NULL,
      agent_type ENUM('সাব এডমিন','সুপার এজেন্ট','মাস্টার এজেন্ট') NOT NULL,
      parent_agent_id INT UNSIGNED NULL,
      phone VARCHAR(20) NULL,
      complain_count INT DEFAULT 0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      CONSTRAINT parent_agent_id FOREIGN KEY (parent_agent_id) REFERENCES agents(id) ON DELETE CASCADE ON UPDATE CASCADE
    ) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci
  `);
  
  // Create users table
  await conn.execute(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      username VARCHAR(100) UNIQUE NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci
  `);
  
  // Create settings table
  await conn.execute(`
    CREATE TABLE IF NOT EXISTS settings (
      key_name VARCHAR(100) PRIMARY KEY,
      value TEXT,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci
  `);
  
  // Create pages table
  await conn.execute(`
    CREATE TABLE IF NOT EXISTS pages (
      id INT AUTO_INCREMENT PRIMARY KEY,
      slug VARCHAR(100) UNIQUE NOT NULL,
      title VARCHAR(200) NOT NULL,
      content TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci
  `);
  
  // Insert default admin user if not exists
  const bcrypt = await import('bcryptjs');
  const adminHash = bcrypt.default.hashSync('admin123', 10);
  await conn.execute(`
    INSERT IGNORE INTO users (username, password_hash) 
    VALUES ('admin', ?)
  `, [adminHash]);
  
  // Insert default settings
  const defaultSettings = [
    ['site_name', 'সাইটের নাম'],
    ['icon_logo_url', ''],
    ['site_logo_url', ''],
    ['app_icon_url', ''],
    ['notice_text', 'গুরুত্বপূর্ণ বিজ্ঞপ্তি নিয়মিত আপডেট চেক করুন'],
    ['warning_title', ''],
    ['warning_text', ''],
  ];
  
  for (const [key, value] of defaultSettings) {
    await conn.execute(`
      INSERT IGNORE INTO settings (key_name, value) VALUES (?, ?)
    `, [key, value]);
  }
  
}


export default getConnection;