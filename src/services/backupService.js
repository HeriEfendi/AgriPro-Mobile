import { db } from './db';

const BACKUP_FORMAT = 'agripro-local-backup';
const BACKUP_VERSION = 1;
const TABLES = [
  'profiles',
  'water_logs',
  'crop_schedules',
  'breeding_logs',
  'offline_knowledge',
  'growth_samples',
  'vaccine_schedules',
  'dashboard_tasks'
];

export async function createLocalBackup() {
  const tables = {};
  for (const table of TABLES) tables[table] = await db[table].toArray();
  return {
    format: BACKUP_FORMAT,
    version: BACKUP_VERSION,
    exportedAt: new Date().toISOString(),
    tables
  };
}

export async function restoreLocalBackup(backup) {
  if (backup?.format !== BACKUP_FORMAT || !backup.tables || !TABLES.every(name => Array.isArray(backup.tables[name]))) {
    throw new Error('File bukan backup AgriPro yang valid atau formatnya tidak lengkap.');
  }

  await db.transaction('rw', TABLES.map(name => db[name]), async () => {
    for (const name of TABLES) {
      await db[name].clear();
      if (backup.tables[name].length) await db[name].bulkPut(backup.tables[name]);
    }
  });
}

export function downloadBackup(backup) {
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `agripro-backup-${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  URL.revokeObjectURL(url);
}
