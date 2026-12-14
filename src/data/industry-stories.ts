import type {Locale} from './site';
export type StoryLayout='steps'|'photo'|'flow'|'standards';
interface StoryPoint{title:Record<Locale,string>;text:Record<Locale,string>}
interface StoryChapter{layout:StoryLayout;points:StoryPoint[]}
interface IndustryStory{intro:Record<Locale,string>;outcome:Record<Locale,string>;chapters:Record<string,StoryChapter>}
type PointRow=[string,string,string,string];
const chapter=(layout:StoryLayout,rows:PointRow[]):StoryChapter=>({layout,points:rows.map(([idTitle,enTitle,idText,enText])=>({title:{id:idTitle,en:enTitle},text:{id:idText,en:enText}}))});
export const INDUSTRY_STORIES:Record<string,IndustryStory>={
 'developer-properti':{
 intro:{id:'Dari memilih lahan sampai membuka kawasan, keputusan lokasi, desain, lingkungan, dan akses perlu dilihat bersama. Kami membantu menyiapkan kebutuhan proyek sebelum pekerjaan melangkah lebih jauh.',en:'From selecting land to opening a development, location, design, environment and access need to be considered together. We help prepare requirements before the project progresses.'},
 outcome:{id:'Pengembang dan tim perencana mendapat gambaran tentang dokumen yang sudah siap, kekurangan data, dan pekerjaan yang perlu didahulukan sebelum desain atau pembangunan dilanjutkan.',en:'Owners and designers gain a clearer view of available records, information gaps and priorities before design or construction progresses.'},
 chapters:{
 lokasi:chapter('steps',[
 ['Rencana kegiatan','Planned activities','Perumahan, ruko, apartemen, atau kawasan usaha memiliki kebutuhan ruang yang berbeda.','Housing, shop-houses, apartments and business areas have different spatial needs.'],
 ['Kesesuaian lahan','Site suitability','KKPR menghubungkan kegiatan yang direncanakan dengan ketentuan pemanfaatan ruang.','KKPR connects planned activities with spatial-use requirements.'],
 ['Masukan untuk desain','Design inputs','KRK atau informasi rencana setempat membantu tim memahami hal yang perlu diperhatikan dalam perancangan.','KRK or local planning information helps designers understand relevant design considerations.']]),
 bangunan:chapter('photo',[
 ['Saat merencanakan','During planning','PBG: menyiapkan dokumen rencana arsitektur, struktur, dan utilitas bersama tim teknis.','PBG: prepare architecture, structure and utility records with the technical team.'],
 ['Saat akan digunakan','Before use','SLF: menyatukan bukti pemeriksaan kelaikan bangunan dan tindak lanjut temuan.','SLF: consolidate building fitness inspection evidence and follow up findings.']]),
 lingkungan:chapter('flow',[
 ['Pembangunan dan kegiatan','Construction and operations','Lihat luas pengembangan, penggunaan kawasan, dan fasilitas yang akan tersedia.','Review development scale, intended use and planned facilities.'],
 ['Air, limbah, dan sekitar','Water, waste and surroundings','Kenali perubahan penggunaan air, timbulan limbah, dan potensi dampak terhadap lingkungan sekitar.','Identify changes in water demand, waste generation and potential effects on the surrounding environment.'],
 ['Dokumen yang sesuai','Appropriate documentation','Penapisan menentukan kebutuhan SPPL, UKL-UPL, atau AMDAL sesuai karakter proyek.','Screening identifies SPPL, UKL-UPL or AMDAL needs according to project characteristics.']]),
 akses:chapter('steps',[
 ['Jalan sekitar','Surrounding roads','Andalalin: melihat pengaruh penghuni, pengunjung, dan kendaraan layanan terhadap lalu lintas.','Andalalin: consider how residents, visitors and service vehicles affect traffic.'],
 ['Pintu masuk','Site entrances','INRIT: membahas hubungan akses kendaraan dengan jalan dan saluran di depan lokasi.','INRIT: review the connection between vehicle access, the frontage road and drainage.'],
 ['Di dalam kawasan','Within the development','Posisi gerbang, ruang antre, dan pergerakan kendaraan dibahas bersama rencana tapak.','Gate positions, queuing space and vehicle movements are discussed alongside the site plan.']])}},
 manufaktur:{
 intro:{id:'Pabrik baru, tambahan mesin, atau kenaikan produksi membawa kebutuhan yang berbeda. Kami membantu melihat pengaruhnya terhadap lingkungan, fasilitas, dan cara kerja perusahaan.',en:'A new factory, extra machinery and higher production bring different requirements. We help review their effects on the environment, facilities and working systems.'},
 outcome:{id:'Perusahaan mengetahui lingkup yang relevan, kekurangan yang perlu diperbaiki, dan bukti penerapan yang perlu disiapkan untuk pengembangan fasilitas maupun audit.',en:'The company understands relevant scope, gaps to address and implementation evidence to prepare for facility development and audits.'},
 chapters:{
 lingkungan:chapter('flow',[
 ['Proses produksi','Production processes','Pencucian dapat menghasilkan air limbah; boiler dan peralatan tertentu dapat menghasilkan emisi.','Washing may generate wastewater; boilers and certain equipment may produce emissions.'],
 ['Sumber dan pengendalian','Sources and controls','Tinjau data proses, sumber limbah atau emisi, serta sarana pengolahan yang sudah tersedia.','Review process data, wastewater or emission sources and available treatment facilities.'],
 ['Dokumen dan persetujuan','Documents and approvals','UKL-UPL atau AMDAL serta PERTEK Air Limbah dan Emisi dibahas sesuai karakter kegiatan.','Discuss UKL-UPL or AMDAL and wastewater and emission technical approvals according to activities.']]),
 pelaporan:chapter('steps',[
 ['Hasil pemantauan','Monitoring results','Kumpulkan hasil pengukuran sesuai parameter dan titik pemantauan pada dokumen persetujuan.','Collect measurement results against parameters and monitoring points in approval records.'],
 ['Catatan pelaksanaan','Implementation records','Catat pengelolaan yang benar-benar dilakukan pada fasilitas yang sudah berjalan.','Record management activities actually performed at the operating facility.'],
 ['Pelaporan lingkungan','Environmental reporting','Susun pelaporan RKL-RPL sesuai kewajiban; laporan administratif tidak menggantikan pengukuran.','Prepare RKL-RPL reporting against commitments; administrative reporting does not replace measurements.']]),
 fasilitas:chapter('photo',[
 ['Mesin dan ruang bertambah','More equipment and space','Perluasan area perlu diperiksa bersama arsip serta rencana bangunan melalui kebutuhan PBG dan SLF.','Review larger production areas against existing records and building plans through PBG and SLF requirements.'],
 ['Kebutuhan listrik berubah','Changing electrical demand','SLO Kelistrikan: siapkan informasi daya, instalasi, dan koordinasi pemeriksaan sesuai kebutuhan fasilitas.','Electrical SLO: prepare capacity and installation information and coordinate facility assessments.']]),
 sistem:chapter('standards',[["Mutu proses","Process quality","ISO 9001 membantu menata konsistensi proses dan mutu hasil produksi, termasuk catatan masalah serta perbaikannya.","ISO 9001 supports consistent processes and product quality, including issue and corrective-action records."],["Pengelolaan lingkungan","Environmental management","ISO 14001 membantu menata pengelolaan aspek lingkungan dan bukti pelaksanaannya di perusahaan.","ISO 14001 helps organise environmental aspects and evidence of their management."],["Keselamatan kerja","Workplace safety","ISO 45001 berkaitan dengan identifikasi bahaya serta pengendalian risiko keselamatan dan kesehatan kerja.","ISO 45001 concerns hazard identification and occupational health and safety risk controls."],["Keamanan pangan","Food safety","Untuk pabrik makanan dan minuman, ISO 22000 membantu penataan pengendalian keamanan pangan sesuai prosesnya.","For food and beverage producers, ISO 22000 supports food safety controls suited to their processes."],["Penggunaan energi","Energy use","Fasilitas dengan penggunaan energi besar dapat membahas ISO 50001 untuk pencatatan, peninjauan, dan perbaikan kinerja energi.","Energy-intensive facilities can explore ISO 50001 to record, review and improve energy performance."]]) }},
 gudang:{
 intro:{id:'Gudang yang sesuai tidak hanya soal luas dan jarak pengiriman. Jenis barang, tinggi penyimpanan, peralatan, dan akses truk ikut menentukan kesiapan lokasi.',en:'A suitable warehouse involves more than floor area and delivery distances. Goods, storage height, equipment and truck access also shape site readiness.'},
 outcome:{id:'Saat memilih lokasi, menambah kapasitas, atau mengubah distribusi, pengelola memiliki gambaran kesiapan gedung, instalasi, akses, dan tanggung jawab yang perlu dibahas bersama pemilik.',en:'When selecting a site, increasing capacity or changing distribution, operators understand building, installation and access readiness and responsibilities to discuss with the owner.'},
 chapters:{
 bangunan:chapter('photo',[
 ['Kondisi dan penggunaan','Conditions and intended use','Bandingkan rencana penyimpanan, jenis barang, dan kegiatan bongkar muat dengan kondisi serta dokumen PBG dan SLF.','Compare storage plans, goods and loading activities with building conditions and PBG and SLF records.'],
 ['Jika bangunan disewa','For leased buildings','Periksa arsip pemilik sejak awal dan sepakati dokumen serta tindak lanjut yang menjadi tanggung jawab masing-masing.','Review owner records early and agree each party’s records and follow-up responsibilities.']]),
 listrik:chapter('steps',[
 ['Peralatan operasional','Operating equipment','Catat peralatan, kebutuhan daya, dan rencana penggunaannya di dalam gudang.','Record equipment, electrical demand and planned use within the warehouse.'],
 ['Penyimpanan berpendingin','Refrigerated storage','Sistem pendingin menjadi bagian penting dari peninjauan informasi instalasi.','Cooling systems are an important part of installation-information review.'],
 ['Persiapan pemeriksaan','Assessment preparation','Siapkan dokumen instalasi dan koordinasi pemeriksaan SLO Kelistrikan oleh pihak berwenang.','Prepare installation records and coordinate electrical SLO assessment by authorised bodies.']]),
 akses:chapter('flow',[
 ['Truk mendekati lokasi','Truck arrivals','Ukuran kendaraan dan frekuensi pengiriman menjadi bahan kajian dampak lalu lintas melalui Andalalin.','Vehicle size and delivery frequency inform the Andalalin traffic-impact review.'],
 ['Masuk dan mengantre','Entry and queuing','INRIT berkaitan dengan akses keluar-masuk; ruang antre perlu dipikirkan agar kendaraan tidak menumpuk di jalan.','INRIT concerns site access; consider queuing space to avoid vehicles accumulating on the road.'],
 ['Bongkar muat dan keluar','Loading and departure','MRLL membantu pembahasan pengaturan arus, pergerakan di tapak, dan hubungan area bongkar muat.','MRLL supports discussion of traffic arrangements, site movements and loading areas.']]),
 sistem:chapter('standards',[["Alur penanganan barang","Goods-handling processes","ISO 9001 membantu menata penerimaan, penyimpanan, penanganan masalah, sampai pengiriman barang secara konsisten.","ISO 9001 supports consistent receiving, storage, issue handling and dispatch processes."],["Risiko kerja di gudang","Warehouse workplace risks","ISO 45001 membantu membahas risiko dari pergerakan barang, kendaraan, dan peralatan yang digunakan pekerja.","ISO 45001 supports review of risks from moving goods, vehicles and equipment used by workers."]]) }},
 'retail-multi-outlet':{
 intro:{id:'Dari satu toko sampai jaringan cabang, kesiapan tempat usaha dan papan nama perlu ikut dipantau. Kami membantu menyatukan kebutuhan tiap lokasi agar pembukaan dan perubahan outlet lebih mudah disiapkan.',en:'From one shop to a branch network, premises and signage readiness need attention. We help connect site requirements so openings and outlet changes are easier to prepare.'},
 outcome:{id:'Kantor pusat mendapat gambaran kebutuhan per cabang, dokumen yang masih kurang, serta tindak lanjut berdasarkan jadwal pembukaan atau perubahan outlet tanpa berulang kali mengumpulkan informasi yang sama.',en:'Head office gains a view of each branch’s needs, missing records and follow-up against opening or change schedules without repeatedly collecting the same information.'},
 chapters:{
 reklame:chapter('steps',[
 ['Data papan nama','Signage information','Catat lokasi, ukuran, jenis media, periode pemasangan, dan dokumen yang sudah dimiliki.','Record location, dimensions, media type, display period and available documents.'],
 ['Pajak dan izin','Tax and permissions','Pajak reklame dan izin penempatan dibahas sebagai kebutuhan yang berbeda; struktur penyangga tertentu juga perlu peninjauan teknis.','Review advertising tax and placement permission separately; some supporting structures also need technical review.'],
 ['Perubahan dan perpanjangan','Changes and renewals','Perbarui kondisi aktual dan jadwal setiap titik karena ukuran, pemasangan, serta masa berlakunya dapat berbeda.','Update actual conditions and schedules for each site because dimensions, installations and validity periods may differ.']]),
 bangunan:chapter('photo',[
 ['Sewa atau renovasi','Leasing or alterations','PBG dan SLF ditinjau bersama dokumen pemilik, kondisi bangunan, serta penggunaan tempat usaha.','Review PBG and SLF alongside owner records, building conditions and intended business use.'],
 ['Kegiatan di dalam outlet','Outlet activities','Kebutuhan lingkungan mengikuti kegiatan di lokasi, misalnya jenis aktivitas dan fasilitas pendukungnya.','Environmental needs depend on site activities and support facilities.']]),
 akses:chapter('flow',[
 ['Pengunjung datang','Visitor arrivals','Untuk kunjungan kendaraan yang tinggi, bahas akses masuk-keluar dan kondisi jalan sekitar.','For substantial vehicle visits, review entrances, exits and surrounding roads.'],
 ['Parkir dan sirkulasi','Parking and circulation','Data parkir dan pola pergerakan membantu pembahasan kajian lalu lintas yang relevan.','Parking and movement information supports relevant traffic discussions.'],
 ['Pantauan kantor pusat','Head-office visibility','Satukan daftar outlet, arsip, dan rencana pembukaan untuk menentukan kebutuhan setiap lokasi.','Consolidate outlet lists, records and opening plans to identify each location’s requirements.']])}},
 'fasilitas-kesehatan':{
 intro:{id:'Menambah ruang pelayanan, membuka laboratorium, atau memakai bangunan baru perlu dibarengi kesiapan fasilitas pendukung. Kami membantu melihat kebutuhan gedung, lingkungan, akses, dan laboratorium sesuai kegiatan pelayanan.',en:'Adding treatment rooms, opening a laboratory or using a new building also requires support-facility readiness. We review building, environmental, access and laboratory requirements around healthcare activities.'},
 outcome:{id:'Pengelola mengetahui bagian yang perlu disiapkan dan siapa yang menindaklanjutinya. Izin khusus pelayanan kesehatan di luar katalog dibahas terpisah agar batas pendampingan jelas sejak awal.',en:'Operators understand what needs preparation and who follows up. Healthcare operating permits outside the catalogue are discussed separately so the support scope is clear from the outset.'},
 chapters:{
 fasilitas:chapter('photo',[
 ['Ruang dan penggunaan','Spaces and intended use','PBG dan SLF berkaitan dengan dokumen serta kelaikan bangunan untuk rencana pelayanan.','PBG and SLF concern building records and fitness for planned healthcare services.'],
 ['Peralatan dan listrik','Equipment and electricity','SLO Kelistrikan berkaitan dengan kesiapan dokumen dan pemeriksaan instalasi pendukung peralatan.','Electrical SLO concerns document and installation-assessment readiness for supporting equipment.']]),
 lingkungan:chapter('flow',[
 ['Jenis pelayanan','Service types','Mulai dari kapasitas fasilitas dan kegiatan yang menghasilkan air limbah.','Start with facility capacity and activities generating wastewater.'],
 ['Pengolahan yang tersedia','Available treatment','Kenali karakteristik air limbah serta sarana pengolahan yang digunakan.','Identify wastewater characteristics and treatment facilities in use.'],
 ['Kebutuhan dokumen','Document requirements','Bahas dokumen lingkungan, PERTEK Air Limbah, dan SLO Lingkungan apabila berlaku.','Discuss environmental documents, wastewater technical approvals and environmental SLO where applicable.']]),
 akses:chapter('steps',[
 ['Jalan menuju fasilitas','Roads approaching the facility','Kunjungan pasien, pengantar, dan kendaraan layanan menjadi bahan pembahasan dampak lalu lintas.','Patient, visitor and service-vehicle visits inform traffic-impact discussions.'],
 ['Titik turun pasien','Patient drop-off','Pikirkan akses masuk-keluar, titik penurunan pasien, serta pergerakan ambulans.','Consider entrances, patient drop-off and ambulance movements.'],
 ['Parkir dan layanan','Parking and services','Pengaturan sirkulasi mempertimbangkan parkir dan kebutuhan kendaraan pelayanan.','Circulation arrangements consider parking and service-vehicle requirements.']]),
 laboratorium:chapter('flow',[
 ['Sebelum pemeriksaan','Before examination','Penanganan dan pencatatan sampel menjadi bagian dari proses yang ditinjau.','Sample handling and records form part of the process review.'],
 ['Selama pemeriksaan','During examination','Tinjau proses pemeriksaan, kompetensi personel, dan pengendalian mutu laboratorium medik.','Review examination processes, personnel competence and medical laboratory quality controls.'],
 ['Setelah pemeriksaan','After examination','ISO 15189 juga mencakup kesiapan catatan serta proses penyampaian hasil sesuai ruang lingkupnya.','ISO 15189 support also reviews records and result-reporting processes within scope.']])}},
 hotel:{
 intro:{id:'Kamar, dapur, laundry, ballroom, dan fasilitas rekreasi saling terhubung. Saat hotel dibuka atau dikembangkan, kami membantu melihat kesiapan bangunan, lingkungan, akses tamu, dan sistem operasionalnya.',en:'Rooms, kitchens, laundry, ballrooms and recreation facilities are connected. During openings or development, we help review buildings, environment, guest access and operating systems.'},
 outcome:{id:'Kebutuhan yang relevan dipetakan menjadi langkah persiapan, sehingga pengelola lebih mudah membagi pekerjaan antartim saat membuka hotel, menambah kamar, atau mengembangkan fasilitas.',en:'Relevant requirements become preparation steps, helping operators coordinate teams when opening a hotel, adding rooms or developing facilities.'},
 chapters:{
 fasilitas:chapter('photo',[
 ['Rencana pengembangan','Development plans','Penambahan kamar, ruang pertemuan, atau fasilitas rekreasi perlu dibaca bersama kondisi dan dokumen bangunan.','Review new rooms, meeting spaces or recreational facilities against building conditions and records.'],
 ['Kesiapan fasilitas','Facility readiness','PBG dan SLF mendukung pembahasan dokumen serta kelaikan bangunan; kebutuhan listrik juga ditinjau bila berubah.','PBG and SLF support review of building documentation and fitness; review electrical requirements where they change.']]),
 lingkungan:chapter('flow',[
 ['Kamar, dapur, laundry','Rooms, kitchen and laundry','Berbagai kegiatan hotel memengaruhi penggunaan air serta jumlah air limbah yang dihasilkan.','Hotel activities affect water consumption and wastewater volumes.'],
 ['Kapasitas bertambah','Increasing capacity','Tambahan kamar atau laundry perlu diperiksa pengaruhnya terhadap sistem pengolahan.','Review how extra rooms or laundry affect treatment systems.'],
 ['Dokumen dan pengelolaan','Documents and management','Bandingkan kondisi fasilitas dengan dokumen lingkungan serta kebutuhan persetujuan teknis.','Compare facility conditions with environmental records and technical-approval needs.']]),
 akses:chapter('steps',[
 ['Acara dan jam kunjungan','Events and arrival times','Ballroom dan ruang acara dapat meningkatkan pergerakan kendaraan pada waktu tertentu.','Ballrooms and event spaces can increase traffic at particular times.'],
 ['Bus dan penurunan tamu','Buses and guest drop-off','Lihat akses bus, area penurunan penumpang, dan hubungan pintu masuk dengan jalan sekitar.','Review bus access, passenger drop-off and entrance connections to surrounding roads.'],
 ['Parkir dan kendaraan layanan','Parking and service vehicles','Bahas sirkulasi parkir serta pergerakan kendaraan operasional dan layanan.','Discuss parking circulation and operational and service-vehicle movements.']]),
 operasional:chapter('standards',[["Kegiatan dapur","Kitchen activities","ISO 22000 membantu penataan keamanan pangan, mulai dari penanganan bahan, penyimpanan, sampai proses pengolahan di dapur.","ISO 22000 supports food safety controls from ingredient handling and storage through kitchen processing."],["Pemakaian energi","Energy consumption","ISO 50001 berkaitan dengan pencatatan penggunaan listrik dan energi lain, peninjauan datanya, serta penentuan bagian yang perlu diperbaiki.","ISO 50001 concerns recording electricity and other energy use, reviewing the data and identifying improvement priorities."]])}}
};
