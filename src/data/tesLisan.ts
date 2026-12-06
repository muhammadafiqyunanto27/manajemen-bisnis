// Materi Persiapan Tes Lisan Manajemen Bisnis
// 7 topik: bisnis plan, BMC, masalah bisnis, etika bisnis, active income,
// permodalan & manajemen keuangan, pengembangan investasi.
// Sumber utama: file PPT kuliah (BMC, Masalah & Hambatan Bisnis, Manajemen Keuangan).
// Topik yang tidak ada di PPT ditulis dari konsep bisnis umum (tanpa atribusi tokoh palsu).

export interface IstilahLisan {
	nama: string;
	apa: string;
	isi: string[];
}

export interface QaLisan {
	tanya: string;
	jawab: string;
}

export interface TopikLisan {
	n: number;
	judul: string;
	desc: string;
	poin: string[];
	istilah: IstilahLisan[];
	qa: QaLisan[];
}

export const tesLisan: TopikLisan[] = [
	{
		n: 1,
		judul: 'Bisnis Plan',
		desc: 'Pengertian, fungsi, sistematika, dan cara menyusun rencana bisnis yang layak',
		poin: [
			'<strong>Business plan</strong> adalah dokumen tertulis yang menjelaskan tujuan bisnis, pasar, produk, strategi pemasaran, operasional, tim, dan proyeksi keuangan dalam periode tertentu.',
			'Fungsinya: <strong>peta jalan</strong> (roadmap), alat komunikasi ke investor/kreditor, alat kontrol & evaluasi, dan cara meminimalkan risiko sebelum uang dikeluarkan.',
			'Sistematika umum: ringkasan eksekutif → latar belakang & visi-misi → analisis pasar & pesaing → produk & value proposition → strategi pemasaran → rencana operasional → manajemen & SDM → rencana keuangan → analisis risiko & mitigasi.',
			'Business plan yang baik bersifat <strong>realistis, terukur, berbasis data, ringkas, dan fleksibel</strong> — bukan sekadar dokumen tebal yang tidak dipakai.',
			'Hubungan dengan BMC: <strong>BMC = kerangka satu halaman</strong> untuk merancang model bisnis; <strong>business plan = penjabaran lengkap</strong> dari BMC ke dalam strategi dan angka.',
			'Kesalahan umum: proyeksi terlalu optimis, tidak ada riset pasar, target pasar kabur, lupa arus kas, dan tidak punya rencana cadangan (plan B).',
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
			'Kesalahan umum: mengisi semua blok tanpa data, value proposition terlalu umum, mengabaikan struktur biaya, dan tidak menguji asumsi ke pelanggan nyata.',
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
		],
	},
	{
		n: 3,
		judul: 'Masalah Bisnis',
		desc: 'Masalah & hambatan yang paling sering muncul beserta solusinya',
		poin: [
			'Masalah bisnis adalah hambatan yang mengganggu operasional atau pertumbuhan; bisa berasal dari <strong>internal</strong> (modal, SDM, manajemen) maupun <strong>eksternal</strong> (persaingan, regulasi, ekonomi).',
			'<strong>Permodalan terbatas</strong> → investor, crowdfunding, pinjaman bank, jual saham, atau kredit usaha yang menguntungkan.',
			'<strong>Persaingan ketat</strong> → analisis kompetitor, diferensiasi produk, dan pemasaran digital yang tepat sasaran.',
			'<strong>Perubahan tren pasar</strong> → riset pasar rutin, survei pelanggan, dan sikap adaptif terhadap perubahan.',
			'<strong>Kurangnya inovasi</strong> → anggaran riset & pengembangan, umpan balik pelanggan, dan kolaborasi dengan pihak lain.',
			'<strong>Masalah SDM & layanan</strong> → rekrutmen yang baik, pelatihan, motivasi, serta respons cepat terhadap keluhan pelanggan.',
			'<strong>Ketidakstabilan ekonomi & gangguan pasokan</strong> → diversifikasi pendapatan/pasar, beberapa pemasok, dan rencana darurat.',
			'<strong>Kendala regulasi & teknologi</strong> → konsultasi hukum, ikut asosiasi industri, investasi teknologi, dan pelatihan karyawan.',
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
				apa: 'Teknik mencari akar masalah dengan bertanya "mengapa" berulang kali.',
				isi: [
					'Identifikasi masalah yang terlihat',
					'Tanya mengapa terjadi (1)',
					'Lanjutkan sampai akar penyebabnya',
					'Buat solusi pada akar, bukan gejalanya',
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
		],
	},
	{
		n: 4,
		judul: 'Etika Bisnis',
		desc: 'Standar moral dalam berusaha: prinsip, manfaat, pelanggaran, dan CSR',
		poin: [
			'<strong>Etika bisnis</strong> adalah standar nilai dan moral tentang benar-salah dalam menjalankan usaha; tidak cukup hanya legal, tetapi juga harus jujur, adil, dan bertanggung jawab.',
			'Prinsip utama: <strong>kejujuran, integritas, tanggung jawab, keadilan, transparansi, menghormati pemangku kepentingan, dan kepatuhan hukum</strong>.',
			'Tiga level: <strong>makro</strong> (sistem ekonomi), <strong>meso</strong> (kebijakan & praktik perusahaan), dan <strong>mikro</strong> (perilaku individu karyawan).',
			'Manfaat: membangun kepercayaan & reputasi, meningkatkan loyalitas pelanggan, mengurangi risiko hukum, menarik investor dan talenta, serta menjaga keberlanjutan bisnis.',
			'Pelanggaran umum: iklan menyesatkan, produk tidak aman, suap/korupsi, eksploitasi tenaga kerja, pencemaran lingkungan, dan penyalahgunaan data pelanggan.',
			'<strong>CSR</strong> (Corporate Social Responsibility) dan <strong>ESG</strong> (Environmental, Social, Governance) adalah wujud tanggung jawab perusahaan terhadap masyarakat dan lingkungan.',
			'Cara menegakkan etika: kode etik, pelatihan, teladan pemimpin, sistem pelaporan pelanggaran (whistleblowing), dan sanksi yang jelas.',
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
				nama: 'Whistleblowing System',
				apa: 'Saluran bagi karyawan atau pihak lain untuk melaporkan pelanggaran secara aman.',
				isi: [
					'Saluran pelaporan yang terlindungi',
					'Jaminan kerahasiaan pelapor',
					'Proses investigasi',
					'Tindak lanjut & sanksi',
				],
			},
		],
		qa: [
			{
				tanya: 'Apa itu etika bisnis?',
				jawab: 'Etika bisnis adalah standar nilai moral tentang benar dan salah dalam menjalankan usaha — mencakup kejujuran, keadilan, tanggung jawab, dan kepatuhan pada hukum serta norma sosial.',
			},
			{
				tanya: 'Mengapa etika bisnis penting bagi perusahaan?',
				jawab: 'Karena membangun kepercayaan dan reputasi, menjaga loyalitas pelanggan, mengurangi risiko hukum, menarik investor dan karyawan berkualitas, serta mendukung keberlanjutan bisnis jangka panjang.',
			},
			{
				tanya: 'Sebutkan contoh pelanggaran etika bisnis.',
				jawab: 'Iklan menyesatkan, menjual produk tidak aman, suap dan korupsi, eksploitasi tenaga kerja, mencemari lingkungan, serta menyalahgunakan data pribadi pelanggan.',
			},
			{
				tanya: 'Apa hubungan etika bisnis dengan CSR?',
				jawab: 'CSR adalah bentuk nyata dari etika bisnis: perusahaan tidak hanya mengejar laba, tetapi juga bertanggung jawab atas dampak sosial dan lingkungan dari kegiatannya.',
			},
		],
	},
	{
		n: 5,
		judul: 'Active Income Bisnis',
		desc: 'Penghasilan aktif vs pasif, contoh, cara meningkatkan, dan strategi transisinya',
		poin: [
			'<strong>Active income</strong> adalah penghasilan yang diperoleh dari waktu, tenaga, dan keahlian yang dicurahkan langsung; jika berhenti bekerja, penghasilan ikut berhenti.',
			'Contoh: gaji, honor, komisi, fee jasa, dan penjualan produk yang masih bergantung pada operasional harian pemilik.',
			'<strong>Passive income</strong> adalah penghasilan yang tidak bergantung pada waktu aktif; contoh: sewa properti, dividen saham, bunga, royalti, lisensi, dan bisnis dengan sistem/tim yang berjalan sendiri.',
			'Perbedaan kunci: active income menukar <strong>waktu dengan uang</strong>; passive income membangun <strong>aset yang menghasilkan uang</strong>.',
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
				tanya: 'Bagaimana meningkatkan active income dalam bisnis?',
				jawab: 'Tingkatkan keahlian dan nilai jasa, perbanyak pelanggan, naikkan harga secara wajar, efisienkan waktu kerja, dan bangun tim agar kapasitas bisnis bertambah.',
			},
			{
				tanya: 'Bagaimana transisi dari active ke passive income?',
				jawab: 'Sisihkan sebagian laba untuk membeli aset produktif, bangun sistem dan tim agar bisnis tidak bergantung pada pemilik, lalu diversifikasi sumber pendapatan secara bertahap.',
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
			'Ruang lingkup: <strong>keputusan investasi</strong> (aset tetap/penganggaran modal & aktiva lancar/modal kerja), <strong>keputusan keuangan</strong> (sumber, periode, biaya dana), dan <strong>keputusan dividen</strong> (dividen vs laba ditahan).',
			'Tujuan: memaksimalkan profitabilitas, meningkatkan nilai perusahaan, mengoptimalkan arus kas, mengurangi risiko keuangan, menjaga keberlanjutan, efisiensi operasional, serta memenuhi kepatuhan regulasi.',
			'Fungsi manajer keuangan: estimasi kebutuhan modal, menentukan komposisi modal (ekuitas vs utang), memilih sumber dana, mengalokasikan investasi, mengelola kas, dan melakukan kontrol keuangan (rasio, anggaran, pengendalian biaya).',
			'Komponen utama: <strong>perencanaan keuangan → penganggaran → pengendalian keuangan</strong> (membandingkan rencana vs realisasi dan mengambil tindakan korektif).',
			'<strong>Sumber modal</strong>: modal sendiri/ekuitas (setoran pemilik, laba ditahan, saham) dan modal asing/utang (pinjaman bank, obligasi, leasing, pemasok), serta hibah/crowdfunding.',
			'<strong>Struktur modal</strong> adalah keseimbangan antara ekuitas dan utang; keputusan ini memengaruhi biaya modal, likuiditas, risiko, dan profitabilitas.',
			'Laporan keuangan dasar: <strong>laba rugi</strong> (pendapatan & biaya), <strong>neraca</strong> (aset, utang, modal), dan <strong>arus kas</strong> (uang masuk & keluar).',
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
					'Solvabilitas — kemampuan bayar utang jangka panjang',
					'Profitabilitas — kemampuan menghasilkan laba',
					'Aktivitas — efisiensi penggunaan aset',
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
			'Risiko investasi: risiko pasar, kredit, likuiditas, inflasi, suku bunga, dan risiko hukum/regulasi.',
			'Strategi pengembangan: reinvestasi laba, membangun portofolio yang terdiversifikasi, riset sebelum membeli, konsultasi dengan ahli, dan evaluasi berkala.',
			'Dalam bisnis, investasi berarti membeli <strong>aset produktif</strong>, ekspansi pasar, riset & pengembangan, serta digitalisasi untuk meningkatkan daya saing.',
		],
		istilah: [
			{
				nama: 'ROI (Return on Investment)',
				apa: 'Ukuran keuntungan investasi dibandingkan modal yang dikeluarkan.',
				isi: [
					'Rumus: (keuntungan ÷ modal) × 100%',
					'Menilai efisiensi investasi',
					'Bisa dibandingkan antar pilihan',
					'Semakin tinggi, semakin menarik',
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
				tanya: 'Mengapa diversifikasi penting?',
				jawab: 'Diversifikasi menyebar risiko ke beberapa aset sehingga kerugian pada satu aset tidak menghancurkan seluruh portofolio. Prinsipnya: jangan menaruh semua dana di satu tempat.',
			},
			{
				tanya: 'Apa prinsip high risk high return?',
				jawab: 'Semakin tinggi potensi keuntungan suatu investasi, semakin tinggi pula risikonya. Investor perlu menyesuaikan pilihan dengan profil risiko, tujuan, dan jangka waktu investasinya.',
			},
		],
	},
];

export const tesLisanInfo = {
	date: 'Tes Lisan Manajemen Bisnis',
	dosen: 'Moh Haris, SE, M.Si',
};
