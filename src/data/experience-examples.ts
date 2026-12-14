// Illustrative scenarios. Company names and engagements are fictional.
export const experienceExamples = [
 {slug: 'simpul-niaga-andalalin', service: 'andalalin', year: 2026, company: 'PT Simpul Niaga Pratama', title: {
  id: 'Pendampingan Andalalin untuk pengembangan pusat belanja',
  en: 'Traffic impact analysis support for a shopping centre development',
 }, description: {
  id: 'Memetakan arus kendaraan, titik keluar masuk, dan kebutuhan data untuk kajian dampak lalu lintas.',
  en: 'Map vehicle flows and access points, and identify the data needed for the traffic impact assessment.',
 }},
 {slug: 'pangan-reka-ukl-upl', service: 'ukl-upl', year: 2025, company: 'PT Pangan Reka Sentosa', title: {
  id: 'Persiapan UKL-UPL untuk perluasan fasilitas produksi pangan',
  en: 'UKL-UPL preparation for a food production facility expansion',
 }, description: {
  id: 'Memetakan perubahan kapasitas produksi dan menyusun rencana pengelolaan serta pemantauan dampaknya.',
  en: 'Map production capacity changes and outline how their environmental impacts would be managed and monitored.',
 }},
 {slug: 'rona-ritel-reklame', service: 'pajak-reklame', year: 2025, useActivityPhoto: true, company: 'PT Rona Ritel Mandala', title: {
  id: 'Pendampingan pajak dan izin reklame untuk jaringan toko',
  en: 'Advertising tax and permit support for a retail chain',
 }, description: {
  id: 'Menata daftar titik reklame, mencocokkan data pajak, dan memeriksa dokumen izin pemasangan tiap toko.',
  en: 'Compile a sign register, reconcile tax records and check placement permits for each store.',
 }},
 {slug: 'reka-mutu-iso-9001', service: 'sertifikasi-iso-9001', year: 2024, company: 'PT Reka Mutu Nusantara', title: {
  id: 'Persiapan sertifikasi ISO 9001 untuk produsen komponen',
  en: 'ISO 9001 certification readiness for a component manufacturer',
 }, description: {
  id: 'Meninjau prosedur mutu, catatan produksi, dan kesiapan bukti untuk audit sertifikasi.',
  en: 'Review quality procedures, production records and evidence readiness for a certification audit.',
 }},
 {slug: 'loka-bangun-pbg', service: 'pbg-imb', year: 2025, company: 'PT Loka Bangun Perkasa', title: {
  id: 'Persiapan dokumen PBG untuk perluasan bangunan komersial',
  en: 'Building approval preparation for a commercial extension',
 }, description: {
  id: 'Menyelaraskan gambar rencana perluasan dengan data bangunan dan daftar dokumen pengajuan.',
  en: 'Align the extension drawings with existing building records and the application checklist.',
 }},
 {slug: 'teras-ruang-krk', service: 'krk', year: 2026, company: 'PT Teras Ruang Madani', title: {
  id: 'Penelusuran informasi KRK untuk rencana kawasan komersial',
  en: 'Planning information support for a commercial development',
 }, description: {
  id: 'Menelaah informasi zonasi dan ketentuan tapak sebagai masukan untuk rancangan awal kawasan.',
  en: 'Review zoning information and site conditions to inform the initial development plan.',
 }},
 {slug: 'tirta-proses-pertek', service: 'pertek-air-limbah', year: 2026, company: 'PT Tirta Proses Mandiri', title: {
  id: 'Pendampingan PERTEK air limbah untuk fasilitas pengolahan',
  en: 'Wastewater technical approval support for a processing facility',
 }, description: {
  id: 'Meninjau data debit dan karakteristik air limbah serta kebutuhan dokumen teknis pengolahan.',
  en: 'Review wastewater flow and characteristics alongside the technical documentation needed for treatment.',
 }},
 {slug: 'arah-logistik-inrit', service: 'inrit', year: 2025, company: 'PT Arah Logistik Madani', title: {
  id: 'Pendampingan izin akses masuk kendaraan untuk gudang logistik',
  en: 'Driveway access approval support for a logistics warehouse',
 }, description: {
  id: 'Meninjau geometri akses, ruang manuver truk, dan kelengkapan dokumen pengajuan.',
  en: 'Review driveway geometry, truck manoeuvring space and the supporting application records.',
 }},
 {slug: 'nalar-uji-iso-17025', service: 'akreditasi-iso-17025', year: 2025, company: 'PT Nalar Uji Persada', title: {
  id: 'Persiapan akreditasi ISO/IEC 17025 untuk laboratorium pengujian',
  en: 'ISO/IEC 17025 accreditation readiness for a testing laboratory',
 }, description: {
  id: 'Meninjau ruang lingkup pengujian, catatan kalibrasi, dan bukti kompetensi personel.',
  en: 'Review the testing scope, calibration records and evidence of staff competence.',
 }},
 {slug: 'sela-media-reklame', service: 'pajak-reklame', year: 2026, company: 'PT Sela Media Kencana', title: {
  id: 'Persiapan perpanjangan izin dan peninjauan kebutuhan PBG reklame',
  en: 'Advertising permit renewal and structural approval screening',
 }, description: {
  id: 'Memeriksa masa berlaku izin dan meninjau apakah perubahan struktur memerlukan PBG reklame.',
  en: 'Review permit expiry dates and assess whether structural changes call for a building approval.',
 }},
 {slug: 'cakra-tapak-kkpr', service: 'kkpr', year: 2024, company: 'PT Cakra Tapak Arunika', title: {
  id: 'Pendampingan KKPR untuk rencana pusat distribusi',
  en: 'Spatial conformity support for a proposed distribution centre',
 }, description: {
  id: 'Meninjau kesesuaian lokasi dengan rencana tata ruang sebelum lahan pusat distribusi dipilih.',
  en: 'Review the site against spatial plans before selecting land for the distribution centre.',
 }},
 {slug: 'pijar-fasilitas-slf', service: 'slf', year: 2026, company: 'PT Pijar Fasilitas Utama', title: {
  id: 'Pendampingan SLF untuk gudang sebelum beroperasi',
  en: 'Building function certification support for a new warehouse',
 }, description: {
  id: 'Memeriksa dokumen teknis dan menyiapkan daftar tindak lanjut sebelum pemeriksaan kelaikan gudang.',
  en: 'Check technical records and prepare follow-up items ahead of the warehouse fitness inspection.',
 }},
];

export type ExperienceExample = (typeof experienceExamples)[number];
