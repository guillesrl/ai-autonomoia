import { existsSync } from 'node:fs';
import { dayKey, shiftDay, summarize, summarizeMonth } from '../lib/stats.mjs';

const dir = process.env.ANALYTICS_DATA_DIR;
const monthly = process.argv[2] === '--month';
const days = Number(process.argv[2] || 30);
if (!dir || !existsSync(dir) || (!monthly && (!Number.isInteger(days) || days < 1 || days > 89))) {
  console.error('Uso: ANALYTICS_DATA_DIR=/ruta/privada npm run stats -- [1-89] (días completos) o npm run stats -- --month [AAAA-MM].');
  process.exit(1);
}
const today = dayKey();
try {
  const result = monthly
    ? summarizeMonth(dir, process.argv[3], today)
    : summarize(dir, shiftDay(today, -days), shiftDay(today, -1));
  console.log(JSON.stringify(result, null, 2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
