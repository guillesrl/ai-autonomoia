import { existsSync } from 'node:fs';
import { dayKey, shiftDay, summarize } from '../lib/stats.mjs';

const dir = process.env.ANALYTICS_DATA_DIR;
const days = Number(process.argv[2] || 30);
if (!dir || !existsSync(dir) || !Number.isInteger(days) || days < 1 || days > 89) {
  console.error('Uso: ANALYTICS_DATA_DIR=/ruta/privada npm run stats -- [1-89] (excluye el día en curso).');
  process.exit(1);
}
const today = dayKey();
console.log(JSON.stringify(summarize(dir, shiftDay(today, -days), shiftDay(today, -1)), null, 2));
