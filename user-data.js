// user-data.js

// 1. Inisialisasi Auth & Sinkronisasi Header
let currentUser = JSON.parse(sessionStorage.getItem('healthup_current_user') || 'null');

if(!currentUser) {
    alert("Harap login terlebih dahulu.");
    window.location.href = "index.html";
} else {
    // Initial Sync
    syncUserData();
    
    // Cek status pengajuan dokter
    const doctorRequests = JSON.parse(localStorage.getItem('healthup_doctor_requests') || '[]');
    const myReq = doctorRequests.find(r => r.email === currentUser.email);
    if(myReq) {
        if(document.getElementById('formPengajuanWrapper')) document.getElementById('formPengajuanWrapper').style.display = 'none';
        if(document.getElementById('pendingStateWrapper')) document.getElementById('pendingStateWrapper').style.display = 'block';
        if(myReq.status === 'approved') {
            currentUser.role = "Pakar Terverifikasi";
            sessionStorage.setItem('healthup_current_user', JSON.stringify(currentUser));
            if(document.getElementById('rightSidenavRole')) document.getElementById('rightSidenavRole').innerText = "Pakar Terverifikasi";
        }
    }
}

function syncUserData() {
    if(document.getElementById('rightSidenavName')) document.getElementById('rightSidenavName').innerText = currentUser.name;
    if(document.getElementById('setUserName')) document.getElementById('setUserName').value = currentUser.name;
    if(document.getElementById('setUserEmail')) document.getElementById('setUserEmail').value = currentUser.email;
    if(document.getElementById('rightSidenavRole')) document.getElementById('rightSidenavRole').innerText = currentUser.role || "Member Regular";

    // Load Avatar
    const savedAvatar = localStorage.getItem(`healthup_avatar_${currentUser.email}`);
    if(savedAvatar) {
        if(document.getElementById('rightSidenavAvatar')) document.getElementById('rightSidenavAvatar').src = savedAvatar;
        if(document.getElementById('profilPicLarge')) document.getElementById('profilPicLarge').src = savedAvatar;
    }
}

window.handleAvatarChange = function(event) {
    const file = event.target.files[0];
    if(!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        const base64 = e.target.result;
        localStorage.setItem(`healthup_avatar_${currentUser.email}`, base64);
        syncUserData();
        showAdminToast('Foto profil berhasil diperbarui!');
    };
    reader.readAsDataURL(file);
};

function showAdminToast(msg) {
    const t = document.getElementById('toastNotif');
    if(!t) return;
    document.getElementById('toastMsg').innerText = msg;
    t.classList.add('show');
    setTimeout(() => {
        t.classList.remove('show');
    }, 4000);
}

// 2. Navigasi Sidebar
function navToView(viewId, origin) {
    document.querySelectorAll('.view-section').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.side-nav .nav-link').forEach(el => el.classList.remove('active'));

    const target = document.getElementById(viewId);
    if (target) {
        target.classList.add('active');
        if(origin) {
            origin.classList.add('active');
            document.getElementById('pageTitle').innerText = origin.innerText;
        } else {
            const link = document.querySelector(`.side-nav .nav-link[href="#${viewId}"]`);
            if(link) {
                link.classList.add('active');
                document.getElementById('pageTitle').innerText = link.innerText;
            }
        }
        
        if(viewId === 'view-ringkasan') {
            setTimeout(initDashboardStats, 100);
        }

        // Toggle Premium Screening Tools
        if(viewId === 'view-cekkesehatan') {
            const isPremium = currentUser.role && currentUser.role.includes('Member') && !currentUser.role.includes('Regular');
            const premiumHeader = document.getElementById('premiumToolsHeader');
            if(premiumHeader) premiumHeader.style.display = isPremium ? 'block' : 'none';
        }
        
        if(viewId === 'view-tersimpan') {
            renderSavedArticles();
        }
    }
}

window.openUpgradeModal = function() {
    const modal = document.getElementById('pricingOverlay');
    if(modal) modal.style.display = 'flex';
};

window.closeUpgradeModal = function() {
    const modal = document.getElementById('pricingOverlay');
    if(modal) modal.style.display = 'none';
};

window.upgradeUser = function(plan) {
    closeUpgradeModal();
    
    currentUser.role = plan + " Member";
    sessionStorage.setItem('healthup_current_user', JSON.stringify(currentUser));
    
    // Update UI immediately
    if(document.getElementById('rightSidenavRole')) {
        document.getElementById('rightSidenavRole').innerText = plan + " Member";
        document.getElementById('rightSidenavRole').style.color = 'var(--primary)';
        document.getElementById('rightSidenavRole').style.fontWeight = '800';
    }
    
    showAdminToast(`Selamat! Anda sekarang adalah member ${plan}. Nikmati fiturnya.`);
    
    const banner = document.querySelector('.premium-banner');
    if(banner) banner.style.display = 'none';
    
    // Refresh health check view visibility if currently there
    if(document.getElementById('view-cekkesehatan').classList.contains('active')) {
        navToView('view-cekkesehatan');
    }
};

// 2.5 Dashboard Stats & Charts
function initDashboardStats() {
    if(!currentUser.email) return;

    const saved = JSON.parse(localStorage.getItem('healthup_saved_articles') || '[]');
    const mySavedCount = saved.filter(x => x.myEmail === currentUser.email).length;
    
    if(document.getElementById('statSavedCount')) document.getElementById('statSavedCount').innerText = mySavedCount;
    
    const lastScore = localStorage.getItem(`healthup_game_score_${currentUser.email}`) || '0';
    if(document.getElementById('statGameScore')) document.getElementById('statGameScore').innerText = lastScore;

    let hScore = parseInt(localStorage.getItem(`healthup_health_score_${currentUser.email}`) || '75');
    if(document.getElementById('dispHealthScore')) document.getElementById('dispHealthScore').innerText = hScore;

    initUserChart();
    initMiniCharts();
    initActivityTypeChart();
    initHealthTimeChart();
    syncUserData();
}

let userChart = null;
function initUserChart() {
    const canvas = document.getElementById('userActivityChart');
    if(!canvas) return;
    const ctx = canvas.getContext('2d');
    if(userChart) userChart.destroy();
    
    userChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
            datasets: [
                {
                    label: 'Baca',
                    data: [30, 45, 32, 60, 48, 70, 55],
                    borderColor: '#e11d48',
                    backgroundColor: 'transparent',
                    borderWidth: 4,
                    pointBackgroundColor: '#e11d48',
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 3,
                    pointRadius: 6,
                    tension: 0.4
                },
                {
                    label: 'Kuis',
                    data: [20, 25, 40, 30, 50, 40, 60],
                    borderColor: '#fbbf24',
                    backgroundColor: 'transparent',
                    borderWidth: 4,
                    pointBackgroundColor: '#fbbf24',
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 3,
                    pointRadius: 6,
                    tension: 0.4
                }
            ]
        },
        options: {
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: { grid: { borderDash: [5, 5], color: '#f1f5f9' }, border: { display: false }, ticks: { color: '#94a3b8' } },
                x: { grid: { display: false }, border: { display: false }, ticks: { color: '#94a3b8' } }
            }
        }
    });
}

function initMiniCharts() {
    const config = (color) => ({
        type: 'doughnut',
        data: {
            datasets: [{
                data: [75, 25],
                backgroundColor: [color, '#f1f5f9'],
                borderWidth: 0,
                cutout: '80%'
            }]
        },
        options: { maintainAspectRatio: false, plugins: { legend: { display: false } } }
    });

    if(document.getElementById('miniChart1')) new Chart(document.getElementById('miniChart1'), config('#e11d48'));
    if(document.getElementById('miniChart2')) new Chart(document.getElementById('miniChart2'), config('#f59e0b'));
    if(document.getElementById('miniChart3')) new Chart(document.getElementById('miniChart3'), config('#ec4899'));
}

function initActivityTypeChart() {
    const ctx = document.getElementById('activityTypeChart');
    if(!ctx) return;
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Artikel', 'Kuis', 'Cek Kesehatan'],
            datasets: [{
                data: [45, 30, 25],
                backgroundColor: ['#e11d48', '#fbbf24', '#f87171'],
                borderWidth: 0,
                cutout: '70%',
                borderRadius: 5
            }]
        },
        options: { maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { boxWidth: 8, font: { size: 10, weight: 'bold' } } } } }
    });
}

function initHealthTimeChart() {
    const canvas = document.getElementById('healthTimeChart');
    if(!canvas) return;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createLinearGradient(0,0,0,150);
    grad.addColorStop(0, 'rgba(225, 29, 72, 0.2)');
    grad.addColorStop(1, 'rgba(225, 29, 72, 0)');

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['8 Pagi', '10 Pagi', '12 Siang', '2 Siang', '4 Sore', '6 Sore', '8 Malam'],
            datasets: [{
                data: [30, 40, 35, 65, 55, 75, 68],
                borderColor: '#e11d48',
                backgroundColor: grad,
                fill: true,
                tension: 0.5,
                borderWidth: 3,
                pointRadius: 0
            }]
        },
        options: {
            maintainAspectRatio: false, 
            plugins: { legend: { display: false } },
            scales: { y: { display: false }, x: { grid: { display: false }, ticks: { color: '#cbd5e1', font: { size: 9 } } } }
        }
    });
}

// 3. Update Profil
window.saveUserProfile = function() {
    const newName = document.getElementById('setUserName').value;
    const newPass = document.getElementById('setUserPass').value;
    
    if(!newName) { showAdminToast('Nama tidak boleh kosong'); return; }
    
    currentUser.name = newName;
    sessionStorage.setItem('healthup_current_user', JSON.stringify(currentUser));
    
    if(newPass) {
        showAdminToast('Profil dan kata sandi berhasil diperbarui.');
    } else {
        showAdminToast('Profil diperbarui.');
    }
    
    if(document.getElementById('rightSidenavName')) document.getElementById('rightSidenavName').innerText = currentUser.name;
    syncUserData();
};

// 4. Dokter App Form
window.submitDoctorApplication = function() {
    const spec = document.getElementById('docSpecialty').value;
    const str = document.getElementById('docSTR').value;

    if(!spec || !str) {
        showAdminToast('Harap isi semua borang Spesialisasi dan STR dengan lengkap!');
        return;
    }

    const reqs = JSON.parse(localStorage.getItem('healthup_doctor_requests') || '[]');
    reqs.push({
        id: Date.now(),
        email: currentUser.email,
        name: currentUser.name,
        specialty: spec,
        str: str,
        status: 'pending',
        date: new Date().toLocaleDateString('id-ID')
    });
    localStorage.setItem('healthup_doctor_requests', JSON.stringify(reqs));

    showAdminToast('Pengajuan verifikasi pakar berhasil dikirim!');
    setTimeout(() => {
        window.location.reload();
    }, 1000);
};

// 5. Logout
window.logoutUser = function() {
    sessionStorage.removeItem('healthup_current_user');
    window.location.href = "index.html";
};

// 6. Data Render
function renderSavedArticles() {
    const tbody = document.getElementById('tabelSavedBody');
    if (!tbody) return;

    let allSaved = JSON.parse(localStorage.getItem('healthup_saved_articles') || '[]');
    const saved = allSaved.filter(x => x.myEmail === currentUser.email);

    if (saved.length === 0) {
        tbody.innerHTML = `<tr><td colspan="3" style="text-align:center; color:#94a3b8; padding:3.5rem; font-weight:500;">Belum ada artikel yang disimpan.</td></tr>`;
        return;
    }
    
    tbody.innerHTML = '';
    saved.forEach(s => {
        tbody.innerHTML += `
        <tr style="border-bottom: 1px solid #f1f5f9;">
            <td style="padding: 1.25rem 1rem;">
                <p style="font-weight:800; color:#1e293b; margin:0; font-size:0.95rem;">${s.judul}</p>
                <span style="font-size:0.75rem; color:#94a3b8;">Koleksi Kesehatan</span>
            </td>
            <td style="padding: 1.25rem 1rem; color:#64748b; font-size:0.85rem; font-weight:600;">${s.tanggal}</td>
            <td style="padding: 1.25rem 1rem;">
                <button class="btn-upgrade" style="padding: 8px 18px; width:auto; font-size:0.8rem; border-radius:10px;" onclick="window.location.href='index.html?article=${s.id}'">Baca Lagi</button>
            </td>
        </tr>`;
    });
}

// 7. Cek Kesehatan Mandiri
window.openHealthCheck = function(type) {
    const box = document.getElementById('healthCheckForm');
    box.style.display = 'block';
    
    const closeBtn = `<button class="btn-upgrade" style="background:#f1f5f9; color:#64748b; width:40px; height:40px; padding:0; display:flex; align-items:center; justify-content:center; border-radius:12px;" onclick="document.getElementById('healthCheckForm').style.display='none'"><ion-icon name="close" style="font-size:1.4rem;"></ion-icon></button>`;

    if(type === 'bmi') {
        box.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 2rem;">
                <h4 style="font-size: 1.3rem; font-weight:800; color: #1e293b; margin:0;">Kalkulator IMT Pro</h4>
                ${closeBtn}
            </div>
            <div style="display:flex; gap:1.5rem; flex-wrap:wrap; margin-bottom:1.5rem;">
                <div style="flex:1; min-width:200px;"><label style="display:block; font-weight:700; font-size:0.9rem; margin-bottom:8px;">Berat (kg)</label><input type="number" id="bmiBB" style="width:100%; padding:14px; border-radius:14px; border:1px solid #e2e8f0; outline:none;" placeholder="Contoh: 70"></div>
                <div style="flex:1; min-width:200px;"><label style="display:block; font-weight:700; font-size:0.9rem; margin-bottom:8px;">Tinggi (cm)</label><input type="number" id="bmiTB" style="width:100%; padding:14px; border-radius:14px; border:1px solid #e2e8f0; outline:none;" placeholder="Contoh: 175"></div>
            </div>
            <button class="btn-upgrade" onclick="calcBMI()" style="margin-top:0.5rem; width:100%; padding:15px;"><ion-icon name="calculator"></ion-icon> Hitung Hasil</button>
            <div id="bmiRes" style="margin-top: 1.5rem; display:none; padding:1.5rem; border-radius:16px; text-align:center;"></div>
        `;
    } else if(type === 'stress') {
        box.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 2rem;">
                <h4 style="font-size: 1.3rem; font-weight:800; color: #1e293b; margin:0;">Skrining Stress Mental</h4>
                ${closeBtn}
            </div>
            <div style="margin-bottom:1.5rem;">
                <p style="margin-bottom:12px; font-weight:600; color:#475569;">Dalam sebulan terakhir, seberapa sering Anda merasa... <strong>tidak mampu mengontrol hal penting dalam hidup Anda?</strong></p>
                <select id="str1" style="width:100%; padding:14px; border-radius:14px; border:1px solid #e2e8f0; outline:none; background:white;"><option value="0">Tidak Pernah (0)</option><option value="1">Kadang-kadang (1)</option><option value="2">Cukup Sering (2)</option><option value="3">Sangat Sering (3)</option></select>
            </div>
            <button class="btn-upgrade" onclick="calcStress()" style="margin-top:0.5rem; width:100%; padding:15px;"><ion-icon name="analytics"></ion-icon> Jalankan Analisis</button>
            <div id="strRes" style="margin-top: 1.5rem; display:none; padding:1.5rem; border-radius:16px; text-align:center;"></div>
        `;
    } else if(type === 'germas') {
        box.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 2rem;">
                <h4 style="font-size: 1.3rem; font-weight:800; color: #1e293b; margin:0;">Skor Gaya Hidup Sehat (HLS)</h4>
                ${closeBtn}
            </div>
            <div style="display:flex; flex-direction:column; gap:12px; margin-bottom:1.5rem;">
                <label style="display:flex; align-items:center; gap:14px; cursor:pointer; background:white; padding:16px; border-radius:14px; border:1px solid #f1f5f9;"><input type="checkbox" class="g-chk" style="width:22px;height:22px; accent-color:var(--primary);"> Rajin cuci tangan dengan sabun.</label>
                <label style="display:flex; align-items:center; gap:14px; cursor:pointer; background:white; padding:16px; border-radius:14px; border:1px solid #f1f5f9;"><input type="checkbox" class="g-chk" style="width:22px;height:22px; accent-color:var(--primary);"> Makan buah dan sayur setiap hari.</label>
                <label style="display:flex; align-items:center; gap:14px; cursor:pointer; background:white; padding:16px; border-radius:14px; border:1px solid #f1f5f9;"><input type="checkbox" class="g-chk" style="width:22px;height:22px; accent-color:var(--primary);"> Aktivitas fisik minimal 30 menit sehari.</label>
            </div>
            <button class="btn-upgrade" onclick="calcGermas()" style="margin-top:0.5rem; width:100%; padding:15px;"><ion-icon name="leaf"></ion-icon> Cek Skor Gaya Hidup</button>
            <div id="gerRes" style="margin-top: 1.5rem; display:none; padding:1.5rem; border-radius:16px; text-align:center;"></div>
        `;
    } else if(type === 'heart') {
        box.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 2rem;">
                <h4 style="font-size: 1.3rem; font-weight:800; color: #1e293b; margin:0;">Analisis Risiko Jantung (Lanjut)</h4>
                ${closeBtn}
            </div>
            <div style="margin-bottom:1.5rem;">
                <p style="margin-bottom:12px; font-weight:600; color:#475569;">Apakah Anda memiliki riwayat keluarga dengan penyakit jantung/darah tinggi?</p>
                <select id="h1" style="width:100%; padding:14px; border-radius:14px; border:1px solid #e2e8f0; outline:none;"><option value="0">Tidak (0)</option><option value="2">Ya (2)</option></select>
            </div>
            <div style="margin-bottom:1.5rem;">
                <p style="margin-bottom:12px; font-weight:600; color:#475569;">Tingkat Aktivitas Fisik Harian:</p>
                <select id="h2" style="width:100%; padding:14px; border-radius:14px; border:1px solid #e2e8f0; outline:none;"><option value="0">Sangat Aktif (0)</option><option value="1">Sedang (1)</option><option value="3">Jarang Bergerak (3)</option></select>
            </div>
            <button class="btn-upgrade" onclick="calcHeart()" style="margin-top:0.5rem; width:100%; padding:15px;"><ion-icon name="heart"></ion-icon> Jalankan Analisis Jantung</button>
            <div id="heartRes" style="margin-top: 1.5rem; display:none; padding:1.5rem; border-radius:16px; text-align:center;"></div>
        `;
    } else if(type === 'mental') {
        box.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 2rem;">
                <h4 style="font-size: 1.3rem; font-weight:800; color: #1e293b; margin:0;">Skrining Mendalam Kesehatan Mental</h4>
                ${closeBtn}
            </div>
            <div style="margin-bottom:1.5rem;">
                <p style="margin-bottom:12px; font-weight:600; color:#475569;">Dalam 2 minggu terakhir, seberapa sering Anda merasa kurang minat atau kesenangan dalam beraktivitas?</p>
                <select id="m1" style="width:100%; padding:14px; border-radius:14px; border:1px solid #e2e8f0; outline:none;"><option value="0">Bukan sama sekali</option><option value="1">Beberapa hari</option><option value="2">Lebih dari seminggu</option><option value="3">Hampir setiap hari</option></select>
            </div>
            <button class="btn-upgrade" onclick="calcMental()" style="margin-top:0.5rem; width:100%; padding:15px;"><ion-icon name="analytics"></ion-icon> Selesaikan Skrining</button>
            <div id="mentalRes" style="margin-top: 1.5rem; display:none; padding:1.5rem; border-radius:16px; text-align:center;"></div>
        `;
    }
    
    setTimeout(() => { box.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 100);
}

window.calcBMI = function() {
    const bb = parseFloat(document.getElementById('bmiBB').value);
    const tb = parseFloat(document.getElementById('bmiTB').value) / 100;
    if(!bb || !tb) { showAdminToast('Harap isi data dengan benar!'); return; }
    
    const bmi = (bb / (tb * tb)).toFixed(1);
    let str = '', color = '';
    if(bmi < 18.5) { str = 'Berat Badan Kurang'; color = '#dc2626'; }
    else if(bmi >= 18.5 && bmi <= 24.9) { str = 'Normal (Ideal)'; color = '#10b981'; }
    else if(bmi >= 25 && bmi <= 29.9) { str = 'Berat Badan Berlebih'; color = '#f59e0b'; }
    else { str = 'Obesitas'; color = '#b91c1c'; }

    const res = document.getElementById('bmiRes');
    res.style.display = 'block';
    res.style.border = `2px solid ${color}`;
    res.style.background = `${color}15`;
    res.innerHTML = `<h3 style="color:${color}; margin-bottom:5px;">Hasil IMT: ${bmi}</h3><p style="color:#334155; margin:0;">Status: <strong>${str}</strong></p>`;
}

window.calcStress = function() {
    const v1 = parseInt(document.getElementById('str1').value);
    let str = '', color = '';
    if(v1 <= 1) { str = 'Stress Terkelola Baik'; color = '#10b981'; }
    else if(v1 === 2) { str = 'Stress Sedang (Perlu istirahat)'; color = '#f59e0b'; }
    else { str = 'Stress Tinggi (Disarankan konsultasi)'; color = '#dc2626'; }

    const res = document.getElementById('strRes');
    res.style.display = 'block';
    res.style.border = `2px solid ${color}`;
    res.style.background = `${color}15`;
    res.innerHTML = `<h3 style="color:${color}; margin-bottom:5px;">Hasil Analisis</h3><p><strong>${str}</strong></p>`;
}

window.calcGermas = function() {
    const chks = document.querySelectorAll('.g-chk');
    let sc = 0; chks.forEach(c => { if(c.checked) sc++; });
    const res = document.getElementById('gerRes');
    res.style.display = 'block';
    res.style.background = '#f1f5f9';
    res.innerHTML = `<h3>Skor: ${sc} / 3</h3><p>Terus tingkatkan gaya hidup sehat!</p>`;
}

// 8. Arcade Game Engine: Mitos vs Fakta
const triviaDB = [
    { q: "Mandi malam menyebabkan rematik tulang.", a: "mitos", exp: "Rematik adalah penyakit autoimun, suhu dingin hanya memicu rasa nyeri pada otot." },
    { q: "Menahan kencing dapat memicu kencing batu.", a: "fakta", exp: "Bakteri dan kristal kalsium dapat menumpuk jika urin tidak dibuang tepat waktu." },
    { q: "Makan cokelat menyebabkan munculnya jerawat secara instan.", a: "mitos", exp: "Jerawat lebih dipengaruhi hormon dan kebersihan pori-pori, bukan cokelat itu sendiri." }
];

let currentGameQuestions = [];
let currentQIndex = 0;
let currentScore = 0;

window.startGame = function() {
    currentGameQuestions = [...triviaDB].sort(() => 0.5 - Math.random()).slice(0, 5);
    currentQIndex = 0; currentScore = 0;
    document.getElementById('gameStateStart').style.display = 'none';
    document.getElementById('gameStateEnd').style.display = 'none';
    showQuestion();
};

window.showQuestion = function() {
    document.getElementById('gameFeedback').style.display = 'none';
    document.getElementById('gameStatePlay').style.display = 'block';
    document.getElementById('gameScore').innerText = currentScore;
    const currQ = currentGameQuestions[currentQIndex];
    document.getElementById('gameQuestionText').innerText = currQ.q;
};

window.answerGame = function(ans) {
    const currQ = currentGameQuestions[currentQIndex];
    const isCorrect = ans === currQ.a;
    if(isCorrect) currentScore += 20;
    document.getElementById('gameStatePlay').style.display = 'none';
    const feed = document.getElementById('gameFeedback');
    feed.style.display = 'block';
    document.getElementById('feedbackTitle').innerText = isCorrect ? 'Benar! 🎉' : 'Salah! 😞';
    document.getElementById('feedbackExpl').innerText = currQ.exp;
};

window.nextQuestion = function() {
    currentQIndex++;
    if(currentQIndex < currentGameQuestions.length) showQuestion();
    else showEndScreen();
};

window.showEndScreen = function() {
    document.getElementById('gameFeedback').style.display = 'none';
    document.getElementById('gameStateEnd').style.display = 'block';
    document.getElementById('finalScoreText').innerText = currentScore;
    localStorage.setItem(`healthup_game_score_${currentUser.email}`, currentScore);
};

window.resetGame = function() {
    document.getElementById('gameStateEnd').style.display = 'none';
    document.getElementById('gameStateStart').style.display = 'block';
};

// 9. Auto Run
initDashboardStats();

window.calcHeart = function() {
    const v1 = parseInt(document.getElementById('h1').value);
    const v2 = parseInt(document.getElementById('h2').value);
    const score = v1 + v2;
    let str = '', color = '';
    if(score <= 1) { str = 'Risiko Rendah. Pertahankan gaya hidup aktif Anda!'; color = '#10b981'; } 
    else if(score <= 3) { str = 'Risiko Sedang. Pertimbangkan untuk rajin cek tensi.'; color = '#f59e0b'; }
    else { str = 'Risiko Tinggi. Sangat disarankan berkonsultasi dengan spesialis jantung.'; color = '#dc2626'; }
    
    const res = document.getElementById('heartRes');
    if(res) {
        res.style.display = 'block';
        res.style.border = `2px solid ${color}`;
        res.style.background = `${color}15`;
        res.innerHTML = `<h3 style="color:${color}; margin-bottom:5px;">Hasil Analisis</h3><p style="color:#334155; margin:0;"><strong>${str}</strong></p>`;
    }
};

window.calcMental = function() {
    const v1 = parseInt(document.getElementById('m1').value);
    let str = '', color = '';
    if(v1 <= 1) { str = 'Kesehatan Mental Stabil.'; color = '#10b981'; }
    else { str = 'Terdeteksi gejala ringan. Sebaiknya luangkan waktu untuk bercerita dengan ahlinya.'; color = '#f59e0b'; }

    const res = document.getElementById('mentalRes');
    if(res) {
        res.style.display = 'block';
        res.style.border = `2px solid ${color}`;
        res.style.background = `${color}15`;
        res.innerHTML = `<h3 style="color:${color}; margin-bottom:5px;">Assestmen Pakar</h3><p style="color:#334155; margin:0;"><strong>${str}</strong></p>`;
    }
};
