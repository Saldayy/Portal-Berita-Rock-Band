#!/usr/bin/env node

/**
 * Setup script untuk konfigurasi Supabase
 * Menjalankan: node setup-supabase.js
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import readline from 'readline';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(query) {
  return new Promise(resolve => rl.question(query, resolve));
}

async function setup() {
  console.log('\n🚀 Setup Supabase untuk Vortexa\n');
  console.log('='.repeat(50));
  console.log('Panduan:');
  console.log('1. Buka https://supabase.com dan buat akun/project');
  console.log('2. Di Supabase dashboard, buka Settings > API');
  console.log('3. Copy Project URL dan anon public key');
  console.log('='.repeat(50));
  console.log('');

  const supabaseUrl = await question('Masukkan SUPABASE_URL (contoh: https://xxxxx.supabase.co): ');
  const supabaseKey = await question('Masukkan SUPABASE_ANON_KEY: ');
  const jwtSecret = await question('Masukkan JWT_SECRET (atau tekan Enter untuk default): ') || 'your_secret_key_here_change_in_production';
  const port = await question('Masukkan PORT (atau tekan Enter untuk 8000): ') || '8000';

  const envContent = `# Server Configuration
PORT=${port}

# Supabase Configuration
# Get these from your Supabase project settings: https://app.supabase.com/project/_/settings/api
SUPABASE_URL=${supabaseUrl}
SUPABASE_ANON_KEY=${supabaseKey}

# JWT Secret (change this in production!)
JWT_SECRET=${jwtSecret}
`;

  const envPath = path.join(__dirname, '.env');
  
  // Check if .env already exists
  if (fs.existsSync(envPath)) {
    const overwrite = await question('\n⚠️  File .env sudah ada. Overwrite? (y/n): ');
    if (overwrite.toLowerCase() !== 'y') {
      console.log('\n❌ Setup dibatalkan.');
      rl.close();
      return;
    }
  }

  try {
    fs.writeFileSync(envPath, envContent);
    console.log('\n✅ File .env berhasil dibuat!');
    console.log(`📁 Lokasi: ${envPath}`);
    console.log('\n📋 Langkah selanjutnya:');
    console.log('1. Pastikan schema sudah diimport di Supabase SQL Editor');
    console.log('2. Jalankan: npm install (jika belum)');
    console.log('3. Jalankan: npm run dev');
    console.log('\n✨ Setup selesai!');
  } catch (error) {
    console.error('\n❌ Error membuat file .env:', error.message);
  }

  rl.close();
}

setup().catch(error => {
  console.error('Error:', error);
  rl.close();
  process.exit(1);
});

