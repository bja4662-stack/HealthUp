/* admin-data.js */

// Utilities
const gModal = document.getElementById('globalModal');
const gTitle = document.getElementById('gModalTitle');
const gBody = document.getElementById('gModalBody');
const gSaveBtn = document.getElementById('gModalSave');

function openAdminModal(title, bodyHTML, onSave, btnText='Simpan', btnClass='primary') {
    gTitle.innerText = title;
    gBody.innerHTML = bodyHTML;
    gSaveBtn.onclick = onSave;
    gSaveBtn.innerHTML = btnText;
    gSaveBtn.className = 'btn-action ' + btnClass;
    gModal.classList.add('show');
}

window.closeAdminModal = function() {
    gModal.classList.remove('show');
}

// Data initialization
const defaultUsers = [
    { id: 1, nama: 'Budi Santoso', email: 'budi@sekolah.com', role: 'User Umum' },
    { id: 2, nama: 'Siti Rahma', email: 'siti.r@puskesmas.id', role: 'Dokter Ahli' }
];

let lsArticles = JSON.parse(localStorage.getItem('healthup_articles')) || [];
let lsUsers = JSON.parse(localStorage.getItem('healthup_users') || JSON.stringify(defaultUsers));
let lsPendingComments = JSON.parse(localStorage.getItem('healthup_pending_comments') || '[]');
let lsDoctorReqs = JSON.parse(localStorage.getItem('healthup_doctor_reqs') || JSON.stringify([
    { id: 1, nama: 'Dr. Ahmad Fauzi', spesialisasi: 'Penyakit Dalam', str: 'STR-992100', status: 'Pending' },
    { id: 2, nama: 'Dr. Linda Wijaya', spesialisasi: 'Kesehatan Mental', str: 'STR-887212', status: 'Pending' }
]));
let lsSettings = JSON.parse(localStorage.getItem('healthup_settings')) || {
    siteName: 'HealthUp - Platform Edukasi Kesehatan',
    adminEmail: 'admin@healthup.com',
    regMode: 'Terbuka untuk Umum',
    autoApprove: false,
    seoDesc: 'Website Edukasi Kesehatan Terlengkap untuk Remaja.'
};

// Force reset auto-approve to ensure moderation works
// (clears any stale 'true' values from previous sessions)
lsSettings.autoApprove = false;
localStorage.setItem('healthup_settings', JSON.stringify(lsSettings));
localStorage.setItem('healthup_auto_approve', 'false');
if(!localStorage.getItem('healthup_users')) localStorage.setItem('healthup_users', JSON.stringify(lsUsers));

// ================= ARTICLES =================
function renderArticles() {
    const tbody = document.getElementById('tabelArtikelBody');
    if(!tbody) return;
    tbody.innerHTML = '';
    
    if(lsArticles.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding: 2rem; color: #64748b;">Belum ada Data Artikel tersimpan.</td></tr>`;
        return;
    }
    
    lsArticles.forEach(a => {
        tbody.innerHTML += `
        <tr>
            <td><strong>${a.judul}</strong><br><span style="font-size: 0.8rem; color: #94a3b8;">${a.likes || 0} Suka • ${(a.komentar || []).length} Komentar</span></td>
            <td><span class="tag-cat blue">${a.kategoriNama || 'Kesehatan Umum'}</span></td>
            <td><span class="status-badge success">Publik</span></td>
            <td>${a.tanggal || new Date().toLocaleDateString('id-ID')}</td>
            <td class="action-td">
                <button class="icon-btn edit" onclick="editArticle(${a.id})"><ion-icon name="create-outline"></ion-icon></button>
                <button class="icon-btn delete" onclick="deleteArticle(${a.id})"><ion-icon name="trash-outline"></ion-icon></button>
            </td>
        </tr>`;
    });
}

window.openAddArticleModal = function() {
    window.__tempArtImg = ''; // reset
    openAdminModal('Tambah Artikel', `
        <div class="setting-group">
            <label>Judul Artikel</label>
            <input type="text" id="mArtJudul" class="set-input" placeholder="Masukkan judul...">
        </div>
        <div class="setting-group">
            <label>Sub/Kategori Artikel</label>
            <input type="text" id="mArtKat" class="set-input" placeholder="contoh: Kesehatan Mental">
        </div>
        <div class="setting-group">
            <label>Unggah Cover Gambar (.png / .jpg)</label>
            <input type="file" id="mArtImg" class="set-input" accept="image/png, image/jpeg, image/jpg" style="padding: 0.6rem;" onchange="handleArticleImageSelect(this)">
        </div>
        <div class="setting-group">
            <label>Tautan Asli (Link URL)</label>
            <input type="url" id="mArtLink" class="set-input" placeholder="https://sumber.com/artikel">
        </div>
        <div class="setting-group">
            <label>Deskripsi Singkat</label>
            <textarea id="mArtDesc" class="set-input" rows="3" style="resize:vertical;"></textarea>
        </div>
    `, () => {
        const j = document.getElementById('mArtJudul').value;
        const k = document.getElementById('mArtKat').value;
        const link = document.getElementById('mArtLink').value;
        const d = document.getElementById('mArtDesc').value;
        if(!j) { showAdminToast('Judul wajib diisi!'); return; }
        
        let htmlKonten = '<p>' + (d || 'Artikel baru ditambahkan dari admin dashboard.').replace(/\n/g, '<br>') + '</p>';
        if(link && link.trim() !== '') {
            htmlKonten += `<div style="margin-top: 2rem; padding-top: 1rem; border-top: 1px solid #e2e8f0;">
                <a href="${link}" target="_blank" style="display:inline-flex; align-items:center; gap:6px; padding: 0.6rem 1.2rem; background-color: #ef4444; color: white; border-radius: 6px; text-decoration: none; font-weight: 600; font-family: 'Inter', sans-serif; font-size: 0.9rem;">
                    <ion-icon name="globe-outline" style="font-size: 1.1rem;"></ion-icon> Baca Sumber URL Asli
                </a>
            </div>`;
        }

        lsArticles.unshift({
            id: Date.now(),
            judul: j,
            kategoriNama: k || 'Kesehatan Umum',
            likes: 0,
            tanggal: new Date().toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'}),
            komentar: [],
            img: window.__tempArtImg || 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=80',
            linkAsli: link || '',
            deskripsi: d || 'Artikel baru ditambahkan dari admin dashboard.',
            konten: htmlKonten
        });
        try {
            saveAndRenderArticles();
            closeAdminModal();
            showAdminToast('Artikel berhasil ditambahkan & dipublikasi!');
        } catch(e) {
            showAdminToast('Terjadi kesalahan penyimpanan (Penyimpanan penuh).');
        }
    });
};

window.handleArticleImageSelect = function(input) {
    const file = input.files[0];
    if(!file) return;
    const r = new FileReader();
    r.onload = e => {
        const img = new Image();
        img.onload = () => {
            const canvas = document.createElement('canvas');
            let w = img.width, h = img.height;
            const MAX = 600;
            if(w > MAX) { h *= MAX/w; w = MAX; }
            canvas.width = w; canvas.height = h;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, w, h);
            window.__tempArtImg = canvas.toDataURL('image/jpeg', 0.8);
            showAdminToast('Gambar siap diunggah!');
        };
        img.src = e.target.result;
    };
    r.readAsDataURL(file);
};

window.editArticle = function(id) {
    const a = lsArticles.find(x => x.id === id);
    if(!a) return;
    window.__tempArtImg = ''; // reset
    openAdminModal('Edit Artikel', `
        <div class="setting-group">
            <label>Judul Artikel</label>
            <input type="text" id="mArtJudul" class="set-input" value="${a.judul}">
        </div>
        <div class="setting-group">
            <label>Sub/Kategori Artikel</label>
            <input type="text" id="mArtKat" class="set-input" value="${a.kategoriNama || ''}">
        </div>
        <div class="setting-group">
            <label>Ganti Cover Gambar (.png / .jpg)</label>
            <input type="file" id="mArtImg" class="set-input" accept="image/png, image/jpeg, image/jpg" style="padding: 0.6rem;" onchange="handleArticleImageSelect(this)">
            <small style="color: #64748b; font-size: 0.8rem; display:block; margin-top:4px;">*Biarkan kosong jika tidak ingin mengganti cover yang lama.</small>
        </div>
        <div class="setting-group">
            <label>Tautan Asli (Link URL)</label>
            <input type="url" id="mArtLink" class="set-input" value="${a.linkAsli || ''}">
        </div>
        <div class="setting-group">
            <label>Deskripsi Singkat</label>
            <textarea id="mArtDesc" class="set-input" rows="3" style="resize:vertical;">${a.deskripsi || ''}</textarea>
        </div>
    `, () => {
        a.judul = document.getElementById('mArtJudul').value;
        a.kategoriNama = document.getElementById('mArtKat').value;
        a.img = window.__tempArtImg || a.img;
        a.linkAsli = document.getElementById('mArtLink').value || a.linkAsli;
        a.deskripsi = document.getElementById('mArtDesc').value || a.deskripsi;
        
        let htmlKonten = '<p>' + (a.deskripsi || '').replace(/\n/g, '<br>') + '</p>';
        if(a.linkAsli && a.linkAsli.trim() !== '') {
            htmlKonten += `<div style="margin-top: 2rem; padding-top: 1rem; border-top: 1px solid #e2e8f0;">
                <a href="${a.linkAsli}" target="_blank" style="display:inline-flex; align-items:center; gap:6px; padding: 0.6rem 1.2rem; background-color: #ef4444; color: white; border-radius: 6px; text-decoration: none; font-weight: 600; font-family: 'Inter', sans-serif; font-size: 0.9rem;">
                    <ion-icon name="globe-outline" style="font-size: 1.1rem;"></ion-icon> Baca Sumber URL Asli
                </a>
            </div>`;
        }
        a.konten = htmlKonten;

        try {
            saveAndRenderArticles();
            closeAdminModal();
            showAdminToast('Artikel berhasil diperbarui!');
        } catch(e) { showAdminToast('Terjadi kesalahan penyimpanan (Memori browser penuh).'); }
    });
};

window.deleteArticle = function(id) {
    openAdminModal('Konfirmasi Penghapusan', `
        <div style="text-align:center; padding: 1rem 0;">
            <ion-icon name="warning-outline" style="font-size: 3.5rem; color: #ef4444; margin-bottom: 1rem;"></ion-icon>
            <p style="margin: 0; color: #475569; font-size: 1.05rem;">Anda yakin ingin menghapus artikel ini? Tindakan ini <strong>permanen</strong>.</p>
        </div>
    `, () => {
        lsArticles = lsArticles.filter(x => x.id !== id);
        saveAndRenderArticles();
        closeAdminModal();
        showAdminToast('Artikel berhasil dihapus secara permanen!');
    }, '<ion-icon name="trash-outline"></ion-icon> Ya, Hapus', 'danger');
};

function saveAndRenderArticles() {
    localStorage.setItem('healthup_articles', JSON.stringify(lsArticles));
    renderArticles();
}

// ================= USERS =================
function renderUsers() {
    const tbody = document.getElementById('tabelUserBody');
    if(!tbody) return;
    tbody.innerHTML = '';
    
    if(lsUsers.length === 0) {
        tbody.innerHTML = `<tr><td colspan="4" style="text-align:center;">Tidak ada pengguna ditemukan.</td></tr>`;
        return;
    }

    lsUsers.forEach(u => {
        tbody.innerHTML += `
        <tr>
            <td><div style="display:flex;align-items:center;gap:10px;"><div class="table-avatar">${u.nama.charAt(0)}</div> <strong>${u.nama}</strong></div></td>
            <td>${u.email}</td>
            <td><span class="status-badge ${u.role==='Dokter Ahli' ? 'warning' : 'gray'}">${u.role}</span></td>
            <td class="action-td">
                <button class="icon-btn edit" onclick="editUser(${u.id})"><ion-icon name="create-outline"></ion-icon></button>
                <button class="icon-btn delete" onclick="deleteUser(${u.id})"><ion-icon name="trash-outline"></ion-icon></button>
            </td>
        </tr>`;
    });
}

window.openAddUserModal = function() {
    openAdminModal('Tambah User', `
        <div class="setting-group"><label>Nama Lengkap</label><input type="text" id="mUsrNama" class="set-input" placeholder="Misal: Dr. Andi"></div>
        <div class="setting-group"><label>Email</label><input type="email" id="mUsrEmail" class="set-input" placeholder="email@contoh.com"></div>
        <div class="setting-group"><label>Peran Modul Akses</label>
            <select id="mUsrRole" class="set-input">
                <option value="User Umum">User Umum</option>
                <option value="Dokter Ahli">Dokter Ahli</option>
            </select>
        </div>
    `, () => {
        lsUsers.push({
            id: Date.now(),
            nama: document.getElementById('mUsrNama').value,
            email: document.getElementById('mUsrEmail').value,
            role: document.getElementById('mUsrRole').value
        });
        saveAndRenderUsers();
        closeAdminModal();
        showAdminToast('Pengguna baru selesai didaftarkan!');
    });
};

window.editUser = function(id) {
    const u = lsUsers.find(x => x.id === id);
    if(!u) return;
    openAdminModal('Edit Akses User', `
        <div class="setting-group"><label>Nama Lengkap</label><input type="text" id="mUsrNama" class="set-input" value="${u.nama}"></div>
        <div class="setting-group"><label>Email</label><input type="email" id="mUsrEmail" class="set-input" value="${u.email}"></div>
        <div class="setting-group"><label>Peran Modul Akses</label>
            <select id="mUsrRole" class="set-input">
                <option value="User Umum" ${u.role==='User Umum'?'selected':''}>User Umum</option>
                <option value="Dokter Ahli" ${u.role==='Dokter Ahli'?'selected':''}>Dokter Ahli</option>
            </select>
        </div>
    `, () => {
        u.nama = document.getElementById('mUsrNama').value;
        u.email = document.getElementById('mUsrEmail').value;
        u.role = document.getElementById('mUsrRole').value;
        saveAndRenderUsers();
        closeAdminModal();
        showAdminToast('Data profil pengguna disesuaikan!');
    });
};

window.deleteUser = function(id) {
    openAdminModal('Hapus Akses Pengguna', `
        <div style="text-align:center; padding: 1rem 0;">
            <ion-icon name="person-remove-outline" style="font-size: 3.5rem; color: #ef4444; margin-bottom: 1rem;"></ion-icon>
            <p style="margin: 0; color: #475569; font-size: 1.05rem;">Hapus akses pengguna ini secara permanen dari <i>database</i>?</p>
        </div>
    `, () => {
        lsUsers = lsUsers.filter(x => x.id !== id);
        saveAndRenderUsers();
        closeAdminModal();
        showAdminToast('Data pengguna telah dihapus dari sistem!');
    }, '<ion-icon name="trash"></ion-icon> Hapus Permanen', 'danger');
};

function saveAndRenderUsers() {
    localStorage.setItem('healthup_users', JSON.stringify(lsUsers));
    renderUsers();
}

window.renderDoctorRequests = function() {
    const tbody = document.getElementById('tabelDoctorReqBody');
    if(!tbody) return;
    tbody.innerHTML = '';
    
    if(lsDoctorReqs.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding:1.5rem; color:#94a3b8;">Tidak ada pengajuan verifikasi baru.</td></tr>`;
        return;
    }

    lsDoctorReqs.forEach(req => {
        tbody.innerHTML += `
        <tr>
            <td><strong>${req.nama}</strong></td>
            <td>${req.spesialisasi}</td>
            <td><code>${req.str}</code></td>
            <td><span class="status-badge warning">${req.status}</span></td>
            <td class="action-td">
                <button class="btn-action sm success" onclick="verifyDoctor(${req.id}, true)">Setujui</button>
                <button class="btn-action sm danger" onclick="verifyDoctor(${req.id}, false)">Tolak</button>
            </td>
        </tr>`;
    });
};

window.verifyDoctor = function(id, approve) {
    if(approve) {
        const req = lsDoctorReqs.find(x => x.id === id);
        if(req) {
            lsUsers.push({ id: Date.now(), nama: req.nama, email: req.nama.toLowerCase().replace(' ','.') + '@healthup.com', role: 'Dokter Ahli' });
            saveAndRenderUsers();
        }
    }
    lsDoctorReqs = lsDoctorReqs.filter(x => x.id !== id);
    localStorage.setItem('healthup_doctor_reqs', JSON.stringify(lsDoctorReqs));
    renderDoctorRequests();
    showAdminToast(approve ? 'Dokter berhasil diverifikasi dan ditambahkan ke database!' : 'Pengajuan verifikasi dokter ditolak.');
};

// ================= MODERASI KOMENTAR =================
function renderComments() {
    const div = document.getElementById('komentarModList');
    if(!div) return;
    div.innerHTML = '';
    
    if(lsPendingComments.length === 0) {
        div.innerHTML = '<div style="background:#f8fafc; border: 2px dashed #cbd5e1; border-radius: 8px; padding: 2rem; text-align:center;"><p style="color:#64748b; margin:0; font-weight:500;">Bagus! Tidak ada antrean komentar masuk saat ini. Semua bersih.</p></div>';
        return;
    }
    
    lsPendingComments.forEach(c => {
        div.innerHTML += `
        <div class="comment-mod-card" id="comm-${c.id}" style="box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);">
            <div class="c-header">
                <strong>${c.author}</strong> <span>menulis pada artikel: <strong>${c.artikelJudul}</strong></span>
            </div>
            <p class="c-text">"${c.teks}"</p>
            <div class="c-actions">
                <button class="btn-action sm success" onclick="approveComment(${c.id})"><ion-icon name="checkmark"></ion-icon> Rekomendasikan (Setuju)</button>
                <button class="btn-action sm danger" onclick="rejectComment(${c.id})"><ion-icon name="trash"></ion-icon> Hapus / Spam</button>
            </div>
        </div>
        `;
    });
}

window.approveComment = function(id) {
    const cIdx = lsPendingComments.findIndex(x => x.id === id);
    if(cIdx < 0) return;
    
    const cData = lsPendingComments[cIdx];
    
    // Inject into actual article
    const a = lsArticles.find(x => x.id === cData.artikelId);
    if(a) {
        a.komentar = a.komentar || [];
        a.komentar.push(cData);
        localStorage.setItem('healthup_articles', JSON.stringify(lsArticles));
    }
    
    // Remove from pending
    lsPendingComments.splice(cIdx, 1);
    localStorage.setItem('healthup_pending_comments', JSON.stringify(lsPendingComments));
    
    renderComments();
    renderArticles(); // Update badge metrics
    
    showAdminToast('Komentar disetujui, langsung tampil di halaman depan!');
};

window.rejectComment = function(id) {
    lsPendingComments = lsPendingComments.filter(x => x.id !== id);
    localStorage.setItem('healthup_pending_comments', JSON.stringify(lsPendingComments));
    renderComments();
    showAdminToast('Komentar dibuang bersih dari sistem.');
};

// ================= SETTINGS & PROFILE =================
function initSettingsForm() {
    const selSiteName = document.getElementById('setSiteName');
    if(!selSiteName) return;
    
    selSiteName.value = lsSettings.siteName;
    document.getElementById('setAdminEmail').value = lsSettings.adminEmail;
    document.getElementById('setRegMode').value = lsSettings.regMode;
    document.getElementById('setSeoDesc').value = lsSettings.seoDesc;
    document.getElementById('setAutoApprove').checked = lsSettings.autoApprove;
    
    const lsProfile = JSON.parse(localStorage.getItem('healthup_admin_profile') || '{"name":"Admin Utama", "email":"admin@healthup.com"}');
    const pName = document.getElementById('profName');
    if(pName) {
        document.getElementById('profName').value = lsProfile.name;
        document.getElementById('profEmail').value = lsProfile.email;
        
        // Update header display
        document.getElementById('topAdminNameDisplay') && (document.getElementById('topAdminNameDisplay').innerText = lsProfile.name);
        document.getElementById('topAdminEmailDisplay') && (document.getElementById('topAdminEmailDisplay').innerText = lsProfile.email);
        
        const avatarStr = lsProfile.name ? lsProfile.name.charAt(0).toUpperCase() : 'A';
        const lgAvatar = document.getElementById('profilAvatarLg');
        const smAvatar = document.querySelector('.user-avatar-small');
        const navName = document.querySelector('.user-name');
        
        if (lsProfile.avatarUrl) {
            if(lgAvatar) {
                lgAvatar.style.backgroundImage = `url(${lsProfile.avatarUrl})`;
                lgAvatar.style.backgroundSize = "cover";
                lgAvatar.style.backgroundPosition = "center";
                lgAvatar.innerText = '';
            }
            if(smAvatar) {
                smAvatar.style.backgroundImage = `url(${lsProfile.avatarUrl})`;
                smAvatar.style.backgroundSize = "cover";
                smAvatar.style.backgroundPosition = "center";
                smAvatar.innerText = '';
            }
        } else {
            if(lgAvatar) {
                lgAvatar.style.backgroundImage = 'none';
                lgAvatar.innerText = avatarStr;
            }
            if(smAvatar) {
                smAvatar.style.backgroundImage = 'none';
                smAvatar.innerText = avatarStr;
            }
        }
        if(navName) navName.innerText = lsProfile.name.split(' ')[0];
    }
}

window.saveAdminSettings = function(e) {
    if(e) e.preventDefault();
    lsSettings.siteName = document.getElementById('setSiteName').value;
    lsSettings.adminEmail = document.getElementById('setAdminEmail').value;
    lsSettings.regMode = document.getElementById('setRegMode').value;
    lsSettings.seoDesc = document.getElementById('setSeoDesc').value;
    lsSettings.autoApprove = document.getElementById('setAutoApprove').checked;
    
    localStorage.setItem('healthup_settings', JSON.stringify(lsSettings));
    localStorage.setItem('healthup_auto_approve', lsSettings.autoApprove);
    
    showAdminToast('Penyimpanan Keamanan dan Setup Lanjutan diselesaikan!');
};

window.saveProfilAdmin = function(e) {
    if(e) e.preventDefault();
    const pName = document.getElementById('profName').value;
    const pEmail = document.getElementById('profEmail').value;
    const pPass = document.getElementById('profPass').value;
    
    const profObj = { name: pName, email: pEmail };
    localStorage.setItem('healthup_admin_profile', JSON.stringify(profObj));
    if(pPass) {
        // Mock save password
        document.getElementById('profPass').value = '';
    }
    
    initSettingsForm(); // update headers
    showAdminToast('Profil akun Admin Anda berhasil diperbarui!');
};

// ================= =================
window.handleAvatarUpload = function(event) {
    const file = event.target.files[0];
    if(!file) return;
    
    if(file.size > 2 * 1024 * 1024) {
        showAdminToast('Ukuran gambar terlalu besar! Maksimal 2MB.');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(e) {
        const dataUrl = e.target.result;
        const lsProfile = JSON.parse(localStorage.getItem('healthup_admin_profile') || '{"name":"Admin Utama", "email":"admin@healthup.com"}');
        lsProfile.avatarUrl = dataUrl;
        localStorage.setItem('healthup_admin_profile', JSON.stringify(lsProfile));
        
        initSettingsForm();
        showAdminToast('Foto profil berhasil diperbarui!');
    };
    reader.readAsDataURL(file);
};

// ================= I18N EN TRANSLATION =================
const dictEN = {
    // Nav & Dashboard
    "Main Menu": "Main Menu", "Dashboard": "Dashboard", "Kelola Artikel": "Manage Articles", 
    "Manajemen User": "User Management", "Moderasi Komentar": "Comment Moderation", 
    "Profil Admin": "Admin Profile", "Pengaturan": "Settings", "Keluar": "Logout", "Profil Saya": "My Profile",
    "Statistik Cepat": "Quick Stats", "Total Artikel": "Total Articles", "Total Kunjungan": "Total Visits", 
    "Pengguna Aktif": "Active Users", "Komentar Pending": "Pending Comments",
    "Artikel Edukasi Kesehatan Bulan Ini": "Health Education Articles This Month",
    "Traffic bulanan situs": "Monthly Site Traffic", "Pasien dan Dokter komunitas": "Patients and Doctors Community",
    "Membutuhkan kurasi dan tinjauan": "Requires Curation and Review",
    // Headers & Labels
    "Daftar Artikel": "Article List", "Tulis Baru": "Write New", "Data Pengguna": "User Data", 
    "Tambah User": "Add User", "Moderasi Komentar Baru": "New Comment Moderation", 
    "Informasi Profil Anda": "Your Profile Info", "Pengaturan Situs & Web": "Site & Web Settings", 
    "Ubah Foto": "Change Photo", "Simpan Profil": "Save Profile", "Simpan Perubahan": "Save Changes",
    // Tables
    "Judul Artikel": "Article Title", "Kategori": "Category", "Status": "Status", "Tanggal": "Date", 
    "Aksi": "Action", "Nama Lengkap": "Full Name", "Email": "Email", "Peran": "Role",
    // Profile
    "Informasi Dasar": "Basic Information", "Nama Lengkap (Tampil Di Redaksi)": "Full Name (Display Name)", 
    "Email Pengguna": "User Email", "Ganti Sandi Akun": "Change Account Password",
    // Settings Specifics
    "Nama Situs / Website": "Site / Website Name", "Email Kontak Admin": "Admin Contact Email", 
    "Mode Pendaftaran Pengguna": "User Registration Mode", "SEO & Keamanan": "SEO & Security", 
    "Deskripsi Pencarian (SEO Meta)": "Search Description (SEO Meta)", 
    "Otomatis setujui komentar pengguna (tanpa moderasi)": "Auto-approve user comments (no moderation)"
};

window.changeAdminLang = function(lang) {
    if(lang === 'en') {
        const flag = document.getElementById('currFlag');
        const txt = document.getElementById('currLangTxt');
        if(flag) flag.src = "https://flagcdn.com/w20/gb.png";
        if(txt) txt.innerText = "English";
        applyTranslation(dictEN);
        localStorage.setItem('healthup_lang', 'en');
        showAdminToast('Language successfully switched to English!');
    } else {
        const flag = document.getElementById('currFlag');
        const txt = document.getElementById('currLangTxt');
        if(flag) flag.src = "https://flagcdn.com/w20/id.png";
        if(txt) txt.innerText = "Indonesia";
        localStorage.setItem('healthup_lang', 'id');
        window.location.reload(); 
    }
};

function applyTranslation(dict) {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    let node;
    while(node = walker.nextNode()) {
        const val = node.nodeValue.trim();
        if(dict[val]) {
            node.nodeValue = node.nodeValue.replace(val, dict[val]);
        }
    }
}

// ================= INIT BOOTSTRAP =================
function updateSummaryStats() {
    const totalArt = lsArticles.length + 124; // base mock + dynamic
    const totalComm = lsPendingComments.length;
    
    // Select elements in the ringkasan horizontal stats
    const stats = document.querySelectorAll('.st-info p');
    if(stats.length >= 4) {
        stats[0].innerText = totalArt;
        // stats[1] is likes, stay mock
        // stats[2] is users, stay mock
        stats[3].innerText = totalComm;
    }
}

window.addEventListener('storage', (e) => {
    if(e.key === 'healthup_pending_comments') {
        lsPendingComments = JSON.parse(e.newValue || '[]');
        renderComments();
        updateSummaryStats();
    }
    if(e.key === 'healthup_articles') {
        lsArticles = JSON.parse(e.newValue || '[]');
        renderArticles();
        updateSummaryStats();
    }
});

setTimeout(() => {
    // Jalankan sesudah DOM siap dari tab Admin
    renderArticles();
    renderUsers();
    renderDoctorRequests();
    renderComments();
    initSettingsForm();
    updateSummaryStats();
    
    if(localStorage.getItem('healthup_lang') === 'en') {
        changeAdminLang('en');
    }
}, 200);
