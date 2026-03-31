// Setup Mock Data
// Force moderation mode: all comments go to admin approval queue
localStorage.setItem('healthup_auto_approve', 'false');
const kategoriData = [
    { id: 1, nama: 'Kesehatan Remaja', ikon: 'people', color: '#8B5CF6', bg: '#EDE9FE', desc: 'Edukasi dan gaya hidup sehat remaja.' },
    { id: 2, nama: 'Kesehatan Mental', ikon: 'heart-half', color: '#EC4899', bg: '#FCE7F3', desc: 'Informasi stres, kecemasan, dan keseimbangan emosional.' },
    { id: 3, nama: 'Reproduksi', ikon: 'male-female', color: '#F59E0B', bg: '#FEF3C7', desc: 'Edukasi organ reproduksi dan kesehatan seksual.' },
    { id: 4, nama: 'Germas', ikon: 'bicycle', color: '#10B981', bg: '#D1FAE5', desc: 'Gerakan Masyarakat Hidup Sehat.' },
    { id: 5, nama: 'PHBS', ikon: 'water', color: '#0EA5E9', bg: '#E0F2FE', desc: 'Perilaku Hidup Bersih dan Sehat.' },
    { id: 6, nama: 'Kesehatan Umum', ikon: 'medkit', color: '#EF4444', bg: '#FEE2E2', desc: 'Informasi penyakit umum dan pencegahan.' }
];

let artikelData = [
    {
        id: 1,
        judul: 'Mengatasi Stres Akademik di Kalangan Remaja',
        kategoriId: 2,
        kategoriNama: 'Kesehatan Mental',
        img: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
        deskripsi: 'Panduan mengenali gejala stres, cara mengatasi tekanan, dan mencari bantuan...',
        konten: `
            <p>Stres akademik adalah tantangan nyata. Tekanan untuk nilai tinggi seringkali menjadi pemicu utama yang membawa dampak psikologis dari susah tidur, hingga motivasi belajar yang turun drastis tanpa alasan jelas.</p>
            <p>Melakukan manajemen waktu menggunakan teknik belajar Pomodoro, hingga menjaga jeda keseimbangan relaksasi hobi sangat dianjurkan. Jika stres konstan berlarut, segera cari orang tua atau mentor medis.</p>
            <div style="margin-top:15px; padding:12px; background:var(--light-gray); border-left:4px solid var(--primary); border-radius:4px;">
                <strong>Sumber Pembacaan Lebih Lanjut:</strong><br>
                <a href="https://id.wikipedia.org/wiki/Stres" target="_blank" style="color:var(--primary); font-weight:600; text-decoration:none;">Ensiklopedia Psikologi & Stres di Wikipedia</a>
            </div>
        `,
        likes: 120,
        tanggal: '15 Okt 2026',
        komentar: [
            { id: 1, author: 'Siti Rahma', teks: 'Artikel yang sangat membantu menghadapi ujian!' }
        ]
    },
    {
        id: 2,
        judul: 'Penerapan PHBS: Dari Rumah Hingga Lingkungan Sekolah',
        kategoriId: 5,
        kategoriNama: 'PHBS',
        img: 'https://images.unsplash.com/photo-1584483766114-2cea6facdf57?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
        deskripsi: 'Kebiasaan mencuci tangan dan sanitas lingkungan untuk menekan angka infeksi menular...',
        konten: `
            <p>Perilaku Hidup Bersih dan Sehat (PHBS) adalah sekumpulan kebiasaan dasar. Menurut data Kemenkes, angka mencuci tangan pakai sabun masih berkisar 49%, padahal infeksi perut dan kulit bermuara dari kelalaian higienitas ini.</p>
            <p>Langkah tercepat menyukseskan PHBS adalah penyediaan keran air bersih di gerbang sekolah dan pengelolaan tempat sampah berlapis. Mari kita jadikan lingkungan bersih sebagai prioritas komite.</p>
            <div style="margin-top:15px; padding:12px; background:var(--light-gray); border-left:4px solid var(--primary); border-radius:4px;">
                <strong>Sumber Pembacaan Lebih Lanjut:</strong><br>
                <a href="https://id.wikipedia.org/wiki/Perilaku_Hidup_Bersih_dan_Sehat" target="_blank" style="color:var(--primary); font-weight:600; text-decoration:none;">Baca Ensiklopedia PHBS di Wikipedia</a>
            </div>
        `,
        likes: 85,
        tanggal: '12 Okt 2026',
        komentar: []
    },
    {
        id: 3,
        judul: 'Panduan Gizi Seimbang untuk Sistem Reproduksi Sehat',
        kategoriId: 3,
        kategoriNama: 'Reproduksi',
        img: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
        deskripsi: 'Defisiensi nutrisi menjadi faktor risiko infertilitas. Ketahui peran mikronutrien penting di sini.',
        konten: `
            <p>Kesehatan reproduksi dipengaruhi langsung oleh gizi per harinya. Keseimbangan insulin serta mikronutrien memainkan peran besar dalam mengatur profil hormon remaja hingga dewasa.</p>
            <p>Asupan seperti Seng (Zinc), Zat Besi pada daging kemerahan (sapi), telur, serta Asam Folat sangat dibutuhkan agar siklus datang bulan remaja puteri stabil, maupun regenerasi hormon pubertas pria teroptimalkan dengan matang.</p>
            <div style="margin-top:15px; padding:12px; background:var(--light-gray); border-left:4px solid var(--primary); border-radius:4px;">
                <strong>Sumber Pembacaan Lebih Lanjut:</strong><br>
                <a href="https://id.wikipedia.org/wiki/Gizi_seimbang" target="_blank" style="color:var(--primary); font-weight:600; text-decoration:none;">Telusuri Ensiklopedia Gizi Seimbang di Wikipedia</a>
            </div>
        `,
        likes: 304,
        tanggal: '10 Okt 2026',
        komentar: []
    },
    {
        id: 4,
        judul: 'Transisi Menuju GERMAS yang Penuh Rutinitas',
        kategoriId: 4,
        kategoriNama: 'Germas',
        img: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
        deskripsi: 'PTM mendominasi kematian di Indonesia. Germas adalah garda pertama untuk menurunkannya.',
        konten: `
            <p>Gerakan Masyarakat Hidup Sehat (Germas) adalah inisiatif proaktif mengatasi Penyakit Tidak Menular (PTM) yang sangat membeludak, seperti Hipertensi hingga Stroke.</p>
            <p>Agendanya cukup mudah: 1) Cek tensi 6 bulan sekali rutin, 2) Makan sayuran warna warni setiap hidangan, 3) Meluangkan 30 menit sehari olah tubuh minimal aerobik peregangan lari-lari kecil agar sirkulasi nafas bersih.</p>
            <div style="margin-top:15px; padding:12px; background:var(--light-gray); border-left:4px solid var(--primary); border-radius:4px;">
                <strong>Sumber Pembacaan Lebih Lanjut:</strong><br>
                <a href="https://id.wikipedia.org/wiki/Kesehatan_masyarakat" target="_blank" style="color:var(--primary); font-weight:600; text-decoration:none;">Baca Pengantar Kesehatan Masyarakat di Wikipedia</a>
            </div>
        `,
        likes: 215,
        tanggal: '05 Okt 2026',
        komentar: []
    },
    {
        id: 5,
        judul: 'Mengenal Tanda-tanda Awal Gangguan Pada Penyakit Jantung',
        kategoriId: 6,
        kategoriNama: 'Kesehatan Umum',
        img: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=80',
        deskripsi: 'Nyeri dada mendadak bukan satu-satunya indikator tanpa disadari awal keluhannya.',
        konten: `
            <p>Menurut rekap badan jantung nasional dan dunia, organ kardiovaskular masih menjadi penyebab kejatuhan populasi terbesar tahun ini. Jangan lengah mendeteksi gejalanya secara dini.</p>
            <p>Gejala prodromal berupa kelelahan tanpa alasan jelas di siang hari, detak jantung mendadak berdebar cepat selagi santai (aritmia), apalagi ditunjang dengan sesak bahu. Periksakan segera memakai standar Elektrokardiogram terjangkau di area puskesmas terdekat.</p>
            <div style="margin-top:15px; padding:12px; background:var(--light-gray); border-left:4px solid var(--primary); border-radius:4px;">
                <strong>Sumber Pembacaan Lebih Lanjut:</strong><br>
                <a href="https://id.wikipedia.org/wiki/Penyakit_kardiovaskular" target="_blank" style="color:var(--primary); font-weight:600; text-decoration:none;">Info Penyakit Kardiovaskular di Wikipedia</a>
            </div>
        `,
        likes: 412,
        tanggal: '01 Okt 2026',
        komentar: []
    },
    {
        id: 6,
        judul: 'Dampak Layar Ponsel & Media Sosial Terhadap Otak Remaja',
        kategoriId: 1,
        kategoriNama: 'Kesehatan Remaja',
        img: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1000&q=80',
        deskripsi: 'Efek paparan stimulus berlebihan sebanding dengan krisis kecanduan fokus jangka pendek.',
        konten: `
            <p>Layar digital luminescent pada malam hari berdampak kuat menyurutkan produksi melatonin (faktor penenang syaraf jam biologis untuk mengantuk secara alami).</p>
            <p>Solusi pragmatis seperti mematikan lampu layar setidaknya minimum 1 jam sebelum tidur malam adalah tameng terdepan menjaga keutuhan gelombang tidur <em>Deep Sleep</em> milik para milenial yang sibuk pada layar telepon genggam.</p>
            <div style="margin-top:15px; padding:12px; background:var(--light-gray); border-left:4px solid var(--primary); border-radius:4px;">
                <strong>Sumber Pembacaan Lebih Lanjut:</strong><br>
                <a href="https://id.wikipedia.org/wiki/Kecanduan_komputer" target="_blank" style="color:var(--primary); font-weight:600; text-decoration:none;">Baca Sindrom Kecanduan Layar Digital di Wikipedia</a>
            </div>
        `,
        likes: 189,
        tanggal: '29 Sep 2026',
        komentar: []
    },
    {
        id: 7,
        judul: 'Vaksinasi Dasar Keluarga: Bukan Sekadar Urusan Bayi',
        kategoriId: 6,
        kategoriNama: 'Kesehatan Umum',
        img: 'https://images.unsplash.com/photo-1584362917165-526a968579e8?auto=format&fit=crop&w=1000&q=80',
        deskripsi: 'Tinjauan lengkap tentang memudarnya antibodi kelompok bila booster imunisasi dewasa terlewat.',
        konten: `
            <p>Vaksinasi tidak otomatis kekal perisainya saat kita sudah tua. Pelacakan memori vaksinasi Tetanus sering kali kedaluwarsa sewaktu Anda mencapai rentang dewasa produktif (umur 25-30 tahunan).</p>
            <p>Lakukan <em>booster</em> tambahan seperti Influenza musiman tahunan maupun pembaruan antibodi Pneumokokus bagi kelompok rentan lansia orang tua Anda secara kolektif berbarengan di klinik kelurahan rujukan.</p>
            <div style="margin-top:15px; padding:12px; background:var(--light-gray); border-left:4px solid var(--primary); border-radius:4px;">
                <strong>Sumber Pembacaan Lebih Lanjut:</strong><br>
                <a href="https://id.wikipedia.org/wiki/Vaksinasi" target="_blank" style="color:var(--primary); font-weight:600; text-decoration:none;">Ensiklopedia Konsep Vaksin & Imunisasi di Wikipedia</a>
            </div>
        `,
        likes: 310,
        tanggal: '20 Sep 2026',
        komentar: []
    },
    {
        id: 8,
        judul: 'Sarapan dan Konsentrasi di Kelas: Ada Hubungannya?',
        kategoriId: 4,
        kategoriNama: 'Germas',
        img: 'https://images.unsplash.com/photo-1495214783159-3503fd1b572d?auto=format&fit=crop&w=1000&q=80',
        deskripsi: 'Glikemik dan asupan nutrisi performa untuk mengurangi error ujian sekolah.',
        konten: `
            <p>Jeda terlampau panjang sehabis terlelap menahan lambung tidak mencerna apa-apa menghabiskan lumbung cadangan energi Anda. Remaja yang bolos sarapan terbukti lambat bereaksi hingga 50 persen di dalam pengerjaan materi pelajaran eksak keras pagi harinya.</p>
            <p>Sajian minimal gandum potong ringan dicampur protein rebusan ayam atau telur satu butir saja sudah menyuntik asupan gizi super padat tanpa membuat rasa mengantuk karena kekenyangan.</p>
            <div style="margin-top:15px; padding:12px; background:var(--light-gray); border-left:4px solid var(--primary); border-radius:4px;">
                <strong>Sumber Pembacaan Lebih Lanjut:</strong><br>
                <a href="https://id.wikipedia.org/wiki/Sarapan" target="_blank" style="color:var(--primary); font-weight:600; text-decoration:none;">Baca Ensiklopedia Ilmu Pengetahuan Sarapan di Wikipedia</a>
            </div>
        `,
        likes: 275,
        tanggal: '18 Sep 2026',
        komentar: []
    },
    {
        id: 9,
        judul: 'Pentingnya Mengelola Kesedihan Berkepanjangan (Depresi)',
        kategoriId: 2,
        kategoriNama: 'Kesehatan Mental',
        img: 'https://images.unsplash.com/photo-1498677231914-50e18147d34c?auto=format&fit=crop&w=1000&q=80',
        deskripsi: 'Pahami langkah pemulihan dari belenggu depresi sebelum menghujam fisik...',
        konten: `
            <p>Kesehatan mental adalah pilar utama aktivitas produktif harian. Perbedaan antara sekadar rasa lelah batin dan depresi mayor terletak pada durasi konsistensi dan kemerosotan selera mendasar pada hobi lama.</p>
            <p>Konseling dini bukan petanda hilangnya mentalitas seseorang, melainkan langkah penyelamatan paling efisien secara klinis sebelum masuk ke fase psikosomatis yang menggerogoti sistem imun.</p>
            <div style="margin-top:15px; padding:12px; background:var(--light-gray); border-left:4px solid var(--primary); border-radius:4px;">
                <strong>Sumber Pembacaan Lebih Lanjut:</strong><br>
                <a href="https://id.wikipedia.org/wiki/Depresi_(psikologi)" target="_blank" style="color:var(--primary); font-weight:600; text-decoration:none;">Ensiklopedia Penanganan Depresi (Wikipedia)</a>
            </div>
        `,
        likes: 195,
        tanggal: '10 Sep 2026',
        komentar: []
    },
    {
        id: 10,
        judul: 'Memahami Perubahan Hormonal Remaja & Pubertas',
        kategoriId: 3,
        kategoriNama: 'Reproduksi',
        img: 'https://images.unsplash.com/photo-1518152006812-edab29b069ac?auto=format&fit=crop&w=1000&q=80',
        deskripsi: 'Dinamika gejolak emosi dan siklus reproduksi remaja dipicu oleh hormon laten pubertas.',
        konten: `
            <p>Usia transisi anak menuju kematangan somatik sangat krusial bagi kesuburan organ reproduksi awal. Dinamika hormon esterogen maupun testosteron kerap menaburkan rasa panik bagi milenial dini di sekolah.</p>
            <p>Kurangnya pengawasan gizi, istirahat tak optimal, dan minimnya pengetahuan perihal wajar-tidaknya ritme metabolisme acap kali menjadi pemicu kepanikan ini. Edukasi biologis fundamental di rumah adalah jalan keluarnya.</p>
            <div style="margin-top:15px; padding:12px; background:var(--light-gray); border-left:4px solid var(--primary); border-radius:4px;">
                <strong>Sumber Pembacaan Lebih Lanjut:</strong><br>
                <a href="https://id.wikipedia.org/wiki/Pubertas" target="_blank" style="color:var(--primary); font-weight:600; text-decoration:none;">Wawasan Proses Pubertas Reproduksi (Wikipedia)</a>
            </div>
        `,
        likes: 312,
        tanggal: '05 Sep 2026',
        komentar: []
    },
    {
        id: 11,
        judul: 'Mitos Khasiat Minuman Bersoda untuk Stamina Lari',
        kategoriId: 6,
        kategoriNama: 'Kesehatan Umum',
        img: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=1000&q=80',
        deskripsi: 'Air mineral vs gula cair berkarbonasi? Lihat langsung komparasinya dalam medis.',
        konten: `
            <p>Sering kali setelah turnamen kelas sekolah olahraga ditutup, pilihan meminum karbonasi sirup berbusa dianggap penyelamat lelah instan yang tak tertandingi karena sensasi kejut dari gelombang gulanya ke kerongkongan.</p>
            <p>Padahal realitanya sel pankreas Anda tersiksa hebat dan dehidrasi berlanjut setelah lonjakan insulin dalam pembuluh darah menyusut turun gila-gilaan hanya dalam jeda seperempat jam. Berfokuslah pada pengganti cairan isotonis atau air murni segar tanpa karbonasi gula palsu.</p>
            <div style="margin-top:15px; padding:12px; background:var(--light-gray); border-left:4px solid var(--primary); border-radius:4px;">
                <strong>Sumber Pembacaan Lebih Lanjut:</strong><br>
                <a href="https://id.wikipedia.org/wiki/Minuman_ringan" target="_blank" style="color:var(--primary); font-weight:600; text-decoration:none;">Baca Definisi Minuman Ringan & Risiko (Wikipedia)</a>
            </div>
        `,
        likes: 243,
        tanggal: '01 Sep 2026',
        komentar: []
    },
    {
        id: 12,
        judul: 'Rutinitas Kebugaran Jasmani Tanpa Harus ke Gym',
        kategoriId: 4,
        kategoriNama: 'Germas',
        img: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1000&q=80',
        deskripsi: 'Aktivasi ruang sempit keluarga untuk peregangan otot senam yang ampuh hancurkan lemak.',
        konten: `
            <p>Sejumlah anggota komunitas sering kali menyalahkan keterbatasan jarak akses sentral gym elit atau masalah mahalnya keanggotaan fitness center bulanan yang berakibat gagalnya target Germas hidup selayaknya atlet sehat.</p>
            <p>Di ruang tamu sempit sekalipun latihan beban memanfaatkan gaya gravitasi berat anggota tubuh sendiri layaknya seni senam kalistenik standar Push-Up dan Planking harian nyatanya bisa memberangus kebiasaan rebahan merusak tanpa modal sepeser pun secara ekonomis.</p>
            <div style="margin-top:15px; padding:12px; background:var(--light-gray); border-left:4px solid var(--primary); border-radius:4px;">
                <strong>Sumber Pembacaan Lebih Lanjut:</strong><br>
                <a href="https://id.wikipedia.org/wiki/Kebugaran_jasmani" target="_blank" style="color:var(--primary); font-weight:600; text-decoration:none;">Ensiklopedia Anatomi Kebugaran Fisik (Wikipedia)</a>
            </div>
        `,
        likes: 198,
        tanggal: '28 Agu 2026',
        komentar: []
    },
    {
        id: 13,
        judul: 'Mendeteksi Gangguan Kecemasan (Anxiety) Sejak Dini',
        kategoriId: 2,
        kategoriNama: 'Kesehatan Mental',
        img: 'https://images.unsplash.com/photo-1543326727-cf6c31e8fcc5?auto=format&fit=crop&w=1000&q=80',
        deskripsi: 'Detak jantung memburu dan keringat dingin tanpa alasan yang jelas? Mari bedah pemicunya.',
        konten: `
            <p>Rasa gugup adalah respons purba manusiawi saat presentasi atau sidang penting. Tetapi jika jantung Anda bergedup kencang secara konstan layaknya sirine berbunyi setiap hari meski Anda sedang bersantai di rumah, ini adalah tanda lampu merah.</p>
            <p>Gangguan Kecemasan Umum (GAD) bukanlah suatu pilihan. Segera kenali rutinitas pernapasan teknik 4-7-8 untuk menekan gelombang kortisol. Hindari kafein buatan secara berlebihan karena dapat memperparah palpitasi di rongga dada.</p>
            <div style="margin-top:15px; padding:12px; background:var(--light-gray); border-left:4px solid var(--primary); border-radius:4px;">
                <strong>Sumber Pembacaan Lebih Lanjut:</strong><br>
                <a href="https://id.wikipedia.org/wiki/Gangguan_kecemasan" target="_blank" style="color:var(--primary); font-weight:600; text-decoration:none;">Baca Profil Gangguan Kecemasan (Wikipedia)</a>
            </div>
        `,
        likes: 315,
        tanggal: '20 Agu 2026',
        komentar: []
    },
    {
        id: 14,
        judul: 'Pentingnya Rutin Mengecek Anatomi Payudara (SADARI)',
        kategoriId: 3,
        kategoriNama: 'Reproduksi',
        img: 'https://images.unsplash.com/photo-1563203920-569dcd0e7de8?auto=format&fit=crop&w=1000&q=80',
        deskripsi: 'Sentuhan mandiri menyelamatkan harapan hidup. Pelajari rabaan sadar sejak pubertas.',
        konten: `
            <p>SADARI (Periksa Payudara Sendiri) adalah metode paling sederhana yang tidak dipungut biaya namun memegang peran sebagai panglima terdepan pendetuksi mutasi kanker ginekologi sebelum terlambat menjalar ke stadium akhir.</p>
            <p>Biasakan berdiri dan meraba pelan di depan cermin dua kali per bulan (disarankan tujuh hingga sepuluh hari usai darah haid berhenti total, karena jaringan sedang sangat relaks). Mewaspadai benjolan kasar abnormal adalah modal kesembuhan seratus persen.</p>
            <div style="margin-top:15px; padding:12px; background:var(--light-gray); border-left:4px solid var(--primary); border-radius:4px;">
                <strong>Sumber Pembacaan Lebih Lanjut:</strong><br>
                <a href="https://id.wikipedia.org/wiki/Kanker_payudara" target="_blank" style="color:var(--primary); font-weight:600; text-decoration:none;">Tentang Tumor Payudara di Wikipedia</a>
            </div>
        `,
        likes: 541,
        tanggal: '15 Agu 2026',
        komentar: []
    },
    {
        id: 15,
        judul: 'Dampak Malas Sikat Gigi terhadap Kerusakan Pipa Jantung',
        kategoriId: 5,
        kategoriNama: 'PHBS',
        img: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1000&q=80',
        deskripsi: 'Rahasia plak kuman di gusi berdarah bisa berujung pada sumbatan fatal kardiovaskular.',
        konten: `
            <p>Menyepelekan PHBS krusial seperti menggosok gigi setidaknya minimal 2 menit dua kali harian ternyata bisa menumbalkan organ yang sama sekali tak terbayangkan: Jantung Koroner!</p>
            <p>Riset kedokteran medis moden menemukan rantai kuat infeksi kronis plak bakteri Streptococcus sanguinis di celah rongga gusi periodontal bisa menyebar masif ke jalur sirkulasi arteri vena lalu menempel mengeraskan klep aorta jantung, mengakibatkan Endokarditis!</p>
            <div style="margin-top:15px; padding:12px; background:var(--light-gray); border-left:4px solid var(--primary); border-radius:4px;">
                <strong>Sumber Pembacaan Lebih Lanjut:</strong><br>
                <a href="https://id.wikipedia.org/wiki/Kesehatan_gigi_dan_mulut" target="_blank" style="color:var(--primary); font-weight:600; text-decoration:none;">Hubungan Penyakit Gigi (Wikipedia)</a>
            </div>
        `,
        likes: 182,
        tanggal: '10 Agu 2026',
        komentar: []
    },
    {
        id: 16,
        judul: 'Mengganti Camilan Vending Machine dengan Buah Segar',
        kategoriId: 4,
        kategoriNama: 'Germas',
        img: 'https://images.unsplash.com/photo-1606923829579-0cb981a83e2e?auto=format&fit=crop&w=1000&q=80',
        deskripsi: 'Mengapa biskuit selai Anda selalu membikin rasa lelah muncul di jam 2 siang? Ini jawabannya.',
        konten: `
            <p>Jajan pabrikan mesin atau kantin sekolah memiliki ciri khusus: Sangat sarat kalori karbohidrat terfinasi, tinggi sirup ekstrak, namun nol serat kasar. Akibat kebiasaan ini gula darah menyentak tajam lalu meluncur jatuh (Sugar Crash) menimbulkan kantuk parah kronis pasca jam rawan makan siang kelas Anda.</p>
            <p>Siapkan kotak bekal pisang potong, sebongkah apel ranum, atau pir. Serat lambat uraian dalam buah menahan pelepasan fruktosa menjadi sangat konstan ke batas otak anda, sehingga Anda bertenaga konsisten stabil tanpa efek mengantuk dadakan!</p>
            <div style="margin-top:15px; padding:12px; background:var(--light-gray); border-left:4px solid var(--primary); border-radius:4px;">
                <strong>Sumber Pembacaan Lebih Lanjut:</strong><br>
                <a href="https://id.wikipedia.org/wiki/Buah" target="_blank" style="color:var(--primary); font-weight:600; text-decoration:none;">Baca Ensiklopedia Nutrisi Buah & Diet Alami</a>
            </div>
        `,
        likes: 211,
        tanggal: '05 Agu 2026',
        komentar: []
    },
    {
        id: 17,
        judul: 'Mengapa Durasi Tidur Sangat Memengaruhi Sistem Imun Cepat Sakit',
        kategoriId: 6,
        kategoriNama: 'Kesehatan Umum',
        img: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=1000&q=80',
        deskripsi: 'Sering radang tenggorokan? Pertanyaan pertamanya, berapa jam Anda pejamkan mata per hari?',
        konten: `
            <p>Tubuh bukan mesin motor karburator yang harus jalan 24 jam. Pada siklus kegelapan malam kelenjar organ memproduksi badai senyawa protein bernama Sitokin (garis depan penjaga antibodi dalam pertahanan seluler pembasmidemo infeksi radang pernapasan harian).</p>
            <p>Kurang tidur sedemikian kronis memblokade total pelepasan hormon Sitokin ini turun drastis! Menggenapkan sisa lelap menjadi 7 sampai 8 jam adalah harga mutlak paling purba manusia memulihkan benteng tahan banting dirinya setiap keesokkan matahari tiba lagi bersinar.</p>
            <div style="margin-top:15px; padding:12px; background:var(--light-gray); border-left:4px solid var(--primary); border-radius:4px;">
                <strong>Sumber Pembacaan Lebih Lanjut:</strong><br>
                <a href="https://id.wikipedia.org/wiki/Tidur" target="_blank" style="color:var(--primary); font-weight:600; text-decoration:none;">Ketahui Lebih Terkait Ilmu Tidur Mamalia (Wikipedia)</a>
            </div>
        `,
        likes: 673,
        tanggal: '01 Agu 2026',
        komentar: []
    },
    {
        id: 18,
        judul: 'Bahaya Laten Rokok Elektrik (Vaping) di Paru-Paru Milenial',
        kategoriId: 1,
        kategoriNama: 'Kesehatan Remaja',
        img: 'https://images.unsplash.com/photo-1563212036-6e94e9f5ff94?auto=format&fit=crop&w=1000&q=80',
        deskripsi: 'Cairan asap rasa berry sama sekali bukan vitamin paru, melainkan kumpulan formaldehida pengikis silia tipis saluran pernapasan.',
        konten: `
            <p>Propaganda dagang yang memasarkan Vape (Rokok Uap) dengan rasa manis aromatik sengaja didesain menjebak usia sekolah. Hal ini sama sekali berbahaya: Vape bukanlah metode menghentikan tembakau tradisional, justru transisi pencetak racun kimia Diacetyl baru!</p>
            <p>Badan regulasi mengonfirmasi letupan pemanasan suhu tinggi pada koil Vaping mensintesis perpaduan penguapan silia penyebab langsung ledakan radang Paru Berondong Jagung (Popcorn Lung) paru menahun dan kegagalan pertukaran alveolus secara diam-diam. Jauhi dari radius seratus meter alat uap pemanggang nikotin sintetis beracun ini.</p>
            <div style="margin-top:15px; padding:12px; background:var(--light-gray); border-left:4px solid var(--primary); border-radius:4px;">
                <strong>Sumber Pembacaan Lebih Lanjut:</strong><br>
                <a href="https://id.wikipedia.org/wiki/Rokok_elektronik" target="_blank" style="color:var(--primary); font-weight:600; text-decoration:none;">Ensiklopedia Vaping Rokok Elektronik (Wikipedia)</a>
            </div>
        `,
        likes: 418,
        tanggal: '25 Jul 2026',
        komentar: []
    },
    {
        id: 19,
        judul: 'Tercekat Obsesi Prestasi: Bahaya Toxic Productivity di Kampus',
        kategoriId: 2,
        kategoriNama: 'Kesehatan Mental',
        img: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1000&q=80',
        deskripsi: 'Gila lembur kepanitiaan atau ikut sepuluh BEM secara paralel? Ketahui keambrukan fasenya.',
        konten: `
            <p>Hustle culture membius usia transisi perkuliahan muda mudi masa kini merasa gagal secara batin jika tak membawa pulang deretan tiga medali olimpiade akademik plus sepuluh resume organisasi per tiga semesternya, menumbuhkan sindrom *Toxic Productivity* mematikan senyuman tulus.</p>
            <p>Jika perasaan tidak berguna menjangkiti kepala kita pada jam kosong jeda hiburan di ahad siang yang seyogyanya diisi bersantai rebahan normal bermain konsol favorit, itu berarti psikologis Anda tengah dirusak obsesi berlebihan yang kelak mengikis nalar kreatif asali empati sejati yang sesungguhnya lebih diminati perusahaan kerja ketimbang segudang daftar riwayat cetak mekanisasi memori robotik lelah tak tertahankan.</p>
            <div style="margin-top:15px; padding:12px; background:var(--light-gray); border-left:4px solid var(--primary); border-radius:4px;">
                <strong>Sumber Pembacaan Lebih Lanjut:</strong><br>
                <a href="https://id.wikipedia.org/wiki/Sindrom_kelelahan_kronis" target="_blank" style="color:var(--primary); font-weight:600; text-decoration:none;">Baca Referensi Terkait Kelelahan Kronis Otak (Wikipedia)</a>
            </div>
        `,
        likes: 219,
        tanggal: '20 Jul 2026',
        komentar: []
    },
    {
        id: 20,
        judul: 'Mengenal Ancaman Diabetes Melitus yang Bergeser Menyerang Usia Muda',
        kategoriId: 6,
        kategoriNama: 'Kesehatan Umum',
        img: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&w=1000&q=80',
        deskripsi: 'Sakit kencing gula tak lagi menghantui pria lima puluh tahunan; cermati ancamannya pada usia kepala dua.',
        konten: `
            <p>Coba renungi, berapa asupan gelas kopi boba gula aren literan atau cokelat tebal kekinian yang mengalir ke tenggorokan Anda sepanjang minggu lampau ini berturut-turut tiada jeda? Pankreas tidak dibekali asuransi toleransi pengolahan tak hingga meredam tumpukan kalori pekat murni glukosa modifikasi sedemikian ekstrim!</p>
            <p>Fenomena resistensi insulin di ambang remaja kepala duaan sekarang melonjak persentasenya membayangi generasi Y dan Z. Jika tengkuk menghitam ruam (Acanthosis Nigricans), berat turun namun rasa haus buang air semalaman terasa ganas meradang haus dahaga tiada wajar tak tertahankan segera ketok palu uji tes panel HbA1c bergegas ke biro lab klinis pusat.</p>
            <div style="margin-top:15px; padding:12px; background:var(--light-gray); border-left:4px solid var(--primary); border-radius:4px;">
                <strong>Sumber Pembacaan Lebih Lanjut:</strong><br>
                <a href="https://id.wikipedia.org/wiki/Diabetes_melitus" target="_blank" style="color:var(--primary); font-weight:600; text-decoration:none;">Portal Pengetahuan Definisi Penuh Diabetes Tipe 2 (Wikipedia)</a>
            </div>
        `,
        likes: 544,
        tanggal: '15 Jul 2026',
        komentar: []
    }
];

// App State
let loadedArts = localStorage.getItem('healthup_articles');
if (loadedArts) {
    artikelData = JSON.parse(loadedArts);
} else {
    localStorage.setItem('healthup_articles', JSON.stringify(artikelData));
}

let currentUser = JSON.parse(sessionStorage.getItem('healthup_current_user') || 'null'); 
let activeArticleId = null;

// DOM Elements
const catGrid = document.getElementById('categoryGrid');
const artList = document.getElementById('articleList');

const loginModal = document.getElementById('loginModal');
const articleModal = document.getElementById('articleModal');
const btnCloseLogin = document.getElementById('closeLoginModal');
const btnCloseArticle = document.getElementById('closeArticleModal');
const navLoginBtn = document.getElementById('navLoginBtn');
const loginForm = document.getElementById('loginForm');

const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');

// Init
document.addEventListener('DOMContentLoaded', () => {
    checkLoginState();
    renderKategori();
    renderArtikel(artikelData);
    setupEvents();

    // Check for article parameter to open specific modal
    const urlParams = new URLSearchParams(window.location.search);
    const articleId = urlParams.get('article');
    if (articleId) {
        setTimeout(() => openArticle(parseInt(articleId)), 500);
    }
});

// Render Functions
function renderKategori() {
    catGrid.innerHTML = '';
    kategoriData.forEach(k => {
        catGrid.innerHTML += `
            <div class="category-card" onclick="document.getElementById('searchInput').value='${k.nama}';document.getElementById('searchBtn').click();">
                <div class="icon-wrapper" style="color: ${k.color}; background: ${k.bg}; font-size: 2.2rem; display: flex; align-items: center; justify-content: center;">
                    <ion-icon name="${k.ikon}"></ion-icon>
                </div>
                <h3>${k.nama}</h3>
                <p>${k.desc}</p>
            </div>
        `;
    });
}

function renderArtikel(dataArticles) {
    artList.innerHTML = '';
    if (dataArticles.length === 0) {
        artList.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; background: var(--white); border-radius: var(--radius); box-shadow: var(--shadow);">
                <ion-icon name="search-outline" style="font-size: 3rem; color: var(--gray); margin-bottom: 1rem;"></ion-icon>
                <h3 style="color: var(--gray);">Artikel tidak ditemukan</h3>
                <p>Coba gunakan kata kunci pencarian yang lain.</p>
            </div>
        `;
        return;
    }

    dataArticles.forEach(a => {
        artList.innerHTML += `
            <div class="article-card">
                <div class="article-img" style="background-image: url('${a.img}')"></div>
                <div class="article-content">
                    <span class="category-tag">${a.kategoriNama}</span>
                    <h3>${a.judul}</h3>
                    <p>${a.deskripsi}</p>
                    <div class="article-footer">
                        <div class="interaction-btns">
                            <span style="color:var(--gray);font-size:0.9rem;display:flex;align-items:center;gap:5px"><ion-icon name="heart"></ion-icon> ${a.likes}</span>
                            <span style="color:var(--gray);font-size:0.9rem;display:flex;align-items:center;gap:5px"><ion-icon name="chatbubble"></ion-icon> ${a.komentar.length}</span>
                        </div>
                        <button class="btn btn-primary" style="padding: 0.4rem 1.2rem; font-size: 0.9rem;" onclick="openArticle(${a.id})">Baca</button>
                    </div>
                </div>
            </div>
        `;
    });
}

// User Actions & Modals
function setupEvents() {
    navLoginBtn.addEventListener('click', () => {
        if (!currentUser) openModal(loginModal);
        else logout();
    });

    btnCloseLogin.addEventListener('click', () => closeModal(loginModal));
    btnCloseArticle.addEventListener('click', () => closeModal(articleModal));
    
    // Login Submit
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = document.getElementById('email').value.trim();
        
        // Pintu Bypass Rahasia Admin (mendukung kata ganti spesifik 'admin')
        if (emailInput.toLowerCase() === 'admin' || emailInput.toLowerCase() === 'admin@admin.com') {
            window.location.href = 'admin.html';
            return; // hentikan simulasi login biasa
        }
        
        // Ekstrak nama (kalau ada format @ ambil kata depannya)
        const name = emailInput.includes('@') ? emailInput.split('@')[0] : emailInput;
        
        currentUser = { email: emailInput, name: name };
        sessionStorage.setItem('healthup_current_user', JSON.stringify(currentUser));
        
        // Langsung arahkan (redirect) pengguna baru/masuk ke Dashboard User
        window.location.href = 'user.html';
    });

    // Search Action Function
    const executeSearch = () => {
        const query = searchInput.value.toLowerCase();
        let filtered = artikelData;
        if (query.trim() !== "") {
            filtered = artikelData.filter(a => a.judul.toLowerCase().includes(query) || a.deskripsi.toLowerCase().includes(query) || a.kategoriNama.toLowerCase().includes(query));
        }
        renderArtikel(filtered);
        // Scroll to results so user sees them
        document.getElementById('artikel').scrollIntoView({ behavior: 'smooth' });
    };

    // Trigger Search on Click
    searchBtn.addEventListener('click', executeSearch);
    
    // Trigger Search on Enter Key
    searchInput.addEventListener('keypress', (e) => {
        if(e.key === 'Enter') {
            e.preventDefault();
            executeSearch();
        }
    });
    
    // Interactions (Like, Save, Comment) inside Article Modal
    document.getElementById('btnLikeModal').addEventListener('click', handleLike);
    document.getElementById('btnSaveModal').addEventListener('click', handleSave);
    document.getElementById('btnSubmitComment').addEventListener('click', handleComment);
}

function checkLoginState() {
    const userDisplay = document.getElementById('userProfile');
    const userName = document.getElementById('userNameDisplay');
    
    if (currentUser) {
        navLoginBtn.innerText = 'Keluar';
        userDisplay.style.display = 'flex';
        userName.innerHTML = `<span>${currentUser.name}</span>`;
        navLoginBtn.style.display = 'block';
    } else {
        navLoginBtn.innerText = 'Masuk / Daftar';
        userDisplay.style.display = 'none';
    }
}

function logout() {
    currentUser = null;
    sessionStorage.removeItem('healthup_current_user');
    checkLoginState();
    showToast('Anda telah berhasil keluar dari sistem.');
}

function openModal(modal) {
    modal.classList.add('active');
}

function closeModal(modal) {
    modal.classList.remove('active');
}

// Open Single Article Full View
window.openArticle = function(id) {
    const a = artikelData.find(x => x.id === id);
    if(!a) return;
    
    activeArticleId = id;
    
    document.getElementById('modalArticleImg').style.backgroundImage = `url('${a.img}')`;
    document.getElementById('modalArticleKategori').innerText = a.kategoriNama;
    document.getElementById('modalArticleTitle').innerText = a.judul;
    document.getElementById('modalArticleAuthorDate').innerText = `Oleh Admin | ${a.tanggal}`;
    
    // TIDAK DIBUNGKUS DENGAN <p> KARENA CONTENNYA SUDAH BERISI HTML RAW
    document.getElementById('modalArticleContent').innerHTML = a.konten;
    
    document.getElementById('likeCountText').innerText = a.likes;
    document.getElementById('commentCountText').innerText = a.komentar.length;
    
    renderComments(a.komentar);
    openModal(articleModal);
};

function renderComments(commentsList) {
    const wrap = document.getElementById('commentList');
    wrap.innerHTML = '';
    
    if(commentsList.length === 0) {
        wrap.innerHTML = '<p style="color:var(--gray);text-align:center;padding:1rem;">Belum ada komentar. Jadilah yang pertama berkomentar!</p>';
        return;
    }
    
    commentsList.forEach(c => {
        wrap.innerHTML += `
            <div class="comment-item">
                <div class="comment-author">${c.author}</div>
                <div class="comment-text">${c.teks}</div>
            </div>
        `;
    });
}

// Interaction Handlers (Require Auth)
function requireAuth(callback) {
    if (!currentUser) {
        showToast('Tindakan ditolak: Silakan Masuk atau Daftar dahulu.');
        closeModal(articleModal);
        openModal(loginModal);
    } else {
        callback();
    }
}

function handleLike() {
    requireAuth(() => {
        const a = artikelData.find(x => x.id === activeArticleId);
        a.likes += 1;
        document.getElementById('likeCountText').innerText = a.likes;
        const icon = document.querySelector('#btnLikeModal ion-icon');
        icon.setAttribute('name', 'heart');
        document.getElementById('btnLikeModal').style.color = 'var(--danger)';
        localStorage.setItem('healthup_articles', JSON.stringify(artikelData));
    });
}

function handleSave() {
    requireAuth(() => {
        const a = artikelData.find(x => x.id === activeArticleId);
        let saved = JSON.parse(localStorage.getItem('healthup_saved_articles') || '[]');
        
        // Cek apakah sudah disimpan
        const udahAda = saved.find(x => x.id === a.id && x.myEmail === currentUser.email);
        if(!udahAda) {
            saved.push({
                id: a.id,
                judul: a.judul,
                myEmail: currentUser.email,
                tanggal: new Date().toLocaleDateString('id-ID', {day:'numeric', month:'short', year:'numeric'})
            });
            localStorage.setItem('healthup_saved_articles', JSON.stringify(saved));
        }
        
        showToast('Artikel sukses masuk ke daftar baca Anda!');
        const icon = document.querySelector('#btnSaveModal ion-icon');
        icon.setAttribute('name', 'bookmark');
        document.getElementById('btnSaveModal').style.color = 'var(--primary)';
    });
}

function handleComment() {
    requireAuth(() => {
        const input = document.getElementById('newCommentText');
        const textAreaVal = input.value.trim();
        
        if(!textAreaVal) {
            showToast('Upps! Kolom komentar tidak boleh dibiarkan kosong.');
            return;
        }
        
        const isAutoApprove = localStorage.getItem('healthup_auto_approve') !== 'false';
        const a = artikelData.find(x => x.id === activeArticleId);
        
        const newCom = {
            id: Date.now(),
            author: currentUser.name,
            teks: textAreaVal,
            artikelId: a.id,
            artikelJudul: a.judul
        };
        
        if (isAutoApprove) {
            a.komentar.push(newCom);
            localStorage.setItem('healthup_articles', JSON.stringify(artikelData));
            document.getElementById('commentCountText').innerText = a.komentar.length;
            renderComments(a.komentar);
            renderArtikel(artikelData);
            showToast('Terima kasih, publikasi komentar Anda berhasil dimuat.');
        } else {
            let pending = JSON.parse(localStorage.getItem('healthup_pending_comments') || '[]');
            pending.push(newCom);
            localStorage.setItem('healthup_pending_comments', JSON.stringify(pending));
            showToast('Komentar berhasil dikirim. Menunggu persetujuan admin.');
        }
        input.value = '';
    });
}

// Global Custom Toast Function
function showToast(message) {
    const toast = document.getElementById('toastNotif');
    const msgEl = document.getElementById('toastMsg');
    if(toast && msgEl) {
        msgEl.innerText = message;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3500);
    } else {
        alert(message);
    }
}
