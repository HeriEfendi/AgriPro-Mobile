export const SECTOR_OPERATIONS = {
  agri: {
    title: 'Operasional Pertanian',
    cycleLabel: 'Siklus Tanam',
    cyclePlaceholder: 'Nama tanaman / petak',
    categories: [
      { value: 'planting', label: 'Tanam / Bibit' },
      { value: 'fertilizer', label: 'Pupuk' },
      { value: 'medicine', label: 'Obat / Pestisida' },
      { value: 'irrigation', label: 'Irigasi' },
      { value: 'harvest', label: 'Panen' },
      { value: 'cost', label: 'Biaya lain' }
    ]
  },
  aqua: {
    title: 'Operasional Pertambakan',
    cycleLabel: 'Siklus Tebar',
    cyclePlaceholder: 'Nama kolam / komoditas',
    categories: [
      { value: 'stocking', label: 'Tebar benih' },
      { value: 'feed', label: 'Pakan' },
      { value: 'medicine', label: 'Obat / Treatment' },
      { value: 'water_quality', label: 'Perawatan air' },
      { value: 'harvest', label: 'Panen' },
      { value: 'cost', label: 'Biaya lain' }
    ]
  },
  livestock: {
    title: 'Operasional Peternakan',
    cycleLabel: 'Siklus Pemeliharaan',
    cyclePlaceholder: 'Nama kandang / kelompok ternak',
    categories: [
      { value: 'husbandry', label: 'Mulai pemeliharaan' },
      { value: 'feed', label: 'Pakan' },
      { value: 'medicine', label: 'Obat / Perawatan' },
      { value: 'production', label: 'Produksi' },
      { value: 'harvest', label: 'Panen / Penjualan' },
      { value: 'cost', label: 'Biaya lain' }
    ]
  }
};
