import Dexie from 'dexie';

export const db = new Dexie('AgriProDB');

db.version(1).stores({
  profiles: 'id, role, nama_lahan, unit_preference',
  water_logs: '++id, timestamp, ph, salinity, temp, do_level, pond_id',
  crop_schedules: '++id, crop_name, plant_date, wth_days, harvest_date',
  breeding_logs: '++id, animal_tag, ib_date, expected_birth_date, vaccine_status',
  offline_knowledge: '++id, category, symptom, solution, *tags'
});

// v2: add avatar (base64 DataURL) and nama_pengguna fields
db.version(2).stores({
  profiles: 'id, role, nama_lahan, nama_pengguna, avatar, unit_preference',
  water_logs: '++id, timestamp, ph, salinity, temp, do_level, pond_id',
  crop_schedules: '++id, crop_name, plant_date, wth_days, harvest_date',
  breeding_logs: '++id, animal_tag, ib_date, expected_birth_date, vaccine_status',
  offline_knowledge: '++id, category, symptom, solution, *tags'
});

db.version(3).stores({
  profiles: 'id, role, nama_lahan, nama_pengguna, avatar, unit_preference',
  water_logs: '++id, timestamp, ph, salinity, temp, do_level, pond_id',
  crop_schedules: '++id, crop_name, plant_date, wth_days, harvest_date',
  breeding_logs: '++id, animal_tag, ib_date, expected_birth_date, vaccine_status',
  offline_knowledge: '++id, category, symptom, solution, *tags',
  growth_samples: '++id, sample_date, pond_id, abw_gram',
  vaccine_schedules: '++id, animal_tag, vaccine_name, due_date, status',
  dashboard_tasks: '++id, task_date, title, done'
});

db.version(4).stores({
  profiles: 'id, role, nama_lahan, nama_pengguna, avatar, unit_preference',
  water_logs: '++id, timestamp, ph, salinity, temp, do_level, pond_id',
  crop_schedules: '++id, crop_name, plant_date, wth_days, harvest_date',
  breeding_logs: '++id, animal_tag, ib_date, expected_birth_date, vaccine_status',
  offline_knowledge: '++id, category, symptom, solution, *tags',
  growth_samples: '++id, sample_date, pond_id, abw_gram',
  vaccine_schedules: '++id, animal_tag, vaccine_name, due_date, status',
  dashboard_tasks: '++id, task_date, title, done',
  farm_cycles: '++id, sector, start_date, status',
  operation_logs: '++id, sector, cycle_id, entry_date, kind, reminder_date, [sector+cycle_id]'
});

/* Helper CRUD operations with error handling */

// Water Logs
export async function addWaterLog(logData) {
  return await db.water_logs.add({
    timestamp: new Date().toISOString(),
    ...logData
  });
}

export async function getAllWaterLogs() {
  return await db.water_logs.orderBy('id').reverse().toArray();
}

export async function deleteWaterLog(id) {
  return await db.water_logs.delete(id);
}

// Crop Schedules
export async function addCropSchedule(scheduleData) {
  return await db.crop_schedules.add({
    createdAt: new Date().toISOString(),
    ...scheduleData
  });
}

export async function getAllCropSchedules() {
  return await db.crop_schedules.orderBy('id').reverse().toArray();
}

export async function deleteCropSchedule(id) {
  return await db.crop_schedules.delete(id);
}

// Breeding Logs
export async function addBreedingLog(breedingData) {
  return await db.breeding_logs.add({
    createdAt: new Date().toISOString(),
    ...breedingData
  });
}

export async function getAllBreedingLogs() {
  return await db.breeding_logs.orderBy('id').reverse().toArray();
}

export async function deleteBreedingLog(id) {
  return await db.breeding_logs.delete(id);
}

export async function addGrowthSample(sample) {
  return db.growth_samples.add({ createdAt: new Date().toISOString(), ...sample });
}

export async function getAllGrowthSamples() {
  return db.growth_samples.orderBy('sample_date').toArray();
}

export async function deleteGrowthSample(id) {
  return db.growth_samples.delete(id);
}

export async function addVaccineSchedule(schedule) {
  return db.vaccine_schedules.add({ status: 'Terjadwal', ...schedule });
}

export async function getAllVaccineSchedules() {
  return db.vaccine_schedules.orderBy('due_date').toArray();
}

export async function deleteVaccineSchedule(id) {
  return db.vaccine_schedules.delete(id);
}

export async function addDashboardTask(task) {
  return db.dashboard_tasks.add({ done: false, ...task });
}

export async function updateDashboardTask(id, changes) {
  return db.dashboard_tasks.update(id, changes);
}

export async function getDashboardTasks(date) {
  return db.dashboard_tasks.where('task_date').equals(date).toArray();
}

export async function deleteDashboardTask(id) {
  return db.dashboard_tasks.delete(id);
}

// Search Offline Knowledge Fuzzy Query (Task 4.4)
export async function searchKnowledge(query = '', category = 'all') {
  let collection = db.offline_knowledge;
  let items = await collection.toArray();

  if (category && category !== 'all') {
    items = items.filter(item => item.category === category);
  }

  if (!query || !query.trim()) {
    return items;
  }

  const q = query.toLowerCase().trim();
  return items.filter(item =>
    item.title?.toLowerCase().includes(q) ||
    item.name?.toLowerCase().includes(q) ||
    item.parts?.toLowerCase().includes(q) ||
    item.recipe?.name?.toLowerCase().includes(q) ||
    item.recipe?.ingredients?.some(i => i.toLowerCase().includes(q)) ||
    item.recipe?.dose?.toLowerCase().includes(q) ||
    item.recipe?.warning?.toLowerCase().includes(q) ||
    item.symptom?.toLowerCase().includes(q) ||
    item.solution?.toLowerCase().includes(q) ||
    item.tags?.some(t => t.toLowerCase().includes(q))
  );
}
