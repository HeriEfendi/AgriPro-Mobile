import { computed, onMounted, ref, watch } from 'vue';
import { SECTOR_OPERATIONS } from '@/constants/operations';
import { cancelNotification, scheduleNotification } from '@/services/notificationService';
import {
  createFarmCycle,
  createOperationEntry,
  deleteOperationEntry,
  finishFarmCycle,
  getCycleOperationEntries,
  getFarmCycles
} from '@/services/operationsService';

const NOTIFICATION_ID_OFFSET = 4000000;

export function useSectorOperations(sector) {
  const config = SECTOR_OPERATIONS[sector];
  const cycles = ref([]);
  const entries = ref([]);
  const activeCycleId = ref('');
  const cycleName = ref('');
  const cycleStartDate = ref(new Date().toISOString().slice(0, 10));
  const kind = ref(config.categories[0].value);
  const entryDate = ref(new Date().toISOString().slice(0, 10));
  const description = ref('');
  const quantity = ref('');
  const unit = ref('kg');
  const cost = ref('');
  const reminderDate = ref('');
  const message = ref('');
  const error = ref('');

  const activeCycle = computed(() => cycles.value.find(cycle => cycle.id === Number(activeCycleId.value)));
  const totalCost = computed(() => entries.value.reduce((sum, entry) => sum + Number(entry.cost || 0), 0));
  const totalHarvest = computed(() => entries.value
    .filter(entry => entry.kind === 'harvest')
    .reduce((sum, entry) => sum + Number(entry.quantity || 0), 0));

  async function loadCycles() {
    cycles.value = await getFarmCycles(sector);
    if (!activeCycleId.value || !cycles.value.some(cycle => cycle.id === Number(activeCycleId.value))) {
      activeCycleId.value = String(cycles.value.find(cycle => cycle.status === 'active')?.id || cycles.value[0]?.id || '');
    }
  }

  async function loadEntries() {
    entries.value = activeCycleId.value
      ? await getCycleOperationEntries(sector, activeCycleId.value)
      : [];
  }

  async function saveCycle() {
    if (!cycleName.value.trim() || !cycleStartDate.value) {
      error.value = `Nama ${config.cycleLabel.toLowerCase()} dan tanggal mulai wajib diisi.`;
      return;
    }
    const id = await createFarmCycle({
      sector,
      name: cycleName.value.trim(),
      start_date: cycleStartDate.value,
      cycle_type: config.cycleLabel
    });
    cycleName.value = '';
    activeCycleId.value = String(id);
    error.value = '';
    message.value = 'Siklus operasional berhasil dibuat.';
    await loadCycles();
    await loadEntries();
  }

  async function saveEntry() {
    if (!activeCycleId.value) {
      error.value = `Buat atau pilih ${config.cycleLabel.toLowerCase()} terlebih dahulu.`;
      return;
    }
    if (!description.value.trim() || !entryDate.value) {
      error.value = 'Uraian dan tanggal catatan wajib diisi.';
      return;
    }
    if (quantity.value !== '' && Number(quantity.value) < 0) {
      error.value = 'Kuantitas tidak boleh negatif.';
      return;
    }
    if (cost.value !== '' && Number(cost.value) < 0) {
      error.value = 'Biaya tidak boleh negatif.';
      return;
    }
    const id = await createOperationEntry({
      sector,
      cycle_id: Number(activeCycleId.value),
      kind: kind.value,
      entry_date: entryDate.value,
      description: description.value.trim(),
      quantity: quantity.value === '' ? null : Number(quantity.value),
      unit: unit.value,
      cost: cost.value === '' ? 0 : Number(cost.value),
      reminder_date: reminderDate.value || null
    });
    let reminderScheduled = null;
    if (reminderDate.value) {
      const [year, month, day] = reminderDate.value.split('-').map(Number);
      reminderScheduled = await scheduleNotification({
        id: id + NOTIFICATION_ID_OFFSET,
        title: `Pengingat ${config.title}`,
        body: description.value.trim(),
        scheduleDate: new Date(year, month - 1, day, 9)
      });
    }
    description.value = '';
    quantity.value = '';
    cost.value = '';
    reminderDate.value = '';
    error.value = '';
    message.value = reminderScheduled === false
      ? 'Catatan tersimpan, tetapi pengingat tidak aktif. Periksa izin dan tanggal pengingat.'
      : 'Catatan harian berhasil disimpan.';
    await loadEntries();
  }

  async function closeCycle(cycle) {
    await finishFarmCycle(cycle.id);
    await loadCycles();
    message.value = 'Siklus ditandai selesai; riwayat tetap tersimpan.';
  }

  async function removeEntry(entry) {
    await cancelNotification(entry.id + NOTIFICATION_ID_OFFSET);
    await deleteOperationEntry(entry.id);
    await loadEntries();
  }

  watch(activeCycleId, loadEntries);
  onMounted(loadCycles);

  return {
    config, cycles, entries, activeCycleId, activeCycle, cycleName, cycleStartDate,
    kind, entryDate, description, quantity, unit, cost, reminderDate,
    totalCost, totalHarvest, message, error, saveCycle, saveEntry, closeCycle, removeEntry
  };
}
