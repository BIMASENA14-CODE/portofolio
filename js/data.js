/* Data portofolio. Ubah isi di sini, tampilan mengikuti. */
window.PROJECTS = [
 {
  "id": "promosi",
  "rank": 1,
  "lane": "bi",
  "date": "2026-12",
  "dateLabel": "Desember 2026",
  "title": "Strategi Promosi Ritel",
  "summary": "Apakah kampanye kupon benar-benar menambah belanja, kategori mana yang peka harga, dan ke mana anggaran diskon sebaiknya dialihkan. Dihitung dari 1,47 juta transaksi sebuah jaringan supermarket.",
  "metric": "$33,7 → $2,4",
  "metricNote": "selisih belanja penerima kampanye per minggu, setelah dibandingkan dengan pelanggan yang mirip. Uji plasebo memberi $2,2, jadi dampaknya belum terbukti.",
  "tech": [
   "DuckDB",
   "SQL",
   "Python",
   "Tableau"
  ],
  "live": true,
  "image": "assets/projects/promosi-dashboard.webp",
  "facts": [
   [
    "Data",
    "1,47 jt transaksi, 2.469 rumah tangga"
   ],
   [
    "Metode",
    "Doubly robust dan uji plasebo"
   ],
   [
    "Alat",
    "DuckDB, Python, Tableau"
   ]
  ],
  "detail": {
   "category": "Dashboard Tableau · Analitik Promosi Ritel",
   "repo": "https://github.com/BIMASENA14-CODE/strategi-promosi-ritel",
   "demo": "https://public.tableau.com/app/profile/bima.sena/viz/dashboard_promosi/4Hargadandiskon",
   "demoLabel": "Buka dashboard Tableau",
   "media": [
    {
     "src": "assets/projects/promosi-dashboard.webp",
     "alt": "Dashboard Tableau Strategi Promosi Ritel",
     "caption": "Dashboard Tableau: ke kategori mana diskon sebaiknya dipindah"
    },
    {
     "src": "assets/projects/promosi-dampak.webp",
     "alt": "Selisih belanja penerima kampanye setelah disetarakan",
     "caption": "Selisih mentah $33,7 tinggal $2,4 setelah disetarakan, plasebo $2,2"
    },
    {
     "src": "assets/projects/promosi-elastisitas.webp",
     "alt": "Elastisitas harga tiap kategori",
     "caption": "Kepekaan harga tiap kategori"
    },
    {
     "src": "assets/projects/promosi-rencana.webp",
     "alt": "Rencana pemindahan diskon antar kategori",
     "caption": "Rencana diskon dengan anggaran tetap"
    },
    {
     "src": "assets/projects/promosi-kupon.webp",
     "alt": "Prediksi penukar kupon",
     "caption": "Prediksi penukar kupon, AUC 0,81"
    }
   ],
   "data": "The Complete Journey (84.51°, CC0): belanja 2.469 rumah tangga sepanjang 2017, 1,47 juta transaksi, 27 kampanye, kupon, display toko, dan brosur. Kualitas data dicek di DuckDB sebelum dianalisis.",
   "approach": "Dampak kampanye dihitung dengan pembobotan doubly robust terhadap pelanggan yang mirip, lalu diuji plasebo pada 6 minggu sebelum kampanye. Elastisitas harga dibandingkan per produk dengan dirinya sendiri, prediksi kupon diuji pada kampanye sesudah Oktober, dan alokasi diskon dioptimasi dengan batas 5% per kategori.",
   "resultTitle": "Dampak kampanye belum terbukti",
   "resultText": "Penerima kampanye belanja $33,7 lebih banyak per minggu, tetapi setelah dibandingkan dengan pelanggan yang mirip tinggal $2,4 (plasebo $2,2). Dengan anggaran diskon yang sama, penjualan 39 kategori diperkirakan naik sekitar 1,6% kalau diskon dipindah ke kategori yang lebih peka harga. Mengirim kupon ke 20% pelanggan teratas sudah menjangkau 60% penukar.",
   "limit": "Penerima kampanye tidak dipilih acak, modal barang tidak ada di data sehingga angka laba memakai asumsi, dan datanya satu jaringan toko di Amerika tahun 2017. Yang bisa dipakai adalah caranya, bukan angkanya."
  }
 },
 {
  "id": "kredit",
  "rank": 2,
  "lane": "bi",
  "date": "2026-12",
  "dateLabel": "Desember 2026",
  "title": "Strategi Kredit UMKM",
  "summary": "Pinjaman mana yang sebaiknya disetujui dan kapan aturan perlu diperketat, dari 899 ribu pinjaman usaha kecil di Amerika, termasuk yang cair menjelang krisis 2008.",
  "metric": "$11 jt → $178 jt",
  "metricNote": "perkiraan laba pinjaman 2006-2008 kalau 40% pemohon berskor terendah ditolak. Plafon yang hilang hanya 9%.",
  "tech": [
   "dbt",
   "DuckDB",
   "Scorecard",
   "Tableau"
  ],
  "live": true,
  "image": "assets/projects/kredit-dashboard.webp",
  "facts": [
   [
    "Data",
    "899 ribu pinjaman usaha kecil"
   ],
   [
    "Metode",
    "dbt, cek kebocoran, scorecard"
   ],
   [
    "Alat",
    "DuckDB, Python, Tableau"
   ]
  ],
  "detail": {
   "category": "Dashboard Tableau · Credit Risk · Data Warehouse",
   "repo": "https://github.com/BIMASENA14-CODE/strategi-kredit-umkm",
   "demo": "https://public.tableau.com/app/profile/bima.sena/viz/dashboard_kredit/3Strategi",
   "demoLabel": "Buka dashboard Tableau",
   "sheet": "https://github.com/BIMASENA14-CODE/strategi-kredit-umkm/blob/HEAD/hasil/model_keuangan_kredit.xlsx",
   "media": [
    {
     "src": "assets/projects/kredit-dashboard.webp",
     "alt": "Dashboard Tableau Strategi Kredit UMKM",
     "caption": "Dashboard Tableau: kapan aturan diperketat, dan siapa yang terdampak"
    },
    {
     "src": "assets/projects/kredit-macet.webp",
     "alt": "Pinjaman yang lebih baru macet lebih cepat",
     "caption": "Pinjaman yang lebih baru macet lebih cepat"
    },
    {
     "src": "assets/projects/kredit-kebocoran.webp",
     "alt": "Cek kebocoran data pada kolom tenor",
     "caption": "Kolom tenor membocorkan jawaban"
    },
    {
     "src": "assets/projects/kredit-scorecard.webp",
     "alt": "Hasil scorecard",
     "caption": "Scorecard: urutan risiko benar, besarnya meleset"
    },
    {
     "src": "assets/projects/kredit-strategi.webp",
     "alt": "Perbandingan strategi persetujuan",
     "caption": "Perbandingan aturan persetujuan"
    }
   ],
   "data": "899.164 pinjaman usaha kecil di Amerika (Li, Mickel, dan Taylor, 2018). Dibersihkan dengan dbt dan DuckDB menjadi satu tabel fakta dan dua tabel dimensi dengan 15 uji kualitas, tersisa 688.362 pinjaman.",
   "approach": "Cek kebocoran data (kolom tenor berubah setelah pinjaman macet, AUC 0,96 palsu turun ke sekitar 0,6), scorecard regresi logistik dengan WoE yang dilatih pada pinjaman 2001-2003, alarm macet dini, lalu model keuangan Excel dan dashboard Tableau.",
   "resultTitle": "Tolak 40% pemohon berskor terendah",
   "resultText": "Perkiraan laba pinjaman 2006-2008 naik dari $11 juta ke $178 juta dengan plafon yang hilang hanya 9%. Harga sosialnya: aturan itu menolak 75% pemohon pinjaman di bawah $25 ribu. Laba awal juga bisa menipu: lima tahun pertama terlihat untung $210 juta, tetapi akhirnya rugi $66 juta di skenario krisis.",
   "limit": "Hanya pinjaman yang sudah disetujui dan selesai yang ada di data. Bunga dan biaya adalah asumsi, dan kondisi Amerika 1995-2010 berbeda dengan Indonesia, jadi yang bisa dipakai adalah caranya."
  }
 },
 {
  "id": "dashboard",
  "rank": 3,
  "facts": [["Data", "BACI 2017–2024, 19.049 pasangan"], ["Metode", "Gravity PPML dan skor 0–100"], ["Alat", "Streamlit, DuckDB, Python"]],
  "lane": "bi",
  "date": "2026-11",
  "dateLabel": "November 2026",
  "title": "Export Opportunity Finder",
  "summary": "Dashboard interaktif yang menjawab produk Indonesia apa yang paling berpeluang diekspor ke negara mana. Skor peluang 0–100 dengan bobot dinamis, prakiraan, model gravity, dan simulator margin.",
  "metric": "19.049",
  "metricNote": "pasangan negara-produk diberi skor. Data perdagangan dunia 2017–2024 dengan uji mundur.",
  "tech": [
   "Streamlit",
   "DuckDB",
   "Gravity Model",
   "Python"
  ],
  "live": true,
  "image": "assets/export-finder.webp",
  "detail": {
   "category": "Dashboard · Model Prediktif Perdagangan",
   "repo": "https://github.com/BIMASENA14-CODE/export-opportunity-finder",
   "demo": "https://export-opportunity-finder-4wzgeafwp9d4mgwtah6ber.streamlit.app/",
   "media": [
    {
     "src": "assets/export-finder.webp",
     "alt": "Dashboard Export Opportunity Finder",
     "caption": "Tampilan utama Export Opportunity Finder"
    }
   ],
   "data": "BACI HS17 (CEPII) 2017–2024, CEPII Gravity, dan GDP World Bank untuk 9 kelompok komoditas HS 2-digit (19.049 pasangan negara-produk).",
   "approach": "Pemrosesan data jutaan baris dengan DuckDB & Parquet, indeks peluang 0–100 dari 5 komponen persentil berbobot dinamis, model gravity PPML, serta simulator margin ekspor di Streamlit.",
   "resultTitle": "Skoring 19.049 pasangan negara-produk",
   "resultText": "Backtesting menunjukkan baseline nilai tahun terakhir (log error 0,269) mengungguli ekstrapolasi tren linier (0,354).",
   "limit": "Tarif spesifik dan hambatan non-tarif belum dimasukkan ke persamaan dasar."
  }
 },
 {
  "id": "stok",
  "rank": 4,
  "facts": [["Data", "Online Retail II, 4.700 barang"], ["Metode", "Backtest 5 model dan EOQ"], ["Alat", "Streamlit, Python"]],
  "lane": "bi",
  "date": "2026-11",
  "dateLabel": "November 2026",
  "title": "Perencanaan Stok dan Pembelian",
  "summary": "Memperkirakan penjualan 5 minggu ke depan per kategori dan per barang, lalu menghitung stok pengaman agar risiko kehabisan hanya 5% beserta rencana pembelian siap unduh.",
  "metric": "17%",
  "metricNote": "lebih hemat biaya. Permintaan terpenuhi 94% dibanding 86% pada aturan umum.",
  "tech": [
   "Streamlit",
   "Gradient Boosting",
   "EOQ",
   "Python"
  ],
  "live": true,
  "image": "assets/stok-dashboard.webp",
  "detail": {
   "category": "Dashboard · Demand Forecasting · Inventory Planning",
   "repo": "https://github.com/BIMASENA14-CODE/Demand-Forecasting-and-Inventory-Planning-Dashboard",
   "demo": "https://demand-forecasting-and-inventory-planning-dashboard-6vagug5ybx.streamlit.app/",
   "media": [
    {
     "src": "assets/stok-dashboard.webp",
     "alt": "Dashboard Rencana Stok dan Pembelian",
     "caption": "Halaman ringkasan dashboard Streamlit"
    }
   ],
   "data": "Online Retail II (UCI): 4.700 barang selama 104 minggu setelah pembersihan retur dan pembatalan pesanan.",
   "approach": "Backtesting bergulir 5 model (Moving Average, SES, Croston-SBA, Seasonal Naive, dan Gradient Boosting), perhitungan safety stock berbasis kuantil, optimasi EOQ, dan simulasi persediaan dengan lead time 4 minggu.",
   "resultTitle": "17% lebih murah dari aturan umum",
   "resultText": "Pada simulasi 15 minggu, kebijakan kuantil Gradient Boosting 17% lebih hemat biaya dibanding stok 8 minggu dengan service fill rate 94% vs 86%.",
   "limit": "Asumsi biaya simpan dan lead time 4 minggu disimulasikan karena absennya data pemasok asli."
  }
 },
 {
  "id": "supplychain",
  "lane": "bi",
  "date": "2026-11",
  "dateLabel": "November 2026",
  "title": "Analisis Supply Chain DataCo Global",
  "summary": "Analisis end-to-end rantai pasok 2015–2018 dengan kerangka SCOR: scorecard KPI, matriks ABC-XYZ, EOQ dan safety stock, workbook Excel 9 sheet, serta dashboard interaktif dengan fitur Tanya Data.",
  "metric": "42,7%",
  "metricNote": "OTIF aktif dibanding SLA 90%. Keterlambatan 57,3% berakar pada desain SLA ekspedisi, bukan wilayah.",
  "tech": [
   "Excel",
   "SCOR",
   "ABC-XYZ",
   "EOQ",
   "HTML Dashboard"
  ],
  "live": true,
  "image": "assets/dataco-dashboard.webp",
  "detail": {
   "category": "Supply Chain Analytics · Business Intelligence · Excel",
   "repo": "https://github.com/BIMASENA14-CODE/supply-chain-analytics-dataco",
   "demo": "https://portofoliobima.steamcraft.online/dashboard-dataco/",
   "sheet": "https://docs.google.com/spreadsheets/d/1SweaS4ccxJlgVd6y99ZbuRoWFNrcDzeJd4cYEfCZ0wU/edit?usp=sharing",
   "media": [
    {
     "src": "assets/dataco-dashboard.webp",
     "alt": "Dashboard Supply Chain Performance DataCo",
     "caption": "Halaman Overview dashboard DataCo (index.html di repositori)"
    }
   ],
   "data": "DataCo Smart Supply Chain: 180.519 baris transaksi (Jan 2015 – Jan 2018) dan 469.977 log akses katalog web, mencakup 5 market, 164 negara tujuan, dan 118 SKU.",
   "approach": "Preservasi data mentah, pembersihan master data, scorecard KPI berbasis SCOR, matriks ABC-XYZ, perhitungan EOQ, safety stock, dan ROP di workbook Excel 9 sheet. Hasilnya dirangkum dalam dashboard HTML interaktif dengan filter tahun dan market, simulator supply plan, serta Tanya Data.",
   "resultTitle": "OTIF aktif 42,7% dibanding target SLA 90%",
   "resultText": "Keterlambatan 57,3% seragam di semua benua karena janji SLA tidak realistis: First Class terlambat 100%, Second Class sama lambatnya dengan Standard. Laba bersih $3,97 juta (margin 12%) terpotong 49,5% oleh transaksi merugi.",
   "limit": "Biaya pemesanan dan penyimpanan untuk EOQ merupakan asumsi karena data pemasok tidak tersedia. Dataset mentah berukuran besar tidak disertakan di repositori."
  }
 },
 {
  "id": "glaukoma",
  "lane": "cv",
  "date": "2026-03",
  "range": [
   "2026-02",
   "2026-04"
  ],
  "dateLabel": "Februari – April 2026",
  "title": "Deteksi Glaukoma dari Citra Fundus",
  "summary": "Pipeline EfficientNet-B4 untuk mendeteksi glaukoma dari citra fundus retina, lengkap dengan CLAHE, Grad-CAM, analisis threshold skrining, dan dashboard inferensi.",
  "metric": "0,9595",
  "metricNote": "AUC-ROC, F1 0,9319. Sensitivitas 90,82% pada 131 citra uji pasien.",
  "tech": [
   "EfficientNet-B4",
   "Grad-CAM",
   "CLAHE",
   "Computer Vision"
  ],
  "badge": "Finalis IDSC 2026",
  "detail": {
   "category": "Medical Imaging · Deep Learning · Finalis IDSC 2026",
   "repo": "https://github.com/bimasena14/HYGD-Glaucoma-Detection",
   "demo": null,
   "media": [
    {
     "src": "assets/glaucoma/gradcam-positif.webp",
     "alt": "Grad-CAM pada citra fundus GON positif",
     "caption": "Citra asli, hasil CLAHE, dan Grad-CAM (HYGD, PhysioNet)"
    },
    {
     "src": "assets/glaucoma/evaluasi.webp",
     "alt": "Evaluasi model pada 131 citra uji",
     "caption": "Evaluasi performa pada 131 citra uji"
    },
    {
     "src": "assets/glaucoma/threshold.webp",
     "alt": "Analisis threshold klasifikasi",
     "caption": "Analisis threshold: sensitivitas, spesifisitas, dan kasus terlewat"
    },
    {
     "src": "assets/certs/idsc-2026.webp",
     "alt": "Sertifikat Finalis IDSC 2026",
     "caption": "Sertifikat Finalis International Data Science Challenge 2026"
    }
   ],
   "data": "Hillel Yaffe Glaucoma Dataset (HYGD) v1.0.0 dari PhysioNet (747 citra fundus berlabel GON positif dan negatif). Dibagi per pasien agar bebas kebocoran data: 452 latih, 158 validasi, dan 131 uji.",
   "approach": "Preprocessing CLAHE di ruang warna LAB lalu resize 224×224. Ketidakseimbangan kelas ditangani dengan WeightedRandomSampler dan pos_weight. EfficientNet-B4 pretrained ImageNet dilatih dua fase (5 epoch frozen backbone + 20 epoch fine-tuning penuh), dilengkapi Grad-CAM dan analisis threshold.",
   "resultTitle": "AUC-ROC 0,9595 dan F1-score 0,9319",
   "resultText": "Akurasi uji 90,08%, sensitivitas 90,82%, dan spesifisitas 87,88%. Dengan threshold 0,30 sensitivitas naik ke 93,88% dan membawa tim menjadi Finalis International Data Science Challenge 2026.",
   "limit": "Data berasal dari satu pusat medis dan belum divalidasi lintas rumah sakit secara eksternal."
  }
 },
 {
  "id": "uiux",
  "lane": "ux",
  "date": "2025-11",
  "dateLabel": "November 2025",
  "title": "This Me: Belajar Bahasa Isyarat",
  "summary": "Rancangan UI/UX aplikasi pembelajaran bahasa isyarat inklusif (BISINDO & SIBI) bersama komunitas Tuli dengan User-Centered Design dan konsep latihan gerakan tangan.",
  "metric": "Juara 2",
  "metricNote": "DIMAS-TI 2025, divisi UI/UX Design tingkat nasional (AMLI & UNESA).",
  "tech": [
   "Figma",
   "UI/UX",
   "User-Centered Design",
   "BISINDO"
  ],
  "badge": "Juara 2 nasional",
  "detail": {
   "category": "UI/UX Design · Aplikasi Mobile Inklusif",
   "repo": null,
   "demo": null,
   "media": [
    {
     "src": "assets/this-me/poster.webp",
     "alt": "Poster aplikasi This Me",
     "caption": "Poster karya This Me — DIMAS-TI 2025"
    },
    {
     "src": "assets/certs/dimasti-juara2.webp",
     "alt": "Sertifikat Juara 2 DIMAS-TI 2025",
     "caption": "Sertifikat Juara 2 Divisi UI/UX Design"
    }
   ],
   "data": "Riset pengguna dan validasi langsung bersama rekan penyandang disabilitas Tuli untuk menjaga akurasi kurikulum BISINDO & SIBI.",
   "approach": "Enam tahap User-Centered Design di Figma: pembelajaran bahasa isyarat terstruktur, konsep Practice Mode berbasis computer vision, gamifikasi, Job Finder inklusif, dan ruang komunitas.",
   "resultTitle": "Juara 2 DIMAS-TI 2025 Tingkat Nasional",
   "resultText": "Diselenggarakan oleh Asosiasi MIPA LPTK Indonesia (AMLI) dan Universitas Negeri Surabaya.",
   "limit": "Berupa prototipe high-fidelity interaktif; integrasi MediaPipe disiapkan untuk tahap implementasi."
  }
 },
 {
  "id": "forecasting",
  "lane": "ts",
  "date": "2026-04",
  "dateLabel": "April 2026",
  "title": "Retail Sales Forecasting",
  "summary": "Prediksi penjualan harian kategori retail dan perbandingan SARIMAX bervariabel eksogen terhadap LSTM dua lapis pada dataset Corporación Favorita.",
  "metric": "44,6%",
  "metricNote": "MAPE kategori Produce dengan LSTM, turun dari 80,6%.",
  "tech": [
   "SARIMAX",
   "LSTM",
   "Time Series",
   "Streamlit"
  ],
  "detail": {
   "category": "Time Series Forecasting",
   "repo": "https://github.com/BIMASENA14-CODE/Retail-Sales-Forecasting-Corporaci-n-Favorita-SARIMAX-vs-LSTM-",
   "demo": null,
   "data": "Dataset Kaggle Store Sales (Corporación Favorita): penjualan harian 2013–2017 di 54 toko, difokuskan pada 5 kategori volume tertinggi.",
   "approach": "Pembagian temporal 80:20, membandingkan SARIMAX(1,1,1)(1,1,0,7) bervariabel eksogen (harga minyak, promo, hari libur) terhadap jaringan LSTM dua lapis.",
   "resultTitle": "MAPE Produce turun dari 80,6% ke 44,6%",
   "resultText": "LSTM unggul pada kategori berfluktuasi tinggi (Produce & Beverages), sementara SARIMAX unggul pada Grocery I, Cleaning, dan Dairy.",
   "limit": "Pemodelan dilakukan pada tingkat agregat kategori, belum per gerai individu."
  }
 },
 {
  "id": "vision",
  "lane": "cv",
  "date": "2026-04",
  "dateLabel": "April 2026",
  "title": "Identifikasi Penyakit Daun Tanaman",
  "summary": "Klasifikasi citra 3 kelas menggunakan SVM kernel RBF dengan 93 fitur handcrafted: Color Moments, HSV Histogram, GLCM, dan Local Binary Pattern.",
  "metric": "96,67%",
  "metricNote": "akurasi uji pada 751 citra. Rata-rata 96,91% pada 5-Fold Cross Validation.",
  "tech": [
   "Python",
   "SVM",
   "GLCM & LBP",
   "RBF Kernel"
  ],
  "detail": {
   "category": "Computer Vision · Klasifikasi Citra",
   "repo": "https://github.com/BIMASENA14-CODE/-Leaf-Disease-Identification-using-SVM-Handcrafted-Features",
   "demo": null,
   "data": "Dataset Leaf Disease (NSDSR) 3 kelas dengan pembagian stratified (70% latih/validasi, 30% uji / 751 citra).",
   "approach": "CLAHE, segmentasi Otsu + HSV masking, ekstraksi 93 fitur handcrafted (Color Moments, HSV Histogram, GLCM, LBP), dan klasifikasi SVM kernel RBF (C=10).",
   "resultTitle": "Akurasi uji 96,67%",
   "resultText": "F1-score weighted 96,66% dan rata-rata 5-Fold Cross Validation 96,91% ± 0,64%.",
   "limit": "Belum diuji pada foto daun lapangan dengan latar belakang kompleks."
  }
 },
 {
  "id": "nlp",
  "lane": "nlp",
  "date": "2025-11",
  "dateLabel": "November 2025",
  "title": "Deteksi Cyberbullying Berbasis NLP",
  "summary": "Klasifikasi komentar Instagram berbahasa Indonesia ke 7 kelas dengan normalisasi slang, Sastrawi terproteksi, TF-IDF bigram, dan Logistic Regression.",
  "metric": "87,4%",
  "metricNote": "akurasi, F1 0,88. Mengungguli baseline Naïve Bayes (75,6%).",
  "tech": [
   "NLP",
   "Logistic Regression",
   "TF-IDF",
   "Sastrawi"
  ],
  "detail": {
   "category": "Natural Language Processing",
   "repo": "https://github.com/BIMASENA14-CODE/Deteksi-Cyberbullying-pada-Komentar-media-sosial-Bahasa-Indonesia-",
   "demo": null,
   "data": "Komentar Instagram berbahasa Indonesia berlabel 7 kelas emosi/serangan.",
   "approach": "Normalisasi slang bahasa Indonesia, stopword mempertahankan kata negasi, stemming Sastrawi terproteksi, TF-IDF unigram-bigram (3.000 fitur), dan tuning Logistic Regression.",
   "resultTitle": "Akurasi 87,4% · F1 weighted 0,88",
   "resultText": "Mengungguli Multinomial Naïve Bayes (75,6%) secara konsisten.",
   "limit": "Ukuran sampel uji masih terbatas; eksplorasi lanjutan diarahkan ke fine-tuning IndoBERT."
  }
 },
 {
  "id": "analytics",
  "lane": "bi",
  "date": null,
  "dateLabel": "Tanpa tanggal",
  "title": "Segmentasi Nasabah Kartu Kredit",
  "summary": "Dashboard eksplorasi multivariat terhadap 8.950 nasabah kartu kredit yang mencakup distribusi fitur, korelasi, K-Means clustering, dan proyeksi PCA.",
  "metric": "4",
  "metricNote": "profil segmen nasabah. Silhouette score optimal 0,2593 pada K-Means.",
  "tech": [
   "K-Means",
   "PCA",
   "EDA",
   "Dashboard"
  ],
  "detail": {
   "category": "Clustering · Data Analytics",
   "repo": null,
   "demo": null,
   "data": "Dataset perilaku transaksi 8.950 nasabah kartu kredit.",
   "approach": "Eksplorasi distribusi multivariat, matriks korelasi, pengelompokan K-Means, dan reduksi dimensi PCA dalam dashboard interaktif.",
   "resultTitle": "4 profil segmen nasabah",
   "resultText": "Menghasilkan silhouette score optimal 0,2593 untuk pemetaan strategi pemasaran.",
   "limit": "Batas antar segmen bersifat kontinu sehingga digunakan sebagai panduan profil."
  }
 },
 {
  "id": "graph",
  "lane": "graph",
  "date": "2026-10",
  "dateLabel": "Oktober 2026",
  "title": "Rekomendasi Produk dengan Neo4j & KNN",
  "summary": "Memodelkan 1,87 juta interaksi pengunjung e-commerce RetailRocket sebagai graf Visitor–Item di Neo4j GDS dengan kemiripan Jaccard dan evaluasi temporal.",
  "metric": "1,87 jt",
  "metricNote": "interaksi dimodelkan sebagai graf. Hit@5 0,0267 dan NDCG@5 0,0108 pada matriks sparse.",
  "tech": [
   "Neo4j",
   "Graph Data Science",
   "KNN",
   "Python"
  ],
  "detail": {
   "category": "Graph Data Science · Recommender System",
   "repo": "https://github.com/BIMASENA14-CODE/UTS-GRAF-SAINS-DATA-2026",
   "demo": null,
   "data": "RetailRocket e-commerce dataset: 1,00 juta interaksi latih dan 868 ribu interaksi uji temporal.",
   "approach": "Pemodelan graf Visitor–Item di Neo4j GDS, perhitungan Node Similarity (Jaccard), dan rekomendasi User-KNN (k=5).",
   "resultTitle": "Hit@5 0,0267 · NDCG@5 0,0108",
   "resultText": "Dievaluasi secara jujur dengan pemisahan waktu pada katalog ~150 ribu item.",
   "limit": "Sparsity matriks mencapai 99,999% dengan mayoritas pengunjung hanya memiliki satu interaksi."
  }
 }
];

window.LANES = [
  { id: "bi", folder: "dashboard-bi", ext: ".dashboard",    label: "Dashboard & BI",   color: "#2B4FE0" },
  { id: "ts", folder: "peramalan", ext: ".forecast",    label: "Peramalan",        color: "#E9A100", text: "#A56C00" },
  { id: "cv", folder: "computer-vision", ext: ".model",    label: "Computer Vision",  color: "#0E9F8E", text: "#0A7F71" },
  { id: "nlp", folder: "nlp", ext: ".model",   label: "NLP",              color: "#D12F6D" },
  { id: "graph", folder: "graf", ext: ".graph", label: "Graf",             color: "#6E4BE0" },
  { id: "ux", folder: "ui-ux", ext: ".fig",    label: "UI/UX",            color: "#E4572E", text: "#C2421A" }
];

window.MARKERS = [
  { date: "2025-11", label: "Juara 2 DIMAS-TI", note: "Divisi UI/UX Design, tingkat nasional" },
  { date: "2026-04", label: "Finalis IDSC 2026", note: "International Data Science Challenge" }
];

window.RANGES = [
  { from: "2026-08", to: "2026-12", label: "Celerates CAMP (Data Analyst & BI)" }
];

window.CERTS = [
  { src: "assets/certs/idsc-2026.webp", alt: "Sertifikat Finalis International Data Science Challenge 2026", level: "Internasional, 2026", title: "Finalis International Data Science Challenge", text: "Diselenggarakan oleh UPM, UNAIR, UNMUL, dan UB melalui riset deteksi glaukoma EfficientNet-B4." },
  { src: "assets/certs/dimasti-juara2.webp", alt: "Sertifikat Juara 2 DIMAS-TI 2025", level: "Nasional, 2025", title: "Juara 2 Divisi UI/UX Design, DIMAS-TI", text: "Pagelaran Mahasiswa Nasional oleh Asosiasi MIPA LPTK Indonesia (AMLI) dan UNESA untuk karya This Me." },
  { src: "assets/certs/lks-2022.webp", alt: "Sertifikat Medali Perak LKS Tingkat Nasional 2022", level: "Nasional, 2022", title: "Medali Perak LKS Tingkat Nasional", text: "Bidang lomba Refrigeration & Air Conditioning mewakili SMK Negeri 1 Lamongan." }
];

window.TIMELINE = {
  start: "2022-01",
  end: "2026-12",
  rows: [
    { group: "Pendidikan", items: [
      { id: "smk", label: "SMK Negeri 1 Lamongan", from: "2022-01", to: "2024-06", openLeft: true, logo: "assets/logos/smkn1-lamongan.png", role: "Teknik Kelistrikan", when: "Lulus 2024", color: "#6B7C8F" },
      { id: "unesa", label: "UNESA, S1 Sains Data", from: "2024-08", to: "2026-12", openRight: true, logo: "assets/logos/unesa.png", role: "FMIPA UNESA, IPK 3,61", when: "2024 sampai sekarang", color: "#2B4FE0" },
      { id: "camp", label: "Celerates CAMP", from: "2026-08", to: "2026-12", logo: "assets/logos/celerates.png", role: "Data Analyst & Business Intelligence (Batch 5), Studi Independen Mandiri", when: "Agustus sampai Desember 2026", color: "#0E9F8E", dialog: "camp" }
    ]},
    { group: "Penghargaan", items: [
      { id: "lks", label: "LKS Nasional, Medali Perak", from: "2022-01", to: "2022-12", logo: "assets/logos/smkn1-lamongan.png", role: "Teknik Tata Udara & Pendingin, SMKN 1 Lamongan", when: "2022", color: "#E9A100", cert: 2 },
      { id: "dimasti", label: "DIMAS-TI, Juara 2", from: "2025-01", to: "2025-12", logo: "assets/logos/dimasti.png", role: "Juara 2 UI/UX Design tingkat nasional", when: "2025", color: "#E4572E", cert: 1 },
      { id: "idsc", label: "IDSC 2026, Finalis", from: "2026-02", to: "2026-04", role: "Finalis kompetisi internasional, UPM, UNAIR, UNMUL, UB", when: "Februari sampai April 2026", color: "#D12F6D", cert: 0 }
    ]},
    { group: "Kegiatan", items: [
      { id: "fun", label: "Pengabdian Masyarakat FUN", from: "2026-06", to: "2026-07", logo: "assets/logos/fun.png", role: "Desa Sambeng, Lamongan, FMIPA UNESA", when: "Juni sampai Juli 2026", color: "#6E4BE0" }
    ]}
  ],
  undated: [
    { label: "Pusat Penguatan Karakter (P2K) UNESA", role: "Koordinator Divisi Kewirausahaan", logo: "assets/logos/p2k.png" },
    { label: "Pekan Raya Mahasiswa UNESA", role: "Panitia Media & Public Relations" }
  ]
};

window.WORKFLOW = [
  { name: "Kumpulkan", note: "Ingestion" },
  { name: "Bersihkan", note: "Wrangling" },
  { name: "Eksplorasi", note: "EDA" },
  { name: "Modeling", note: "ML dan DL" },
  { name: "Evaluasi", note: "Backtest" },
  { name: "Dashboard", note: "Antarmuka keputusan" }
];

window.SKILLS = [
  { group: "Bahasa utama", items: ["Python", "R (Statistik)", "SQL"] },
  { group: "Analitik & BI", items: ["Dashboard Tableau & Streamlit", "Data warehouse (dbt, DuckDB)", "Analisis promosi dan kredit", "Storytelling dengan data"] },
  { group: "Machine learning", items: ["Classification", "Time Series", "Computer Vision", "NLP", "Clustering"] },
  { group: "Perangkat", items: ["Tableau", "dbt", "Streamlit", "DuckDB", "Neo4j", "Jupyter", "R Studio", "GitHub"] },
  { group: "Sedang didalami", items: ["Power BI", "Graph Data Science", "IndoBERT"] },
  { group: "Soft skill", items: ["Problem Solving", "Communication"] }
];

/* Kartu "How I can help": warna kartu, ikon, dan isi keahlian */
window.SERVICES = [
  { title: "Analytics & BI", color: "#FFB81C", ink: "#14141A", icon: "bi",
    items: ["Data Analysis", "Interactive Dashboard", "Data Warehouse & ETL", "Storytelling"] },
  { title: "Machine learning", color: "#1E8CFF", ink: "#fff", icon: "ml",
    items: ["Classification", "Time Series", "Clustering", "Backtesting"] },
  { title: "Vision, language & graph", color: "#7A3CF0", ink: "#fff", icon: "vision",
    items: ["Computer Vision", "NLP", "Graph Data Science", "Neo4j"] },
  { title: "Code & tools", color: "#19B96B", ink: "#fff", icon: "code",
    items: ["Python", "R (Statistik)", "SQL", "Tableau", "dbt", "DuckDB", "GitHub"] }
];
window.LEARNING = ["Power BI", "Graph Data Science", "IndoBERT"];
