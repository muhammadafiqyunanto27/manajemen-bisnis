// Materi Persiapan Tes Lisan Manajemen Bisnis
// 7 topik: bisnis plan, BMC, masalah bisnis, etika bisnis, active income,
// permodalan & manajemen keuangan, pengembangan investasi.
// Sumber utama: file PPT kuliah (BMC, Masalah & Hambatan Bisnis, Gagasan Usaha,
// Manajemen Keuangan) + referensi pendukung yang dicantumkan di tiap topik.

export interface IstilahLisan {
	nama: string;
	apa: string;
	isi: string[];
}

export interface QaLisan {
	tanya: string;
	jawab: string;
}

export interface KasusLisan {
	judul: string;
	jenis: 'Materi PPT' | 'Referensi' | 'Ilustrasi';
	konteks: string;
	pelajaran: string[];
}

export interface SumberLisan {
	label: string;
	href?: string;
	catatan?: string;
}

export interface TopikLisan {
	n: number;
	judul: string;
	desc: string;
	poin: string[];
	istilah: IstilahLisan[];
	kasus: KasusLisan[];
	qa: QaLisan[];
	sumber: SumberLisan[];
}

export const tesLisan: TopikLisan[] = [
	{
		n: 1,
		judul: 'Bisnis Plan',
		desc: 'Pengertian, fungsi, sistematika, dan cara menyusun rencana bisnis yang layak',
		poin: [
			'<strong>Business plan</strong> adalah dokumen tertulis yang menjelaskan tujuan bisnis, pasar, produk, strategi pemasaran, operasional, tim, dan proyeksi keuangan dalam periode tertentu.',
			'Fungsinya: <strong>peta jalan</strong> (roadmap), alat komunikasi ke investor/kreditor, alat kontrol & evaluasi, dan cara meminimalkan risiko sebelum uang dikeluarkan.',
			'Sistematika dari materi kuliah: <strong>Halaman Judul → Daftar Isi → Abstraksi → Bab I Latar Belakang Usaha & Misi → Bab II Pasar & Pemasaran → Bab III Produksi & Operasi → Bab IV Bentuk Usaha & Organisasi → Bab V Keuangan → Bab VI Penutup → Lampiran</strong>.',
			'Business plan yang baik bersifat <strong>realistis, terukur, berbasis data, ringkas, dan fleksibel</strong> — bukan sekadar dokumen tebal yang tidak dipakai. Versi lengkap biasanya 15–25 halaman; versi <i>lean</i> cukup satu halaman.',
			'Hubungan dengan BMC: <strong>BMC = kerangka satu halaman</strong> untuk merancang model bisnis; <strong>business plan = penjabaran lengkap</strong> dari BMC ke dalam strategi dan angka.',
			'Kesalahan umum: proyeksi terlalu optimis, tidak ada riset pasar, target pasar kabur, lupa arus kas, tidak punya rencana cadangan (plan B), dan rencana tidak pernah ditinjau ulang.',
			'Rencana yang berguna adalah rencana yang <strong>dipakai untuk mengambil keputusan</strong>: punya tonggak kemajuan (milestone), asumsi yang diuji, dan jadwal evaluasi — bukan dokumen sekali jadi.',
		],
		istilah: [
			{
				nama: 'Ringkasan Eksekutif (Executive Summary)',
				apa: 'Bagian pembuka yang merangkum seluruh rencana bisnis secara singkat; biasanya dibaca pertama oleh investor.',
				isi: [
					'Masalah/peluang yang diambil',
					'Produk atau jasa dan keunggulannya',
					'Target pasar dan model pendapatan',
					'Kebutuhan modal dan proyeksi hasil',
				],
			},
			{
				nama: 'Analisis SWOT',
				apa: 'Alat untuk memetakan kondisi bisnis dari dalam dan luar.',
				isi: [
					'Strengths — kekuatan internal',
					'Weaknesses — kelemahan internal',
					'Opportunities — peluang eksternal',
					'Threats — ancaman eksternal',
				],
			},
			{
				nama: 'Proyeksi Keuangan',
				apa: 'Perkiraan angka keuangan ke depan yang menunjukkan apakah bisnis layak dan kapan balik modal.',
				isi: [
					'Laporan laba rugi — pendapatan, biaya, laba',
					'Proyeksi arus kas — uang masuk & keluar',
					'Neraca — aset, utang, modal',
					'Titik impas (BEP) — kapan pendapatan menutup biaya',
				],
			},
			{
				nama: 'SMART',
				apa: 'Kriteria tujuan agar rencana bisnis bisa dijalankan dan diukur.',
				isi: [
					'Specific — jelas dan spesifik',
					'Measurable — bisa diukur',
					'Achievable — realistis dicapai',
					'Relevant — relevan dengan tujuan bisnis',
					'Time-bound — punya batas waktu',
				],
			},
			{
				nama: 'Milestone (Tonggak Kemajuan)',
				apa: 'Target antara yang menandai kemajuan rencana; dipakai agar rencana tidak hanya berhenti di dokumen.',
				isi: [
					'Tonggak pasar — jumlah pelanggan atau penjualan',
					'Tonggak produk — versi yang siap dijual',
					'Tonggak tim — peran kunci yang sudah terisi',
					'Tonggak pendanaan — modal yang sudah diperoleh',
				],
			},
			{
				nama: 'Asumsi Kritis',
				apa: 'Anggapan yang paling menentukan berhasil-tidaknya rencana dan harus diuji lebih dulu.',
				isi: [
					'Permintaan pasar benar-benar ada',
					'Harga yang mau dibayar pelanggan',
					'Biaya produksi & akuisisi pelanggan',
					'Kecepatan penjualan berulang',
				],
			},
		],
		kasus: [
			{
				judul: 'Urutan bab bisnis plan menurut materi kuliah',
				jenis: 'Materi PPT',
				konteks:
					'File PPT <i>Merancang Ide Bisnis dengan Pendekatan BMC</i> memberi sistematika resmi: halaman judul, daftar isi, abstraksi, lalu Bab I latar belakang & misi, Bab II pasar & pemasaran, Bab III produksi & operasi, Bab IV bentuk usaha & organisasi, Bab V keuangan, Bab VI penutup, dan lampiran. Urutan ini bukan formalitas: tiap bab menjawab pertanyaan yang berbeda, dari “mengapa usaha ini ada” sampai “berapa uang yang dibutuhkan”.',
				pelajaran: [
					'Jangan melompat ke proyeksi keuangan sebelum pasar, produk, dan operasi jelas.',
					'Latar belakang & misi harus nyambung dengan strategi pasar dan angka di Bab V.',
					'Lampiran dipakai untuk data pendukung (survei, rincian biaya, surat izin), bukan tempat menyembunyikan asumsi.',
				],
			},
			{
				judul: 'Lima jebakan bisnis plan yang tidak dipakai',
				jenis: 'Materi PPT',
				konteks:
					'PPT yang sama mendaftar kelemahan penyusunan bisnis plan: terlambat meninjau ulang dan tidak melihat tonggak kemajuan, kurang komitmen, gagal belajar dari pengalaman, tidak ada integrasi antar aspek, serta bertele-tele atau terlalu padat. Akibatnya rencana hanya menjadi syarat administratif, bukan alat kerja.',
				pelajaran: [
					'Tetapkan jadwal review (misalnya tiap kuartal) dan bandingkan realisasi dengan rencana.',
					'Ringkas bagian yang tidak membantu keputusan; gunakan lampiran untuk detail.',
					'Integrasikan pasar–operasi–keuangan: perubahan di satu aspek harus terlihat dampaknya di aspek lain.',
				],
			},
			{
				judul: 'Rencana yang dipakai tumbuh lebih cepat',
				jenis: 'Referensi',
				konteks:
					'Investopedia merangkum riset University of Oregon bahwa bisnis yang memiliki rencana tertulis tumbuh sekitar 30% lebih cepat, dan survei Harvard Business Review menemukan perencana formal 16% lebih mungkin mencapai kelayakan usaha. Catatan pentingnya: rencana harus fleksibel dan ditinjau minimal setahun sekali — atau tiap kuartal — karena asumsi pasar bisa berubah.',
				pelajaran: [
					'Yang membedakan bukan tebalnya dokumen, tetapi keputusan yang diambil dari rencana itu.',
					'Perbarui asumsi saat ada bukti baru; jangan pertahankan angka lama karena gengsi.',
					'Ukur tonggak kemajuan, bukan hanya hasil akhir.',
				],
			},
		],
		qa: [
			{
				tanya: 'Apa itu business plan dan mengapa penting?',
				jawab: 'Business plan adalah dokumen tertulis yang merangkum tujuan, strategi, pasar, operasional, dan keuangan bisnis. Penting karena menjadi peta jalan, alat komunikasi ke investor/kreditor, serta alat kontrol agar bisnis tidak berjalan tanpa arah.',
			},
			{
				tanya: 'Apa saja komponen utama business plan?',
				jawab: 'Ringkasan eksekutif, latar belakang & visi-misi, analisis pasar dan pesaing, produk/value proposition, strategi pemasaran, rencana operasional, manajemen & SDM, proyeksi keuangan, serta analisis risiko dan mitigasinya.',
			},
			{
				tanya: 'Apa bedanya business plan dengan BMC?',
				jawab: 'BMC adalah kerangka satu halaman berisi 9 blok untuk merancang model bisnis secara ringkas. Business plan adalah dokumen lengkap yang menjabarkan BMC menjadi strategi, jadwal, dan angka keuangan.',
			},
			{
				tanya: 'Bagaimana membuat proyeksi keuangan sederhana?',
				jawab: 'Mulai dari estimasi penjualan, kurangi biaya tetap dan biaya variabel, lalu hitung laba. Susun juga arus kas dan titik impas (BEP). Gunakan asumsi yang realistis dan bandingkan dengan data pasar, bukan angka optimis semata.',
			},
			{
				tanya: 'Mengapa bisnis plan sering tidak dipakai?',
				jawab: 'Karena tidak pernah ditinjau ulang, tidak punya milestone, kurang komitmen, tidak terintegrasi antar aspek, dan terlalu panjang sehingga sulit dijalankan. Rencana harus ringkas, terukur, dan diperbarui saat kondisi berubah.',
			},
		],
		sumber: [
			{
				label: 'Investopedia — Business Plan',
				href: 'https://www.investopedia.com/terms/b/business-plan.asp',
				catatan: 'komponen rencana, versi lean, alasan rencana gagal, dan temuan riset.',
			},
			{
				label: 'File PPT kuliah — Merancang Ide Bisnis dengan Pendekatan BMC',
				catatan: 'sistematika bisnis plan dan daftar kelemahan penyusunannya.',
			},
		],
	},
	{
		n: 2,
		judul: 'BMC (Business Model Canvas)',
		desc: 'Sembilan blok model bisnis, cara mengisi, dan Value Proposition Canvas',
		poin: [
			'<strong>BMC</strong> adalah alat manajemen strategis satu halaman untuk menggambarkan, menganalisis, dan merancang model bisnis; dipopulerkan oleh <strong>Alexander Osterwalder & Yves Pigneur</strong> dalam <i>Business Model Generation</i>.',
			'Sembilan blok: <strong>Customer Segments, Value Propositions, Channels, Customer Relationships, Revenue Streams, Key Resources, Key Activities, Key Partnerships, dan Cost Structure</strong>.',
			'Sisi kanan = pasar & pelanggan (bagaimana nilai disampaikan); sisi kiri = operasional & efisiensi (bagaimana nilai diciptakan); tengah = value proposition; bawah = struktur biaya dan sumber pendapatan.',
			'Urutan pengisian praktis: <strong>Customer Segments → Value Proposition → Channels & Relationships → Revenue Streams → Key Resources, Activities & Partnerships → Cost Structure</strong>.',
			'<strong>Value Proposition Canvas (VPC)</strong> memastikan produk benar-benar cocok dengan pelanggan: Customer Profile (jobs, pains, gains) dipetakan ke Value Map (products/services, pain relievers, gain creators).',
			'Kanvas adalah <strong>klaim/hipotesis, bukan rencana final</strong>: beri tanggal & versi, uji tiap blok ke pelanggan nyata, lalu gambar ulang saat bukti berubah.',
			'Kesalahan umum: mengisi semua blok tanpa data, value proposition terlalu umum, mengabaikan struktur biaya, dan tidak pernah menguji asumsi.',
		],
		istilah: [
			{
				nama: 'Customer Segments',
				apa: 'Kelompok pelanggan yang dilayani bisnis.',
				isi: [
					'Siapa pelanggan utamanya',
					'Kebutuhan & karakteristik mereka',
					'Mass market, niche, segmented, atau multi-sided',
				],
			},
			{
				nama: 'Value Propositions',
				apa: 'Nilai atau masalah yang diselesaikan produk bagi pelanggan.',
				isi: [
					'Produk/jasa yang ditawarkan',
					'Masalah pelanggan yang diatasi (pain reliever)',
					'Manfaat yang diciptakan (gain creator)',
					'Alasan memilih produk ini, bukan pesaing',
				],
			},
			{
				nama: 'Channels & Customer Relationships',
				apa: 'Cara nilai disampaikan dan cara hubungan dengan pelanggan dijaga.',
				isi: [
					'Saluran penjualan & distribusi (online/offline)',
					'Saluran komunikasi & promosi',
					'Jenis hubungan: personal, self-service, komunitas',
					'Strategi retensi & loyalitas',
				],
			},
			{
				nama: 'Revenue Streams & Cost Structure',
				apa: 'Dari mana uang masuk dan ke mana uang keluar.',
				isi: [
					'Sumber pendapatan: penjualan, langganan, sewa, lisensi, komisi',
					'Model harga & target margin',
					'Biaya tetap & biaya variabel',
					'Ekonomi biaya: cost-driven atau value-driven',
				],
			},
			{
				nama: 'Key Resources, Activities & Partnerships',
				apa: 'Aset, aktivitas inti, dan mitra yang membuat model bisnis berjalan.',
				isi: [
					'Sumber daya: manusia, fisik, intelektual, finansial',
					'Aktivitas kunci: produksi, pemasaran, layanan, distribusi',
					'Mitra kunci: pemasok, distributor, partner teknologi',
					'Alasan bermitra: efisiensi biaya, akses pasar, risiko',
				],
			},
			{
				nama: 'Nobel Purpose',
				apa: 'Tujuan mulia usaha — alasan keberadaan bisnis yang bermanfaat bagi masyarakat, bukan hanya mengejar laba (istilah dari materi BMC).',
				isi: [
					'Dampak yang ingin diciptakan',
					'Masalah sosial/pelanggan yang ingin diselesaikan',
					'Kompas saat menghadapi pilihan sulit',
					'Bahan untuk merumuskan visi & misi',
				],
			},
			{
				nama: 'Kanvas sebagai Hipotesis',
				apa: 'Cara memakai BMC sebagai daftar asumsi yang harus diuji, bukan gambar rapi yang langsung dipercaya.',
				isi: [
					'Tulis asumsi pada tiap blok',
					'Uji lewat wawancara, prototipe, atau penjualan kecil',
					'Catat tanggal & versi kanvas',
					'Perbarui blok yang terbukti salah',
				],
			},
		],
		kasus: [
			{
				judul: 'Aksesoris rambut online untuk perempuan 18–25',
				jenis: 'Materi PPT',
				konteks:
					'PPT BMC memberi contoh bisnis online penjual aksesoris rambut. Segmen yang dipilih: perempuan usia 18–25 yang suka berdandan. Hubungan dengan pelanggan dibangun lewat tips dan tutorial perawatan rambut, sedangkan saluran utamanya media sosial dengan bahasa yang dekat dengan kaum milenial.',
				pelajaran: [
					'Segmen yang spesifik menentukan channel, gaya konten, dan cara menjaga hubungan.',
					'Value proposition harus menjawab kebutuhan segmen itu, bukan “semua orang”.',
					'Jika segmen diubah (misalnya ke usia 40+), channel dan kontennya juga harus berubah.',
				],
			},
			{
				judul: 'VPC: dari keluhan pelanggan menjadi fitur',
				jenis: 'Ilustrasi',
				konteks:
					'Dengan kerangka VPC dari PPT: pelanggan aksesoris rambut punya <i>jobs</i> tampil rapi tanpa repot, <i>pains</i> rambut mudah tertarik atau jepitan cepat patah, dan <i>gains</i> ingin gaya cepat serta tahan lama. Value map-nya: jepitan anti-slip, bahan lembut tidak menarik rambut (pain reliever), dan tutorial tiga gaya dalam satu menit (gain creator).',
				pelajaran: [
					'Mulai dari pekerjaan & keluhan pelanggan, baru rancang produk.',
					'Setiap fitur harus bisa dijelaskan sebagai pain reliever atau gain creator.',
					'Uji prototipe ke segmen nyata sebelum produksi banyak.',
				],
			},
			{
				judul: 'Kemitraan sebagai inti model: Triumph dan Coca-Cola',
				jenis: 'Materi PPT',
				konteks:
					'Dari PPT <i>Gagasan Usaha</i>: PT Great River memegang lisensi memproduksi pakaian dalam Triumph dari Jerman (waralaba nama dagang), sementara Coca-Cola, Sprite, dan Fanta memakai waralaba distribusi produk. Di kedua contoh, mitra dan saluran distribusi bukan pelengkap — mereka justru bagian inti dari model bisnis.',
				pelajaran: [
					'Key Partners & Channels bisa menjadi sumber keunggulan, bukan hanya blok administratif.',
					'Model lisensi menghasilkan pendapatan dari merek dan hak produksi.',
					'Pilih mitra berdasarkan akses pasar, kapasitas, dan kesesuaian standar.',
				],
			},
			{
				judul: 'Kanvas yang tidak pernah diuji',
				jenis: 'Referensi',
				konteks:
					'Strategyzer, pembuat BMC, menegaskan bahwa kanvas adalah <i>klaim</i>, bukan rencana. Kanvas perlu diberi tanggal dan versi, diuji ke pelanggan, lalu digambar ulang saat bukti baru muncul. Banyak tim mengisi sembilan blok sekali, merasa selesai, dan tidak pernah memperbaruinya.',
				pelajaran: [
					'Setiap blok berisi asumsi; asumsi tanpa bukti hanya cerita.',
					'Uji blok paling berisiko lebih dulu (biasanya segmen & value proposition).',
					'Simpan riwayat versi kanvas agar terlihat perubahan asumsi.',
				],
			},
		],
		qa: [
			{
				tanya: 'Sebutkan 9 blok Business Model Canvas.',
				jawab: 'Customer Segments, Value Propositions, Channels, Customer Relationships, Revenue Streams, Key Resources, Key Activities, Key Partnerships, dan Cost Structure.',
			},
			{
				tanya: 'Apa itu value proposition?',
				jawab: 'Value proposition adalah nilai yang ditawarkan produk/jasa untuk menyelesaikan masalah atau memenuhi kebutuhan pelanggan — alasan pelanggan memilih bisnis kita dibanding pesaing.',
			},
			{
				tanya: 'Bagaimana cara mengisi BMC?',
				jawab: 'Mulai dari pelanggan (Customer Segments), lalu value proposition, saluran dan hubungan pelanggan, sumber pendapatan, sumber daya & aktivitas kunci, mitra, terakhir struktur biaya. Isi berdasarkan data dan uji asumsinya.',
			},
			{
				tanya: 'Apa itu Value Proposition Canvas?',
				jawab: 'Alat pelengkap BMC untuk mencocokkan produk dengan pelanggan. Sisi pelanggan berisi jobs (tugas), pains (kesulitan), dan gains (keinginan); sisi produk berisi produk/jasa, pain relievers, dan gain creators.',
			},
			{
				tanya: 'Mengapa BMC disebut klaim, bukan rencana?',
				jawab: 'Karena isi kanvas adalah dugaan tentang pelanggan, nilai, dan biaya yang belum tentu benar. Kanvas harus diuji, diberi versi, dan diperbarui berdasarkan bukti dari pelanggan dan operasional.',
			},
		],
		sumber: [
			{
				label: 'Strategyzer — The Business Model Canvas',
				href: 'https://www.strategyzer.com/library/the-business-model-canvas',
				catatan: 'sembilan blok, cara membaca kanvas, dan prinsip “klaim, bukan rencana”.',
			},
			{
				label: 'File PPT kuliah — Merancang Ide Bisnis dengan Pendekatan BMC',
				catatan: 'contoh segmen aksesoris rambut, VPC, dan Nobel Purpose.',
			},
			{
				label: 'File PPT kuliah — Gagasan Usaha',
				catatan: 'contoh waralaba Triumph dan distribusi Coca-Cola.',
			},
		],
	},
	{
		n: 3,
		judul: 'Masalah Bisnis',
		desc: 'Masalah & hambatan yang paling sering muncul beserta solusinya',
		poin: [
			'Masalah bisnis adalah hambatan yang mengganggu operasional atau pertumbuhan; bisa berasal dari <strong>internal</strong> (modal, SDM, manajemen) maupun <strong>eksternal</strong> (persaingan, regulasi, ekonomi).',
			'<strong>Permodalan terbatas</strong> → investor, crowdfunding, pinjaman bank, jual saham, atau kredit usaha; dampingi dengan anggaran realistis dan pengelolaan arus kas.',
			'<strong>Persaingan ketat</strong> → analisis kompetitor, diferensiasi kualitas/harga/fitur, dan pemasaran digital (SEO, Google Ads, Facebook Ads).',
			'<strong>Karyawan sulit dicari & dipertahankan</strong> → kompensasi/benefit kompetitif, budaya kerja sehat, dan jenjang karier yang jelas.',
			'<strong>Manajemen waktu & skalabilitas</strong> → kalender digital, prioritas, delegasi, serta sistem/SOP; pertumbuhan tetap butuh sumber daya dan modal yang cukup.',
			'<strong>Layanan pelanggan buruk</strong> → respons empatik, chatbot/tiket, komunikasi lewat email/medsos, dan tindak lanjut yang tuntas.',
			'<strong>Perubahan tren & teknologi</strong> → survei/analisis pasar rutin, adaptasi teknologi, investasi hardware/software mutakhir, dan anggaran pemeliharaan.',
			'<strong>Kurangnya inovasi</strong> → anggaran riset & pengembangan, umpan balik pelanggan, dan kolaborasi dengan pihak lain.',
			'<strong>Ketidakstabilan ekonomi & gangguan pasokan</strong> → diversifikasi pendapatan/pasar, beberapa pemasok, dan rencana darurat.',
			'Alat bantu menemukan akar masalah: <strong>SWOT, 5 Whys, diagram fishbone, dan analisis akar masalah (root cause analysis)</strong>.',
		],
		istilah: [
			{
				nama: 'Hambatan Internal',
				apa: 'Hambatan yang berasal dari dalam perusahaan dan relatif bisa dikendalikan.',
				isi: [
					'Keterbatasan modal',
					'SDM kurang berkualitas atau kurang motivasi',
					'Manajemen & sistem kerja tidak efektif',
					'Produk kurang inovatif',
				],
			},
			{
				nama: 'Hambatan Eksternal',
				apa: 'Hambatan dari luar perusahaan yang harus diantisipasi.',
				isi: [
					'Persaingan usaha',
					'Perubahan tren & selera pasar',
					'Regulasi pemerintah',
					'Kondisi ekonomi & politik',
					'Perkembangan teknologi',
				],
			},
			{
				nama: '5 Whys',
				apa: 'Teknik mencari akar masalah dengan bertanya “mengapa” berulang kali.',
				isi: [
					'Identifikasi masalah yang terlihat',
					'Tanya mengapa terjadi (1)',
					'Lanjutkan sampai akar penyebabnya',
					'Buat solusi pada akar, bukan gejalanya',
				],
			},
			{
				nama: 'Root Cause Analysis',
				apa: 'Pendekatan sistematis untuk menemukan penyebab dasar, bukan hanya gejala yang terlihat.',
				isi: [
					'Kumpulkan data & kronologi kejadian',
					'Gunakan 5 Whys atau fishbone',
					'Pisahkan penyebab langsung & penyebab dasar',
					'Uji solusi, lalu pantau apakah masalah berulang',
				],
			},
			{
				nama: 'Diferensiasi',
				apa: 'Keunggulan yang membuat produk dipilih dibanding pesaing.',
				isi: [
					'Kualitas, harga, fitur, atau layanan',
					'Pengalaman & kecepatan layanan',
					'Merek dan kepercayaan',
					'Harus sulit ditiru agar bertahan',
				],
			},
			{
				nama: 'Skalabilitas',
				apa: 'Kemampuan bisnis tumbuh tanpa kenaikan biaya yang sebanding.',
				isi: [
					'Sistem & SOP yang terdokumentasi',
					'Otomasi dan teknologi',
					'Tim yang bisa didelegasikan',
					'Modal kerja yang cukup untuk tumbuh',
				],
			},
		],
		kasus: [
			{
				judul: 'Modal habis di tengah jalan',
				jenis: 'Materi PPT',
				konteks:
					'PPT <i>Masalah dan Hambatan Bisnis</i> menempatkan permodalan sebagai masalah paling umum. Solusi yang didaftar: investor, crowdfunding, pinjaman bank, menjual saham, anggaran realistis, dan pengelolaan arus kas. Masalahnya sering bukan sekadar “uang kurang”, tetapi uang habis untuk aset sebelum operasional berjalan.',
				pelajaran: [
					'Pisahkan modal investasi (aset) dan modal kerja (operasional harian).',
					'Cocokkan jenis dana dengan kebutuhan: utang jangka pendek jangan dipakai untuk aset jangka panjang.',
					'Jaga arus kas dengan anggaran realistis dan proyeksi bulanan.',
				],
			},
			{
				judul: 'Kalah bersaing karena hanya menurunkan harga',
				jenis: 'Materi PPT',
				konteks:
					'Untuk persaingan ketat, materi menyarankan analisis kompetitor, diferensiasi kualitas/harga/fitur, dan pemasaran digital yang terukur. Perang harga tanpa struktur biaya yang sehat hanya menurunkan margin; pelanggan juga bisa pindah lagi ke pesaing yang lebih murah.',
				pelajaran: [
					'Pahami biaya sendiri sebelum ikut perang harga.',
					'Cari diferensiasi yang relevan bagi segmen, bukan sekadar lebih murah.',
					'Ukur hasil pemasaran digital (biaya akuisisi, konversi), bukan hanya klik.',
				],
			},
			{
				judul: 'Keluhan “two thumbs down” yang dijadikan data',
				jenis: 'Materi PPT',
				konteks:
					'PPT <i>Gagasan Usaha</i> menceritakan pelanggan yang kecewa dan menulis “two thumbs down” atau kapok. Perusahaan mengundang pelanggan tersebut, memberi voucher, mewawancarainya, merangkulnya, lalu memakai masukannya sebagai data untuk memperbaiki sistem — bukan membela diri atau menghapus komentar.',
				pelajaran: [
					'Keluhan adalah riset pasar gratis; yang mahal adalah pelanggan yang pergi diam-diam.',
					'Respons cepat dan empatik lebih penting daripada janji sempurna.',
					'Tindak lanjuti sampai akar masalahnya, lalu cek apakah keluhan serupa berhenti.',
				],
			},
			{
				judul: 'Satu karyawan kunci menguasai semuanya',
				jenis: 'Ilustrasi',
				konteks:
					'Sebuah usaha kecil menggantungkan pencatatan pesanan, resep, dan hubungan pelanggan pada satu orang. Saat orang itu keluar, operasional lumpuh selama berminggu-minggu. Kasus ini menggambarkan hambatan internal berupa sistem kerja yang tidak terdokumentasi.',
				pelajaran: [
					'Buat SOP dan dokumentasi untuk proses yang kritikal.',
					'Latih lebih dari satu orang untuk peran kunci.',
					'Bangun sistem dan delegasi sebelum bisnis membesar.',
				],
			},
		],
		qa: [
			{
				tanya: 'Apa masalah bisnis yang paling umum?',
				jawab: 'Modal terbatas, persaingan ketat, perubahan tren pasar, kurang inovasi, layanan pelanggan buruk, masalah SDM, ketidakstabilan ekonomi, gangguan pasokan, kendala regulasi, dan teknologi yang berubah cepat.',
			},
			{
				tanya: 'Bagaimana mengatasi permodalan yang terbatas?',
				jawab: 'Cari investor atau mitra, gunakan crowdfunding, ajukan pinjaman/kredit usaha, jual sebagian saham, atau mulai dari skala kecil dengan arus kas yang sehat.',
			},
			{
				tanya: 'Apa bedanya masalah dan hambatan bisnis?',
				jawab: 'Masalah adalah gangguan yang sudah terjadi dan harus diselesaikan; hambatan adalah kondisi yang membatasi atau memperlambat bisnis. Keduanya bisa internal maupun eksternal.',
			},
			{
				tanya: 'Bagaimana menangani keluhan pelanggan?',
				jawab: 'Respons cepat dan empatik, dengarkan tanpa membela diri, beri solusi konkret, catat sebagai data, lalu perbaiki akar masalahnya agar keluhan tidak berulang.',
			},
		],
		sumber: [
			{
				label: 'File PPT kuliah — Masalah dan Hambatan Bisnis',
				catatan: 'daftar masalah umum, hambatan internal/eksternal, dan solusinya.',
			},
			{
				label: 'File PPT kuliah — Gagasan Usaha',
				catatan: 'kasus penanganan keluhan pelanggan.',
			},
		],
	},
	{
		n: 4,
		judul: 'Etika Bisnis',
		desc: 'Standar moral dalam berusaha: prinsip, pendekatan, manfaat, pelanggaran, dan CSR',
		poin: [
			'<strong>Etika bisnis</strong> adalah standar nilai dan moral tentang benar-salah dalam menjalankan usaha; tidak cukup hanya legal, tetapi juga harus jujur, adil, dan bertanggung jawab.',
			'Lima prinsip dari referensi etika bisnis: <strong>otonomi, kejujuran, keadilan, saling menguntungkan, dan integritas moral</strong>.',
			'Tiga pendekatan pengambilan keputusan etis: <strong>utilitarian</strong> (manfaat terbesar dengan biaya terkecil), <strong>individual rights</strong> (hak dasar setiap pihak dihormati), dan <strong>justice</strong> (kedudukan setara & perlakuan adil).',
			'Tiga level: <strong>makro</strong> (sistem ekonomi), <strong>meso</strong> (kebijakan & praktik perusahaan), dan <strong>mikro</strong> (perilaku individu karyawan).',
			'Manfaat: membangun kepercayaan & reputasi, meningkatkan loyalitas pelanggan, mengurangi risiko hukum, menarik investor dan talenta, serta menjaga keberlanjutan bisnis.',
			'Pelanggaran umum: iklan menyesatkan, produk tidak aman, suap/korupsi, eksploitasi tenaga kerja, pencemaran lingkungan, penyalahgunaan data, dan <i>greenwashing</i>.',
			'<strong>CSR</strong> (Corporate Social Responsibility) dan <strong>ESG</strong> (Environmental, Social, Governance) adalah wujud tanggung jawab perusahaan terhadap masyarakat dan lingkungan. Konsep <strong>triple bottom line</strong>: profit, people, planet.',
			'CSR bukan sekadar sumbangan: menurut WBCSD, CSR adalah komitmen dunia usaha untuk bertindak etis, berkontribusi pada pembangunan ekonomi, dan meningkatkan taraf hidup pekerja serta keluarganya.',
			'Cara menegakkan etika: kode etik, pelatihan, teladan pemimpin, sistem pelaporan pelanggaran (whistleblowing), audit, dan sanksi yang jelas.',
		],
		istilah: [
			{
				nama: 'Kode Etik (Code of Conduct)',
				apa: 'Pedoman tertulis tentang perilaku yang boleh dan tidak boleh dilakukan di perusahaan.',
				isi: [
					'Nilai & prinsip perusahaan',
					'Aturan hubungan dengan pelanggan, pemasok, dan pesaing',
					'Larangan benturan kepentingan & suap',
					'Sanksi atas pelanggaran',
				],
			},
			{
				nama: 'CSR (Corporate Social Responsibility)',
				apa: 'Tanggung jawab perusahaan terhadap dampak sosial dan lingkungan dari kegiatannya.',
				isi: [
					'Program sosial & pemberdayaan masyarakat',
					'Kepedulian lingkungan',
					'Praktik ketenagakerjaan yang adil',
					'Laporan keberlanjutan (sustainability report)',
				],
			},
			{
				nama: 'ESG',
				apa: 'Kerangka penilaian keberlanjutan perusahaan dari sisi lingkungan, sosial, dan tata kelola.',
				isi: [
					'Environmental — dampak lingkungan',
					'Social — hubungan dengan karyawan & masyarakat',
					'Governance — tata kelola & transparansi',
				],
			},
			{
				nama: 'Triple Bottom Line',
				apa: 'Kerangka bahwa perusahaan dinilai dari tiga hal sekaligus, bukan hanya laba.',
				isi: [
					'Profit — keuntungan ekonomi',
					'People — kesejahteraan karyawan & masyarakat',
					'Planet — dampak lingkungan',
				],
			},
			{
				nama: 'Whistleblowing System',
				apa: 'Saluran bagi karyawan atau pihak lain untuk melaporkan pelanggaran secara aman.',
				isi: [
					'Saluran pelaporan yang terlindungi',
					'Jaminan kerahasiaan pelapor',
					'Proses investigasi',
					'Tindak lanjut & sanksi',
				],
			},
			{
				nama: 'Benturan Kepentingan',
				apa: 'Situasi ketika kepentingan pribadi memengaruhi keputusan yang seharusnya objektif.',
				isi: [
					'Contoh: memilih pemasok milik keluarga',
					'Deklarasikan konflik sejak awal',
					'Hindari pengambilan keputusan terkait',
					'Gunakan tender & pihak independen',
				],
			},
			{
				nama: 'Greenwashing',
				apa: 'Klaim ramah lingkungan yang berlebihan atau tidak didukung bukti.',
				isi: [
					'Klaim harus spesifik & terukur',
					'Sertifikasi dan data pendukung',
					'Hindari gambar “hijau” tanpa perubahan nyata',
					'Risiko reputasi & hukum',
				],
			},
		],
		kasus: [
			{
				judul: 'Enron: laporan keberlanjutan tanpa budaya etika',
				jenis: 'Referensi',
				konteks:
					'Artikel TJSL Wikipedia menyebut laporan tahunan CSR Enron sebagai contoh laporan yang dikritik hanya “pemanis bibir”. Perusahaan bisa punya dokumen tanggung jawab sosial, tetapi jika budaya, kontrol internal, dan tata kelolanya lemah, dokumen itu tidak melindungi siapa pun.',
				pelajaran: [
					'Etika tidak cukup ditulis; harus tercermin di sistem kontrol dan keputusan harian.',
					'Laporan keberlanjutan perlu diaudit dan diverifikasi, bukan sekadar dipublikasikan.',
					'Whistleblowing dan dewan independen membantu mencegah penyimpangan.',
				],
			},
			{
				judul: 'Iklan kosmetik “putih dalam tiga hari”',
				jenis: 'Ilustrasi',
				konteks:
					'Sebuah merek kosmetik menjanjikan kulit putih dalam tiga hari tanpa bukti uji. Dari sudut utilitarian, penjualan jangka pendek naik tetapi kepercayaan jangka panjang hancur. Dari sudut hak individu, konsumen berhak atas informasi yang benar. Dari sudut keadilan, pesaing yang jujur dirugikan.',
				pelajaran: [
					'Klaim produk harus bisa dibuktikan dan tidak menyesatkan.',
					'Cantumkan batasan, efek samping, dan cara pakai yang benar.',
					'Siapkan penarikan produk & tanggung jawab jika terjadi kerugian.',
				],
			},
			{
				judul: 'Pemilihan pemasok milik kerabat',
				jenis: 'Ilustrasi',
				konteks:
					'Seorang manajer pengadaan memilih pemasok milik kerabatnya tanpa tender. Harga lebih tinggi 15% dan kualitasnya biasa. Tidak ada aturan tertulis yang dilanggar, tetapi keadilan dan kepercayaan tim rusak.',
				pelajaran: [
					'Deklarasikan benturan kepentingan sebelum proses pengadaan.',
					'Gunakan tender terbuka dan kriteria penilaian yang jelas.',
					'Rotasi panitia dan audit berkala mengurangi risiko favoritisme.',
				],
			},
			{
				judul: 'Limbah pabrik dibuang malam hari',
				jenis: 'Ilustrasi',
				konteks:
					'Pabrik membuang limbah ke sungai pada malam hari agar biaya pengolahan turun. Keuntungan perusahaan naik, tetapi biaya kesehatan dan pembersihan ditanggung masyarakat — contoh eksternalitas negatif yang melanggar etika dan sering juga hukum.',
				pelajaran: [
					'Biaya lingkungan harus diinternalisasi, bukan dilempar ke masyarakat.',
					'Bangun IPAL, lakukan audit lingkungan, dan laporkan hasilnya.',
					'CSR/ESG yang kredibel didukung perubahan operasional, bukan hanya acara sosial.',
				],
			},
		],
		qa: [
			{
				tanya: 'Apa itu etika bisnis?',
				jawab: 'Etika bisnis adalah standar nilai moral tentang benar dan salah dalam menjalankan usaha — mencakup kejujuran, keadilan, tanggung jawab, dan kepatuhan pada hukum serta norma sosial.',
			},
			{
				tanya: 'Sebutkan lima prinsip etika bisnis.',
				jawab: 'Otonomi, kejujuran, keadilan, saling menguntungkan, dan integritas moral.',
			},
			{
				tanya: 'Apa tiga pendekatan dalam pengambilan keputusan etis?',
				jawab: 'Utilitarian (manfaat terbesar dengan biaya terkecil), individual rights (hak dasar dihormati), dan justice (kedudukan setara serta perlakuan adil).',
			},
			{
				tanya: 'Mengapa etika bisnis penting bagi perusahaan?',
				jawab: 'Karena membangun kepercayaan dan reputasi, menjaga loyalitas pelanggan, mengurangi risiko hukum, menarik investor dan karyawan berkualitas, serta mendukung keberlanjutan bisnis jangka panjang.',
			},
			{
				tanya: 'Sebutkan contoh pelanggaran etika bisnis.',
				jawab: 'Iklan menyesatkan, menjual produk tidak aman, suap dan korupsi, eksploitasi tenaga kerja, mencemari lingkungan, menyalahgunakan data pribadi, serta greenwashing.',
			},
			{
				tanya: 'Apa hubungan etika bisnis dengan CSR?',
				jawab: 'CSR adalah bentuk nyata dari etika bisnis: perusahaan tidak hanya mengejar laba, tetapi juga bertanggung jawab atas dampak sosial dan lingkungan dari kegiatannya.',
			},
		],
		sumber: [
			{
				label: 'Wikipedia — Etika Bisnis',
				href: 'https://id.wikipedia.org/wiki/Etika_bisnis',
				catatan: 'definisi, lima prinsip, dan tiga pendekatan etika.',
			},
			{
				label: 'Wikipedia — Tanggung Jawab Sosial dan Lingkungan',
				href: 'https://id.wikipedia.org/wiki/Tanggung_jawab_sosial_dan_lingkungan',
				catatan: 'definisi TJSL/CSR, triple bottom line, model Kotler & Lee, dan kritik laporan CSR.',
			},
		],
	},
	{
		n: 5,
		judul: 'Active Income Bisnis',
		desc: 'Penghasilan aktif vs pasif, contoh, cara meningkatkan, dan strategi transisinya',
		poin: [
			'<strong>Active income</strong> adalah penghasilan yang diperoleh dari waktu, tenaga, dan keahlian yang dicurahkan langsung; jika berhenti bekerja, penghasilan ikut berhenti.',
			'Contoh: gaji, upah, tips, honor, komisi, fee jasa, dan penghasilan usaha yang masih membutuhkan partisipasi material pemilik.',
			'<strong>Passive income</strong> adalah penghasilan yang tidak bergantung pada waktu aktif; contoh: sewa properti, dividen saham, bunga, royalti, lisensi, dan bisnis dengan sistem/tim yang berjalan sendiri.',
			'<strong>Portfolio income</strong> adalah penghasilan dari aset finansial: dividen, bunga, dan keuntungan investasi. Ini kategori ketiga selain active dan passive.',
			'Perbedaan kunci: active income menukar <strong>waktu dengan uang</strong>; passive income membangun <strong>aset yang menghasilkan uang</strong>.',
			'<strong>Partisipasi material</strong> menentukan status: minimal 500 jam per tahun, atau mayoritas pekerjaan, atau lebih dari 100 jam dan tidak ada orang lain yang bekerja lebih banyak (rujukan Investopedia/IRS).',
			'Cara meningkatkan active income: naikkan nilai keahlian, perbanyak klien/pelanggan, naikkan harga yang wajar, tingkatkan efisiensi waktu, dan bangun tim agar kapasitas bertambah.',
			'Risiko active income: terbatas oleh jam kerja, rentan saat sakit atau berhenti, dan rawan <i>burnout</i>.',
			'Strategi transisi: sisihkan laba → beli aset produktif → bangun sistem & tim → diversifikasi pendapatan. Active income tetap penting sebagai <strong>modal awal</strong> membangun passive income.',
		],
		istilah: [
			{
				nama: 'Active Income',
				apa: 'Penghasilan dari kerja aktif yang membutuhkan waktu dan tenaga langsung.',
				isi: [
					'Gaji & upah karyawan',
					'Honor/fee jasa profesional',
					'Komisi penjualan',
					'Laba usaha yang masih dijalankan sendiri',
				],
			},
			{
				nama: 'Passive Income',
				apa: 'Penghasilan dari aset atau sistem yang tidak menuntut kehadiran aktif setiap hari.',
				isi: [
					'Sewa properti',
					'Dividen & bunga',
					'Royalti karya/lisensi',
					'Bisnis dengan tim & sistem yang mandiri',
				],
			},
			{
				nama: 'Portfolio Income',
				apa: 'Penghasilan dari portofolio aset finansial, tanpa terlibat di operasional harian.',
				isi: [
					'Dividen saham',
					'Bunga obligasi/deposito',
					'Capital gain dari penjualan aset',
					'Reksa dana & instrumen pasar modal',
				],
			},
			{
				nama: 'Partisipasi Material',
				apa: 'Tingkat keterlibatan nyata pemilik dalam usaha; dipakai untuk menentukan apakah penghasilan dianggap aktif atau pasif.',
				isi: [
					'≥500 jam per tahun, atau',
					'Mayoritas pekerjaan dilakukan pemilik, atau',
					'>100 jam dan tidak ada orang lain yang bekerja lebih banyak',
					'Catat jam kerja & peran secara konsisten',
				],
			},
			{
				nama: 'Aset Produktif',
				apa: 'Aset yang nilainya bertambah atau menghasilkan pendapatan rutin.',
				isi: [
					'Properti & tanah',
					'Saham, reksa dana, obligasi',
					'Mesin & peralatan usaha',
					'Merek, hak cipta, dan lisensi',
				],
			},
			{
				nama: 'Diversifikasi Pendapatan',
				apa: 'Membagi sumber penghasilan agar tidak bergantung pada satu sumber saja.',
				isi: [
					'Kombinasi active & passive income',
					'Beberapa produk/layanan',
					'Beberapa segmen pasar',
					'Cadangan dana darurat',
				],
			},
		],
		kasus: [
			{
				judul: 'Peng dan Emily: saham sama, status berbeda',
				jenis: 'Referensi',
				konteks:
					'Investopedia memberi contoh Peng dan Emily yang masing-masing memiliki 50% bisnis online. Peng mengerjakan sebagian besar operasional harian, sehingga penghasilannya tergolong active income. Emily hanya bekerja kurang dari 100 jam setahun, sehingga bagiannya tergolong passive income.',
				pelajaran: [
					'Status active/passive ditentukan oleh keterlibatan, bukan hanya kepemilikan saham.',
					'Pemilik yang tidak aktif tetap bisa menerima penghasilan pasif dari usaha.',
					'Dokumentasikan jam kerja dan peran agar statusnya konsisten.',
				],
			},
			{
				judul: 'Mengelola properti sewa sendiri',
				jenis: 'Referensi',
				konteks:
					'Investopedia mencatat bahwa penghasilan sewa properti bisa dianggap active jika pemilik benar-benar mengelola operasionalnya — mencari penyewa, memperbaiki, dan menangani keluhan — bukan sekadar menerima uang sewa. Jenis asetnya sama, tetapi aktivitasnya menentukan kategori.',
				pelajaran: [
					'Jangan mengandalkan label “passive” tanpa melihat pekerjaan yang dilakukan.',
					'Hitung waktu & biaya pengelolaan dalam imbal hasil bersih.',
					'Pertimbangkan manajer properti jika ingin benar-benar pasif.',
				],
			},
			{
				judul: 'Driver ojek online, sewa ruko, dan dividen',
				jenis: 'Ilustrasi',
				konteks:
					'Seseorang punya tiga sumber penghasilan: menjadi driver ojek online (active), menyewakan ruko (passive), dan menerima dividen saham (portfolio). Saat driver sakit, hanya penghasilan active yang berhenti; sewa dan dividen tetap masuk — meskipun keduanya punya risiko masing-masing.',
				pelajaran: [
					'Tiga kategori income punya pola kas dan risiko berbeda.',
					'Jangan membandingkan imbal hasil tanpa membandingkan risiko & likuiditas.',
					'Bangun campuran income agar tidak bergantung pada satu sumber.',
				],
			},
			{
				judul: 'Freelancer yang sakit dua minggu',
				jenis: 'Ilustrasi',
				konteks:
					'Seorang freelancer dengan penghasilan Rp 15 juta per bulan tidak bisa bekerja selama dua minggu karena sakit. Karena semua pendapatannya active, pemasukan bulan itu turun tajam, sementara biaya hidup tetap berjalan.',
				pelajaran: [
					'Siapkan dana darurat 3–6 bulan biaya hidup.',
					'Sisihkan sebagian penghasilan untuk aset produktif.',
					'Bangun sistem, produk digital, atau tim agar pendapatan tidak sepenuhnya bergantung pada kehadiran.',
				],
			},
		],
		qa: [
			{
				tanya: 'Apa itu active income?',
				jawab: 'Penghasilan yang diperoleh dari waktu dan tenaga yang dicurahkan langsung, seperti gaji, honor, komisi, atau laba usaha yang masih dijalankan sendiri. Jika berhenti bekerja, penghasilan berhenti.',
			},
			{
				tanya: 'Apa bedanya active dan passive income?',
				jawab: 'Active income menukar waktu dengan uang dan tergantung kehadiran aktif. Passive income berasal dari aset atau sistem yang tetap menghasilkan meski pemilik tidak bekerja setiap hari, misalnya sewa, dividen, atau royalti.',
			},
			{
				tanya: 'Apa itu portfolio income?',
				jawab: 'Penghasilan dari aset finansial seperti dividen saham, bunga obligasi/deposito, dan capital gain. Berbeda dari passive income yang bisa berasal dari aset riil atau sistem usaha.',
			},
			{
				tanya: 'Bagaimana menentukan active atau passive?',
				jawab: 'Lihat tingkat partisipasi material: minimal 500 jam per tahun, atau mayoritas pekerjaan, atau lebih dari 100 jam dan tidak ada orang lain yang bekerja lebih banyak. Kepemilikan saham saja tidak cukup.',
			},
			{
				tanya: 'Bagaimana transisi dari active ke passive income?',
				jawab: 'Sisihkan sebagian laba untuk membeli aset produktif, bangun sistem dan tim agar bisnis tidak bergantung pada pemilik, lalu diversifikasi sumber pendapatan secara bertahap.',
			},
		],
		sumber: [
			{
				label: 'Investopedia — Active Income',
				href: 'https://www.investopedia.com/terms/a/activeincome.asp',
				catatan: 'kategori income, uji partisipasi material, dan contoh Peng–Emily.',
			},
		],
	},
	{
		n: 6,
		judul: 'Permodalan & Manajemen Keuangan',
		desc: 'Definisi para ahli, tujuan, fungsi, sumber modal, struktur modal & laporan keuangan',
		poin: [
			'<strong>Manajemen keuangan</strong>: aktivitas memperoleh dana dengan biaya rendah, mengalokasikannya secara efisien, serta mengendalikannya untuk mencapai tujuan perusahaan.',
			'Menurut <strong>Bambang Riyanto</strong>: aktivitas memperoleh dana dengan biaya rendah dan syarat menguntungkan serta menggunakannya secara efisien. <strong>James C. Van Horne</strong>: perolehan, pendanaan, dan pengelolaan aset untuk memaksimalkan nilai perusahaan.',
			'Tiga aktivitas utama: <strong>penggunaan dana</strong> (investasi), <strong>perolehan dana</strong> (financing), dan <strong>pengelolaan aktiva</strong>.',
			'Ruang lingkup: <strong>keputusan investasi</strong> (aset tetap/penganggaran modal & aktiva lancar/modal kerja), <strong>keputusan keuangan</strong> (sumber, periode, biaya dana), dan <strong>keputusan dividen</strong> (dividen vs laba ditahan).',
			'Tujuan: memaksimalkan profitabilitas, meningkatkan nilai perusahaan, mengoptimalkan arus kas, mengurangi risiko keuangan, menjaga keberlanjutan, efisiensi operasional, serta memenuhi kepatuhan regulasi.',
			'Fungsi manajer keuangan: estimasi kebutuhan modal, menentukan komposisi modal (ekuitas vs utang), memilih sumber dana, mengalokasikan investasi, mengelola kas, membagi surplus/dividen, dan melakukan kontrol keuangan.',
			'Komponen utama: <strong>perencanaan keuangan → penganggaran → pengendalian keuangan</strong> (membandingkan rencana vs realisasi dan mengambil tindakan korektif).',
			'<strong>Sumber modal</strong>: modal sendiri/ekuitas (setoran pemilik, laba ditahan, saham) dan modal asing/utang (pinjaman bank, obligasi, leasing, pemasok), serta hibah/crowdfunding.',
			'<strong>Struktur modal</strong> adalah keseimbangan antara ekuitas dan utang; keputusan ini memengaruhi biaya modal, likuiditas, risiko, dan profitabilitas. Prinsip <strong>risk-return trade-off</strong>: potensi imbal hasil lebih tinggi biasanya menuntut risiko lebih besar.',
			'Laporan keuangan dasar: <strong>laba rugi</strong> (pendapatan & biaya), <strong>neraca</strong> (aset, utang, modal), dan <strong>arus kas</strong> (uang masuk & keluar).',
			'Kelompok rasio keuangan: <strong>likuiditas, leverage/solvabilitas, aktivitas, profitabilitas, pertumbuhan, dan penilaian</strong>.',
		],
		istilah: [
			{
				nama: 'Modal Sendiri (Ekuitas)',
				apa: 'Dana milik pemilik atau perusahaan yang tidak menimbulkan kewajiban utang.',
				isi: [
					'Setoran modal pemilik',
					'Laba ditahan (retained earnings)',
					'Penerbitan saham',
					'Tidak ada bunga, tetapi risiko ditanggung pemilik',
				],
			},
			{
				nama: 'Modal Asing (Utang)',
				apa: 'Dana dari pihak luar yang harus dikembalikan beserta bunga.',
				isi: [
					'Pinjaman bank',
					'Obligasi',
					'Leasing',
					'Kredit dari pemasok',
				],
			},
			{
				nama: 'Struktur Modal',
				apa: 'Perbandingan antara ekuitas dan utang dalam membiayai perusahaan.',
				isi: [
					'Menentukan biaya modal',
					'Memengaruhi risiko keuangan (leverage)',
					'Memengaruhi laba & nilai perusahaan',
					'Perlu keseimbangan agar tidak terlalu berutang',
				],
			},
			{
				nama: 'Modal Kerja',
				apa: 'Dana untuk membiayai operasional harian, bukan untuk membeli aset jangka panjang.',
				isi: [
					'Bahan baku & persediaan',
					'Gaji, listrik, air, internet, sewa',
					'Pembayaran ke pemasok & kreditur',
					'Cadangan kas untuk kejutan',
				],
			},
			{
				nama: 'Arus Kas (Cash Flow)',
				apa: 'Catatan uang masuk dan keluar perusahaan pada periode tertentu.',
				isi: [
					'Arus kas operasi',
					'Arus kas investasi',
					'Arus kas pendanaan',
					'Dasar untuk menilai likuiditas',
				],
			},
			{
				nama: 'Rasio Keuangan',
				apa: 'Alat ukur kesehatan keuangan dengan membandingkan angka-angka laporan keuangan.',
				isi: [
					'Likuiditas — kemampuan bayar jangka pendek',
					'Solvabilitas/leverage — kemampuan bayar utang jangka panjang',
					'Profitabilitas — kemampuan menghasilkan laba',
					'Aktivitas — efisiensi penggunaan aset',
					'Pertumbuhan & penilaian — perkembangan & nilai perusahaan',
				],
			},
			{
				nama: 'Risk-Return Trade-off',
				apa: 'Hubungan searah antara risiko dan imbal hasil yang diharapkan.',
				isi: [
					'Risiko lebih tinggi → potensi return lebih tinggi',
					'Return tinggi bukan jaminan, hanya ekspektasi',
					'Portofolio seimbang mencampur aset risiko rendah & tinggi',
					'Sesuaikan dengan tujuan & horizon',
				],
			},
			{
				nama: 'Likuiditas',
				apa: 'Kemampuan perusahaan atau aset menyediakan uang tunai saat dibutuhkan.',
				isi: [
					'Kas & setara kas',
					'Piutang yang cepat tertagih',
					'Persediaan yang cepat terjual',
					'Rasio lancar & rasio cepat',
				],
			},
		],
		kasus: [
			{
				judul: 'Membagi modal Rp 60 juta untuk kafe',
				jenis: 'Ilustrasi',
				konteks:
					'Berdasarkan fungsi manajemen keuangan di PPT — estimasi kebutuhan modal, komposisi, sumber dana, alokasi investasi, dan manajemen kas — sebuah kafe membagi modal awal Rp 60 juta: Rp 35 juta untuk peralatan & renovasi, Rp 20 juta untuk modal kerja tiga bulan (bahan baku, gaji, listrik, sewa), dan Rp 5 juta cadangan kas. Tanpa pemisahan ini, uang habis untuk peralatan dan operasional macet di bulan kedua.',
				pelajaran: [
					'Hitung modal investasi dan modal kerja secara terpisah.',
					'Sisakan cadangan kas untuk keterlambatan penjualan atau biaya tak terduga.',
					'Pantau arus kas bulanan, bukan hanya laba di laporan.',
				],
			},
			{
				judul: 'Dividen atau laba ditahan',
				jenis: 'Materi PPT',
				konteks:
					'PPT manajemen keuangan menyebut keputusan surplus/dividen sebagai salah satu fungsi manajer keuangan. Perusahaan dengan laba Rp 100 juta harus memilih: membagikan misalnya 30% sebagai dividen, atau menahan 70% untuk ekspansi. Keduanya punya konsekuensi berbeda bagi likuiditas dan ekspektasi pemilik.',
				pelajaran: [
					'Pertimbangkan kebutuhan investasi dan likuiditas sebelum menetapkan dividen.',
					'Laba ditahan adalah sumber modal internal yang tidak menambah utang.',
					'Komunikasikan kebijakan dividen agar ekspektasi pemilik jelas.',
				],
			},
			{
				judul: 'Untung di laporan, kas kosong',
				jenis: 'Ilustrasi',
				konteks:
					'Sebuah toko mencatat laba Rp 20 juta, tetapi saldo kas hanya Rp 2 juta. Ternyata Rp 15 juta masih berupa piutang dan Rp 10 juta tersimpan di stok yang lambat terjual. Laba akuntansi terlihat sehat, tetapi kemampuan membayar gaji dan pemasok sedang terancam.',
				pelajaran: [
					'Laba akuntansi tidak sama dengan uang tunai.',
					'Kelola piutang, persediaan, dan jadwal pembayaran secara disiplin.',
					'Gunakan laporan arus kas untuk melihat posisi kas sebenarnya.',
				],
			},
			{
				judul: 'Ekspansi dengan utang: leverage dan risikonya',
				jenis: 'Referensi',
				konteks:
					'Prinsip risk-return dalam manajemen keuangan menjelaskan bahwa utang bisa memperbesar imbal hasil pemilik (leverage), tetapi juga menambah risiko gagal bayar. Usaha yang meminjam untuk ekspansi harus yakin arus kas barunya cukup untuk membayar cicilan, bukan hanya yakin pasar akan tumbuh.',
				pelajaran: [
					'Cocokkan jatuh tempo utang dengan waktu arus kas proyek.',
					'Hitung skenario pesimis, bukan hanya skenario normal.',
					'Jaga rasio utang agar tidak menghabiskan ruang likuiditas.',
				],
			},
		],
		qa: [
			{
				tanya: 'Apa itu manajemen keuangan?',
				jawab: 'Manajemen keuangan adalah aktivitas memperoleh dana dengan biaya rendah dan syarat menguntungkan, mengalokasikannya secara efisien, serta mengendalikannya agar tujuan perusahaan tercapai.',
			},
			{
				tanya: 'Sebutkan tujuan manajemen keuangan.',
				jawab: 'Memaksimalkan profitabilitas, meningkatkan nilai perusahaan, mengoptimalkan arus kas, mengurangi risiko keuangan, menjaga keberlanjutan dan pertumbuhan, meningkatkan efisiensi, serta mematuhi regulasi.',
			},
			{
				tanya: 'Apa saja sumber modal perusahaan?',
				jawab: 'Modal sendiri (setoran pemilik, laba ditahan, saham) dan modal asing/utang (pinjaman bank, obligasi, leasing, kredit pemasok). Bisa juga hibah atau crowdfunding.',
			},
			{
				tanya: 'Apa fungsi manajer keuangan?',
				jawab: 'Mengestimasi kebutuhan modal, menentukan komposisi modal, memilih sumber dana, mengalokasikan dana ke investasi yang menguntungkan, mengelola kas, membagi laba/dividen, dan melakukan kontrol keuangan.',
			},
			{
				tanya: 'Apa itu struktur modal dan mengapa penting?',
				jawab: 'Struktur modal adalah perbandingan ekuitas dan utang. Penting karena memengaruhi biaya modal, likuiditas, risiko keuangan, dan kemampuan perusahaan menghasilkan laba serta menarik investor.',
			},
			{
				tanya: 'Apa bedanya laba dan arus kas?',
				jawab: 'Laba adalah selisih pendapatan dan biaya menurut akuntansi; arus kas adalah uang tunai yang benar-benar masuk dan keluar. Perusahaan bisa untung tetapi kasnya kosong karena piutang dan persediaan.',
			},
		],
		sumber: [
			{
				label: 'File PPT kuliah — Manajemen Keuangan',
				catatan: 'definisi para ahli, tujuan, fungsi, komponen, dan pengelolaan kas.',
			},
			{
				label: 'Wikipedia — Manajemen Keuangan',
				href: 'https://id.wikipedia.org/wiki/Manajemen_keuangan',
				catatan: 'tiga aktivitas, prinsip risk-return, fungsi, dan kelompok rasio keuangan.',
			},
		],
	},
	{
		n: 7,
		judul: 'Pengembangan Investasi',
		desc: 'Jenis investasi, prinsip risiko-return, analisis kelayakan, dan strategi pengembangannya',
		poin: [
			'<strong>Investasi</strong> adalah penanaman dana atau aset saat ini untuk memperoleh keuntungan di masa depan; tujuannya menambah nilai aset, menciptakan penghasilan pasif, dan menyiapkan masa depan.',
			'Jenis investasi: <strong>aset riil</strong> (properti, tanah, mesin, emas, usaha) dan <strong>aset finansial</strong> (saham, obligasi, reksa dana, deposito).',
			'Berdasarkan jangka waktu: <strong>jangka pendek</strong> (kurang dari 1 tahun, likuid) dan <strong>jangka panjang</strong> (lebih dari 1 tahun, fokus pertumbuhan).',
			'Prinsip utama: <strong>high risk, high return</strong> — potensi keuntungan besar selalu diikuti risiko besar; kenali profil risiko sebelum berinvestasi.',
			'Prinsip pengelolaan: <strong>diversifikasi</strong> (jangan menaruh semua dana di satu aset), perhatikan likuiditas, horizon waktu, dan inflasi.',
			'Analisis kelayakan investasi: <strong>ROI</strong> (return on investment), <strong>payback period</strong> (waktu balik modal), <strong>NPV</strong> (nilai sekarang bersih), <strong>IRR</strong> (tingkat pengembalian internal), dan <strong>BEP</strong> (titik impas).',
			'<strong>ROI = (nilai akhir − biaya investasi) ÷ biaya investasi × 100%</strong>. ROI mudah dibandingkan, tetapi mengabaikan waktu, inflasi, dan risiko — karena itu perlu dilengkapi NPV/IRR.',
			'Risiko investasi: risiko pasar, kredit, likuiditas, inflasi, suku bunga, dan risiko hukum/regulasi.',
			'Strategi pengembangan: reinvestasi laba, membangun portofolio yang terdiversifikasi, riset sebelum membeli, konsultasi dengan ahli, dan evaluasi berkala.',
			'Dalam bisnis, investasi berarti membeli <strong>aset produktif</strong>, ekspansi pasar, riset & pengembangan, serta digitalisasi untuk meningkatkan daya saing.',
		],
		istilah: [
			{
				nama: 'ROI (Return on Investment)',
				apa: 'Ukuran keuntungan investasi dibandingkan modal yang dikeluarkan.',
				isi: [
					'Rumus: (nilai akhir − biaya) ÷ biaya × 100%',
					'Menilai efisiensi investasi',
					'Bisa dibandingkan antar pilihan',
					'Belum memperhitungkan waktu & risiko',
				],
			},
			{
				nama: 'Payback Period',
				apa: 'Lama waktu yang dibutuhkan agar modal investasi kembali.',
				isi: [
					'Dihitung dari arus kas masuk',
					'Semakin cepat, semakin baik likuiditasnya',
					'Cocok untuk investasi skala kecil',
					'Belum memperhitungkan nilai waktu uang',
				],
			},
			{
				nama: 'NPV & IRR',
				apa: 'Dua metode analisis kelayakan investasi jangka panjang.',
				isi: [
					'NPV — nilai sekarang dari arus kas dikurangi modal awal',
					'NPV positif berarti investasi layak',
					'IRR — tingkat bunga saat NPV = 0',
					'IRR dibandingkan dengan biaya modal',
				],
			},
			{
				nama: 'Diversifikasi',
				apa: 'Menyebar dana ke beberapa aset untuk mengurangi risiko.',
				isi: [
					'Kombinasi aset riil & finansial',
					'Beberapa sektor usaha',
					'Beberapa jangka waktu',
					'Tidak bergantung pada satu aset',
				],
			},
			{
				nama: 'Profil Risiko Investor',
				apa: 'Tingkat kesediaan menanggung risiko dalam berinvestasi.',
				isi: [
					'Konservatif — utamakan keamanan',
					'Moderat — seimbang risiko & imbal hasil',
					'Agresif — siap risiko tinggi untuk imbal hasil besar',
				],
			},
			{
				nama: 'Likuiditas Investasi',
				apa: 'Kecepatan aset bisa diubah menjadi uang tunai tanpa kerugian besar.',
				isi: [
					'Deposito & reksa dana pasar uang relatif likuid',
					'Properti & mesin lebih lambat dijual',
					'Sesuaikan likuiditas dengan kebutuhan dana',
					'Jangan taruh dana darurat di aset tidak likuid',
				],
			},
			{
				nama: 'Horizon Investasi',
				apa: 'Jangka waktu dana boleh diinvestasikan sebelum dibutuhkan.',
				isi: [
					'Pendek — di bawah 1 tahun, utamakan keamanan',
					'Menengah — 1–5 tahun',
					'Panjang — di atas 5 tahun, bisa menoleransi fluktuasi',
					'Semakin panjang horizon, semakin besar kapasitas risiko',
				],
			},
		],
		kasus: [
			{
				judul: 'ROI Jo: 20% setahun vs 40% tiga tahun',
				jenis: 'Referensi',
				konteks:
					'Investopedia memberi contoh: Jo menanam $1.000 dan menjadi $1.200 dalam satu tahun → ROI 20%. Alternatif lain: $2.000 menjadi $2.800 dalam tiga tahun → ROI total 40%, tetapi hanya sekitar 13,33% per tahun. Investasi pertama lebih efisien per tahun meskipun ROI totalnya terlihat lebih kecil.',
				pelajaran: [
					'ROI total bisa menipu jika jangka waktunya berbeda.',
					'Ubah ROI ke basis tahunan sebelum membandingkan.',
					'Untuk keputusan besar, gunakan NPV/IRR yang memperhitungkan nilai waktu uang.',
				],
			},
			{
				judul: 'Mesin baru: payback empat tahun',
				jenis: 'Ilustrasi',
				konteks:
					'Sebuah usaha membeli mesin Rp 60 juta yang menambah laba bersih Rp 15 juta per tahun. Payback period-nya 4 tahun. Jika manajemen hanya mau proyek balik modal maksimal 3 tahun, mesin ditolak — padahal jika mesin berumur 8 tahun dan arus kasnya stabil, NPV-nya bisa tetap positif.',
				pelajaran: [
					'Payback period bagus untuk menilai likuiditas, bukan kelayakan menyeluruh.',
					'Gunakan NPV/IRR untuk melihat nilai tambah sepanjang umur investasi.',
					'Hitung juga biaya perawatan, pajak, dan nilai sisa mesin.',
				],
			},
			{
				judul: 'Semua dana di satu saham',
				jenis: 'Ilustrasi',
				konteks:
					'Seorang investor menaruh seluruh dana di satu emiten karena yakin return-nya tinggi. Ketika emiten itu terkena masalah, portofolionya turun tajam. Investor lain membagi dana ke deposito, obligasi, saham beberapa sektor, dan emas; return-nya tidak selalu tertinggi, tetapi fluktuasinya lebih terkendali.',
				pelajaran: [
					'Diversifikasi mengurangi risiko spesifik satu aset.',
					'Diversifikasi tidak menghilangkan risiko pasar secara keseluruhan.',
					'Sesuaikan komposisi dengan profil risiko dan horizon.',
				],
			},
			{
				judul: 'Ekspansi 25% atau deposito 5%',
				jenis: 'Ilustrasi',
				konteks:
					'Sebuah usaha punya Rp 100 juta. Ekspansi menjanjikan ROI 25% per tahun, tetapi butuh eksekusi, pasar baru, dan waktu. Deposito memberi 5% per tahun dengan risiko jauh lebih rendah. Memilih ekspansi hanya karena angkanya lebih besar berarti mengabaikan risiko eksekusi dan likuiditas.',
				pelajaran: [
					'Bandingkan return setelah memperhitungkan risiko dan waktu.',
					'Pastikan dana darurat & modal kerja tidak ikut diinvestasikan.',
					'Gunakan skenario pesimis untuk menguji ketahanan rencana.',
				],
			},
		],
		qa: [
			{
				tanya: 'Apa itu investasi?',
				jawab: 'Investasi adalah penanaman dana atau aset pada saat ini dengan tujuan memperoleh keuntungan di masa depan, baik berupa nilai aset yang bertambah maupun penghasilan rutin.',
			},
			{
				tanya: 'Apa saja jenis investasi?',
				jawab: 'Secara umum ada dua: aset riil (properti, tanah, mesin, emas, usaha) dan aset finansial (saham, obligasi, reksa dana, deposito). Bisa juga dibagi menjadi jangka pendek dan jangka panjang.',
			},
			{
				tanya: 'Bagaimana menilai kelayakan investasi?',
				jawab: 'Gunakan ROI untuk efisiensi, payback period untuk waktu balik modal, serta NPV dan IRR untuk investasi jangka panjang. Bandingkan hasilnya dengan biaya modal dan risiko yang dihadapi.',
			},
			{
				tanya: 'Apa rumus dan keterbatasan ROI?',
				jawab: 'ROI = (nilai akhir − biaya investasi) ÷ biaya investasi × 100%. Keterbatasannya: mengabaikan jangka waktu, inflasi, dan risiko, sehingga ROI tinggi dalam waktu lama belum tentu lebih baik.',
			},
			{
				tanya: 'Mengapa diversifikasi penting?',
				jawab: 'Diversifikasi menyebar risiko ke beberapa aset sehingga kerugian pada satu aset tidak menghancurkan seluruh portofolio. Prinsipnya: jangan menaruh semua dana di satu tempat.',
			},
			{
				tanya: 'Apa prinsip high risk high return?',
				jawab: 'Semakin tinggi potensi keuntungan suatu investasi, semakin tinggi pula risikonya. Investor perlu menyesuaikan pilihan dengan profil risiko, tujuan, dan jangka waktu investasinya.',
			},
		],
		sumber: [
			{
				label: 'Investopedia — Return on Investment (ROI)',
				href: 'https://www.investopedia.com/terms/r/returnoninvestment.asp',
				catatan: 'rumus ROI, contoh perhitungan, dan keterbatasannya.',
			},
			{
				label: 'Wikipedia — Manajemen Keuangan',
				href: 'https://id.wikipedia.org/wiki/Manajemen_keuangan',
				catatan: 'prinsip risk-return dan pengelolaan portofolio.',
			},
		],
	},
];

export const tesLisanInfo = {
	date: 'Tes Lisan Manajemen Bisnis',
	dosen: 'Moh Haris, SE, M.Si',
};
