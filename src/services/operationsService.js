import { db } from './db';

export function createFarmCycle(cycle) {
  return db.farm_cycles.add({ status: 'active', created_at: new Date().toISOString(), ...cycle });
}

export function getFarmCycles(sector) {
  return db.farm_cycles.where('sector').equals(sector).toArray();
}

export function finishFarmCycle(id) {
  return db.farm_cycles.update(id, { status: 'finished', finished_at: new Date().toISOString() });
}

export function createOperationEntry(entry) {
  return db.operation_logs.add({ created_at: new Date().toISOString(), ...entry });
}

export function getCycleOperationEntries(sector, cycleId) {
  return db.operation_logs.where('[sector+cycle_id]').equals([sector, Number(cycleId)]).reverse().sortBy('entry_date');
}

export function deleteOperationEntry(id) {
  return db.operation_logs.delete(id);
}
