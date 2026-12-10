import { db } from './db';

export function createFarmCycle(cycle) {
  return db.farm_cycles.add({ status: 'active', created_at: new Date().toISOString(), ...cycle });
}

export async function getFarmCycles(sector) {
  const cycles = await db.farm_cycles.where('sector').equals(sector).toArray();
  return cycles.sort((a, b) => b.start_date.localeCompare(a.start_date));
}

export function finishFarmCycle(id) {
  return db.farm_cycles.update(id, { status: 'finished', finished_at: new Date().toISOString() });
}

export function createOperationEntry(entry) {
  return db.operation_logs.add({ created_at: new Date().toISOString(), ...entry });
}

export async function getCycleOperationEntries(sector, cycleId) {
  const entries = await db.operation_logs.where('[sector+cycle_id]').equals([sector, Number(cycleId)]).toArray();
  return entries.sort((a, b) => b.entry_date.localeCompare(a.entry_date) || b.id - a.id);
}

export function deleteOperationEntry(id) {
  return db.operation_logs.delete(id);
}
