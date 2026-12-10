<template>
  <section class="space-y-4">
    <article class="bg-white p-5 rounded-3xl border border-slate-100 shadow-card space-y-4">
      <header>
        <h2 class="font-bold text-slate-900">{{ state.config.title }}</h2>
        <p class="text-xs text-slate-500">Catat kegiatan per siklus. Data tersimpan lokal di perangkat.</p>
      </header>

      <div class="space-y-2 border-b border-slate-100 pb-4">
        <h3 class="text-xs font-bold text-slate-700">Mulai {{ state.config.cycleLabel }}</h3>
        <div class="grid grid-cols-2 gap-2">
          <input v-model="state.cycleName.value" class="input-field col-span-2" :placeholder="state.config.cyclePlaceholder" />
          <input v-model="state.cycleStartDate.value" type="date" class="input-field" aria-label="Tanggal mulai siklus" />
          <button class="btn-brand" @click="state.saveCycle()">Buat siklus</button>
        </div>
      </div>

      <div v-if="state.cycles.value.length" class="space-y-2">
        <label class="label-field">Pilih siklus</label>
        <select v-model="state.activeCycleId.value" class="select-field">
          <option v-for="cycle in state.cycles.value" :key="cycle.id" :value="String(cycle.id)">
            {{ cycle.name }} · {{ cycle.start_date }} · {{ cycle.status === 'active' ? 'Aktif' : 'Selesai' }}
          </option>
        </select>
        <div v-if="state.activeCycle.value" class="flex justify-between text-xs text-slate-600">
          <span>Biaya tercatat: <b>{{ formatCurrency(state.totalCost.value) }}</b></span>
          <span>Hasil panen: <b>{{ harvestTotalLabel || '—' }}</b></span>
        </div>
      </div>

      <form v-if="state.activeCycle.value?.status === 'active'" class="space-y-3 border-t border-slate-100 pt-4" @submit.prevent="state.saveEntry()">
        <h3 class="text-xs font-bold text-slate-700">Catatan harian</h3>
        <div class="grid grid-cols-2 gap-2 text-xs">
          <select v-model="state.kind.value" class="select-field col-span-2">
            <option v-for="category in state.config.categories" :key="category.value" :value="category.value">{{ category.label }}</option>
          </select>
          <input v-model="state.entryDate.value" type="date" class="input-field" aria-label="Tanggal kegiatan" />
          <input v-model="state.cost.value" type="number" min="0" step="1000" class="input-field" placeholder="Biaya (Rp)" />
          <input v-model="state.description.value" class="input-field col-span-2" placeholder="Uraian / nama bahan / aktivitas" />
          <input v-model="state.quantity.value" type="number" min="0" step="0.01" class="input-field" placeholder="Jumlah (opsional)" />
          <select v-model="state.unit.value" class="select-field">
            <option v-for="option in units" :key="option" :value="option">{{ option }}</option>
          </select>
          <label class="col-span-2 text-slate-500">Ingatkan pada (opsional)
            <input v-model="state.reminderDate.value" type="date" class="input-field mt-1" />
          </label>
        </div>
        <p v-if="state.error.value" class="text-xs text-rose-600">{{ state.error.value }}</p>
        <p v-if="state.message.value" class="text-xs text-emerald-700">{{ state.message.value }}</p>
        <button class="btn-secondary" type="submit">Simpan catatan</button>
      </form>

      <div v-else-if="state.activeCycle.value" class="rounded-xl bg-slate-50 p-3 text-xs text-slate-500">Siklus sudah selesai. Riwayat tetap dapat dilihat.</div>
    </article>

    <article v-if="state.activeCycle.value" class="bg-white p-5 rounded-3xl border border-slate-100 shadow-card space-y-3">
      <header class="flex items-center justify-between">
        <h3 class="text-sm font-bold text-slate-900">Riwayat siklus</h3>
        <button v-if="state.activeCycle.value.status === 'active'" class="text-xs text-brand-700 font-bold" @click="state.closeCycle(state.activeCycle.value)">Tandai selesai</button>
      </header>
      <div v-if="state.entries.value.length" class="divide-y divide-slate-100">
        <div v-for="entry in state.entries.value" :key="entry.id" class="py-3 flex justify-between gap-3 text-xs">
          <div class="min-w-0">
            <div class="font-bold text-slate-800">{{ categoryLabel(entry.kind) }} · {{ entry.entry_date }}</div>
            <p class="text-slate-600 break-words">{{ entry.description }}</p>
            <p v-if="entry.quantity !== null" class="text-slate-500">{{ entry.quantity }} {{ entry.unit }}</p>
            <p v-if="entry.cost" class="text-slate-500">Biaya {{ formatCurrency(entry.cost) }}</p>
            <p v-if="entry.reminder_date" class="text-amber-700">Pengingat {{ entry.reminder_date }}</p>
          </div>
          <button class="shrink-0 text-rose-600" @click="state.removeEntry(entry)">Hapus</button>
        </div>
      </div>
      <p v-else class="text-xs text-slate-400 text-center py-3">Belum ada catatan pada siklus ini.</p>
    </article>
  </section>
</template>

<script setup>
import { computed } from 'vue';
import { useSectorOperations } from '@/composables/useSectorOperations';

const props = defineProps({ sector: { type: String, required: true } });
const state = useSectorOperations(props.sector);
const units = ['kg', 'g', 'ton', 'liter', 'ml', 'ekor', 'karung', 'unit'];
const harvestUnitTotals = computed(() => state.entries.value
  .filter(entry => entry.kind === 'harvest')
  .reduce((totals, entry) => {
    totals[entry.unit] = (totals[entry.unit] || 0) + Number(entry.quantity || 0);
    return totals;
  }, {}));
const harvestTotalLabel = computed(() => Object.entries(harvestUnitTotals.value)
  .map(([unit, total]) => `${total} ${unit}`).join(' · '));

function categoryLabel(value) {
  return state.config.value.categories.find(category => category.value === value)?.label || value;
}

function formatCurrency(value) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value || 0);
}
</script>
