// Memeriksa isi src/data: setiap fakta harus punya sumber yang terdaftar, tanggal valid, dan ID video benar.
import { execFileSync } from 'node:child_process';
execFileSync(process.execPath, ['--import', 'tsx', 'scripts/check-content.ts'], { stdio: 'inherit' });
