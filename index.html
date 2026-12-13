<?php
/**
 * Sistem Antrian Service Center (Single-File Edition)
 * Gabungan dari:
 * - config/koneksi.php
 * - api/get_status.php
 * - api/proses_antrian.php
 * - assets/js/suara.js
 * - index.php   (?page=index)
 * - display.php (?page=display)
 * - loket.php   (?page=loket)
 * - admin.php   (?page=admin)
 */

// ============================================================================
// 1. KONFIGURASI & KONEKSI DATABASE (config/koneksi.php)
// ============================================================================
date_default_timezone_set('Asia/Jakarta');

$host     = 'localhost';
$dbname   = 'db_antrian_service';
$username = 'root';
$password = ''; // Kosongkan jika menggunakan XAMPP default

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
} catch (PDOException $e) {
    die("Koneksi Database Gagal: " . $e->getMessage());
}

$page = $_GET['page'] ?? 'index';
$hari_ini = date('Y-m-d');

// ============================================================================
// 2. ENDPOINT API: GET STATUS (api/get_status.php)
// ============================================================================
if ($page === 'api_status') {
    header('Content-Type: application/json');
    try {
        $stmtLatest = $pdo->prepare("
            SELECT a.id, a.nomor_antrian, a.nama_pelanggan, a.recall_count, a.waktu_panggil,
                   l.nama_loket, k.nama_layanan, k.warna
            FROM antrian a
            JOIN loket l ON a.loket_id = l.id
            JOIN kategori_layanan k ON a.kategori_kode = k.kode
            WHERE a.tanggal = ? AND a.status = 'dipanggil'
            ORDER BY a.waktu_panggil DESC LIMIT 1
        ");
        $stmtLatest->execute([$hari_ini]);
        $latestCall = $stmtLatest->fetch();

        $stmtLokets = $pdo->prepare("
            SELECT l.id as loket_id, l.nama_loket, k.kode as kategori_kode, k.nama_layanan, k.warna,
                   (SELECT nomor_antrian FROM antrian
                    WHERE loket_id = l.id AND tanggal = ? AND status IN ('dipanggil', 'selesai')
                    ORDER BY waktu_panggil DESC LIMIT 1) as nomor_terakhir,
                   (SELECT status FROM antrian
                    WHERE loket_id = l.id AND tanggal = ? AND status IN ('dipanggil', 'selesai')
                    ORDER BY waktu_panggil DESC LIMIT 1) as status_terakhir
            FROM loket l
            JOIN kategori_layanan k ON l.kategori_kode = k.kode
            WHERE l.status = 'aktif'
            ORDER BY l.id ASC
        ");
        $stmtLokets->execute([$hari_ini, $hari_ini]);
        $daftarLoket = $stmtLokets->fetchAll();

        $stmtSisa = $pdo->prepare("
            SELECT k.kode, k.nama_layanan, k.warna,
                   COUNT(CASE WHEN a.status = 'menunggu' THEN 1 END) as jumlah_menunggu,
                   (SELECT a2.nomor_antrian
                    FROM antrian a2
                    WHERE a2.kategori_kode = k.kode AND a2.tanggal = ?
                    ORDER BY a2.nomor_urut DESC LIMIT 1) as nomor_terakhir
            FROM kategori_layanan k
            LEFT JOIN antrian a ON k.kode = a.kategori_kode AND a.tanggal = ?
            GROUP BY k.kode, k.nama_layanan, k.warna
            ORDER BY k.kode ASC
        ");
        $stmtSisa->execute([$hari_ini, $hari_ini]);
        $sisaPerKategori = $stmtSisa->fetchAll();

        echo json_encode([
            'status' => 'success',
            'latest_call' => $latestCall ?: null,
            'daftar_loket' => $daftarLoket,
            'sisa_kategori' => $sisaPerKategori
        ]);
    } catch (Exception $e) {
        echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
    }
    exit;
}

// ============================================================================
// 3. ENDPOINT API: PROSES ANTRIAN (api/proses_antrian.php)
// ============================================================================
if ($page === 'api_proses') {
    header('Content-Type: application/json');
    $action = $_POST['action'] ?? '';

    try {
        if ($action === 'ambil_antrian') {
            $kategori_kode = $_POST['kategori_kode'] ?? '';
            $nama_pelanggan = trim($_POST['nama_pelanggan'] ?? '');
            $no_hp = trim($_POST['no_hp'] ?? '');

            if (empty($kategori_kode)) {
                echo json_encode(['status' => 'error', 'message' => 'Kategori layanan harus dipilih!']);
                exit;
            }

            if (empty($nama_pelanggan)) $nama_pelanggan = 'Pelanggan';
            if (empty($no_hp)) $no_hp = '-';

            $stmt = $pdo->prepare("SELECT MAX(nomor_urut) as max_urut FROM antrian WHERE kategori_kode = ? AND tanggal = ?");
            $stmt->execute([$kategori_kode, $hari_ini]);
            $row = $stmt->fetch();
            $nomor_urut_baru = ($row['max_urut'] ?? 0) + 1;

            $nomor_antrian = $kategori_kode . '-' . str_pad($nomor_urut_baru, 3, '0', STR_PAD_LEFT);
            $waktu_ambil = date('H:i:s');

            $stmtWait = $pdo->prepare("SELECT COUNT(*) as sisa FROM antrian WHERE kategori_kode = ? AND tanggal = ? AND status = 'menunggu'");
            $stmtWait->execute([$kategori_kode, $hari_ini]);
            $sisa_antrian = $stmtWait->fetch()['sisa'];

            $insert = $pdo->prepare("INSERT INTO antrian (nomor_antrian, nomor_urut, kategori_kode, nama_pelanggan, no_hp, status, tanggal, waktu_ambil) VALUES (?, ?, ?, ?, ?, 'menunggu', ?, ?)");
            $insert->execute([$nomor_antrian, $nomor_urut_baru, $kategori_kode, $nama_pelanggan, $no_hp, $hari_ini, $waktu_ambil]);

            $stmtKat = $pdo->prepare("SELECT nama_layanan FROM kategori_layanan WHERE kode = ?");
            $stmtKat->execute([$kategori_kode]);
            $nama_layanan = $stmtKat->fetch()['nama_layanan'] ?? '';

            echo json_encode([
                'status' => 'success',
                'data' => [
                    'nomor_antrian' => $nomor_antrian,
                    'nama_layanan' => $nama_layanan,
                    'nama_pelanggan' => $nama_pelanggan,
                    'waktu' => date('d/m/Y H:i') . ' WIB',
                    'sisa_antrian' => $sisa_antrian
                ]
            ]);
            exit;
        }

        if ($action === 'panggil_berikutnya') {
            $loket_id = $_POST['loket_id'] ?? 0;

            $stmtLoket = $pdo->prepare("SELECT * FROM loket WHERE id = ?");
            $stmtLoket->execute([$loket_id]);
            $loket = $stmtLoket->fetch();

            if (!$loket) {
                echo json_encode(['status' => 'error', 'message' => 'Loket tidak ditemukan!']);
                exit;
            }

            $stmtCekAktif = $pdo->prepare("SELECT id FROM antrian WHERE loket_id = ? AND status = 'dipanggil' AND tanggal = ?");
            $stmtCekAktif->execute([$loket_id, $hari_ini]);
            if ($stmtCekAktif->fetch()) {
                echo json_encode(['status' => 'error', 'message' => 'Selesaikan atau lewati antrian saat ini terlebih dahulu!']);
                exit;
            }

            $stmtNext = $pdo->prepare("SELECT * FROM antrian WHERE kategori_kode = ? AND status = 'menunggu' AND tanggal = ? ORDER BY nomor_urut ASC LIMIT 1");
            $stmtNext->execute([$loket['kategori_kode'], $hari_ini]);
            $nextAntrian = $stmtNext->fetch();

            if (!$nextAntrian) {
                echo json_encode(['status' => 'empty', 'message' => 'Tidak ada antrian menunggu untuk kategori ini.']);
                exit;
            }

            $now = date('Y-m-d H:i:s');
            $update = $pdo->prepare("UPDATE antrian SET status = 'dipanggil', loket_id = ?, waktu_panggil = ?, recall_count = 1 WHERE id = ?");
            $update->execute([$loket_id, $now, $nextAntrian['id']]);

            echo json_encode([
                'status' => 'success',
                'message' => 'Memanggil nomor ' . $nextAntrian['nomor_antrian']
            ]);
            exit;
        }

        if ($action === 'panggil_ulang') {
            $antrian_id = $_POST['antrian_id'] ?? 0;
            $now = date('Y-m-d H:i:s');

            $update = $pdo->prepare("UPDATE antrian SET recall_count = recall_count + 1, waktu_panggil = ? WHERE id = ? AND status = 'dipanggil'");
            $update->execute([$now, $antrian_id]);

            echo json_encode(['status' => 'success', 'message' => 'Panggilan ulang dikirim ke layar TV!']);
            exit;
        }

        if ($action === 'selesai') {
            $antrian_id = $_POST['antrian_id'] ?? 0;
            $catatan = trim($_POST['catatan_kerusakan'] ?? '');
            $now = date('Y-m-d H:i:s');

            $update = $pdo->prepare("UPDATE antrian SET status = 'selesai', catatan_kerusakan = ?, waktu_selesai = ? WHERE id = ?");
            $update->execute([$catatan, $now, $antrian_id]);

            echo json_encode(['status' => 'success', 'message' => 'Antrian telah diselesaikan.']);
            exit;
        }

        if ($action === 'batal') {
            $antrian_id = $_POST['antrian_id'] ?? 0;
            $catatan = trim($_POST['catatan_kerusakan'] ?? 'Pelanggan tidak hadir saat dipanggil');
            $now = date('Y-m-d H:i:s');

            $update = $pdo->prepare("UPDATE antrian SET status = 'batal', catatan_kerusakan = ?, waktu_selesai = ? WHERE id = ?");
            $update->execute([$catatan, $now, $antrian_id]);

            echo json_encode(['status' => 'success', 'message' => 'Antrian dilewati / dibatalkan.']);
            exit;
        }

        if ($action === 'simpan_catatan') {
            $antrian_id = $_POST['antrian_id'] ?? 0;
            $catatan = trim($_POST['catatan_kerusakan'] ?? '');

            $update = $pdo->prepare("UPDATE antrian SET catatan_kerusakan = ? WHERE id = ?");
            $update->execute([$catatan, $antrian_id]);

            echo json_encode(['status' => 'success', 'message' => 'Catatan kerusakan berhasil disimpan.']);
            exit;
        }

        echo json_encode(['status' => 'error', 'message' => 'Aksi tidak valid']);
    } catch (Exception $e) {
        echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
    }
    exit;
}

// ============================================================================
// 4. HALAMAN DISPLAY TV (display.php + assets/js/suara.js)
// ============================================================================
if ($page === 'display') {
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Display Antrian - Service Center</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css" rel="stylesheet">
    <style>
        body {
            background-color: #0b132b;
            color: #ffffff;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            overflow-x: hidden;
            display: flex;
            flex-direction: column;
            min-height: 100vh;
        }
        .top-bar {
            background-color: #1c2541;
            border-bottom: 3px solid #3a506b;
            padding: 15px 30px;
        }
        .main-call-card {
            background: linear-gradient(145deg, #1c2541, #3a506b);
            border: 3px solid #5bc0be;
            border-radius: 20px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
        }
        .nomor-besar {
            font-size: 7.5rem;
            font-weight: 900;
            letter-spacing: 4px;
            color: #6fffe9;
            text-shadow: 0 4px 15px rgba(111, 255, 233, 0.4);
            line-height: 1.1;
        }
        .loket-box {
            background-color: #1c2541;
            border-radius: 15px;
            border-left: 8px solid #5bc0be;
            transition: transform 0.3s;
        }
        .blink-highlight {
            animation: blinker 0.8s linear 4;
        }
        @keyframes blinker {
            50% { opacity: 0.2; }
        }
        .running-text-bar {
            background-color: #000000;
            color: #6fffe9;
            padding: 12px 0;
            font-size: 1.3rem;
            font-weight: 600;
            border-top: 2px solid #3a506b;
            margin-top: auto;
        }
    </style>
</head>
<body>

    <div class="top-bar d-flex justify-content-between align-items-center">
        <div class="d-flex align-items-center">
            <i class="bi bi-cpu-fill fs-1 text-info me-3"></i>
            <div>
                <h2 class="fw-bold mb-0">TECHCARE SERVICE CENTER</h2>
                <span class="text-info">Sistem Informasi Antrian Layanan Pelanggan</span>
            </div>
        </div>
        <div class="text-end">
            <h2 class="fw-bold mb-0 font-monospace" id="jamDigital">00:00:00</h2>
            <span class="text-light opacity-75" id="tanggalHariIni">-</span>
        </div>
    </div>

    <div id="bannerAudio" class="bg-warning text-dark text-center py-2 fw-bold">
        <i class="bi bi-volume-up-fill me-2"></i>
        Klik tombol di samping agar suara panggilan otomatis aktif di browser TV ini:
        <button class="btn btn-dark btn-sm ms-2" onclick="aktifkanSuara()">
            <i class="bi bi-play-circle me-1"></i>Aktifkan Suara Panggilan
        </button>
    </div>

    <div class="container-fluid px-4 py-4 flex-grow-1">
        <div class="row g-4 h-100">
            <div class="col-lg-6 d-flex flex-column">
                <div class="main-call-card p-4 text-center flex-grow-1 d-flex flex-column justify-content-center" id="cardUtama">
                    <h3 class="text-uppercase tracking-wide text-light opacity-75 mb-2">NOMOR ANTRIAN DIPANGGIL</h3>
                    <hr class="border-info opacity-50 w-50 mx-auto my-2">
                    <div class="my-3">
                        <div class="nomor-besar" id="displayNomorUtama">---</div>
                        <div class="fs-4 text-warning fw-semibold mt-2" id="displayNamaPelanggan">Menunggu Panggilan...</div>
                    </div>
                    <div class="bg-dark bg-opacity-50 rounded-4 py-3 px-4 mt-3 border border-info">
                        <span class="d-block text-uppercase small text-info">SILAKAN MENUJU KE</span>
                        <h1 class="display-4 fw-bold text-white mb-0" id="displayLoketUtama">-</h1>
                    </div>
                </div>
                <div class="row g-2 mt-3" id="containerSisaAntrian"></div>
            </div>

            <div class="col-lg-6">
                <h4 class="fw-bold mb-3 text-info"><i class="bi bi-grid-fill me-2"></i>STATUS LOKET PELAYANAN</h4>
                <div class="row g-3" id="containerDaftarLoket"></div>
            </div>
        </div>
    </div>

    <div class="running-text-bar">
        <marquee behavior="scroll" direction="left" scrollamount="6">
            Selamat Datang di TechCare Service Center &nbsp; • &nbsp; Jam Operasional: Senin - Sabtu (08.30 - 17.30 WIB) &nbsp; • &nbsp;
            Harap siapkan kartu garansi atau bukti pembelian saat menuju loket &nbsp; • &nbsp;
            Promo Bulan Ini: Gratis Pembersihan Debu & Pengecekan Kesehatan Baterai untuk semua unit!
        </marquee>
    </div>

    <script>
        // Modul Suara Panggilan Antrian (Web Speech API + Web Audio API)
        let isSpeaking = false;
        let speechQueue = [];

        function formatNomorUntukSuara(nomorAntrian) {
            let parts = nomorAntrian.split('-');
            if (parts.length !== 2) return nomorAntrian;
            let huruf = parts[0];
            let angka = parseInt(parts[1], 10);
            return `${huruf}, ${angka}`;
        }

        function panggilSuaraAntrian(nomorAntrian, namaLoket) {
            if (!('speechSynthesis' in window)) {
                console.warn("Browser ini tidak mendukung Text-to-Speech.");
                return;
            }
            let nomorDibaca = formatNomorUntukSuara(nomorAntrian);
            let loketDibaca = namaLoket.replace('(', ', ').replace(')', '');
            let teksPanggilan = `Nomor antrian, ${nomorDibaca}, silakan menuju ke, ${loketDibaca}`;
            speechQueue.push(teksPanggilan);
            prosesAntreanSuara();
        }

        function prosesAntreanSuara() {
            if (isSpeaking || speechQueue.length === 0) {
                return;
            }
            isSpeaking = true;
            let teks = speechQueue.shift();

            playBellSound(() => {
                const utterance = new SpeechSynthesisUtterance(teks);
                utterance.lang = 'id-ID';
                utterance.rate = 0.90;
                utterance.pitch = 1.0;
                utterance.volume = 1.0;

                const voices = window.speechSynthesis.getVoices();
                const idVoice = voices.find(voice => voice.lang.includes('id-ID') || voice.lang.includes('ind'));
                if (idVoice) {
                    utterance.voice = idVoice;
                }

                utterance.onend = function () {
                    isSpeaking = false;
                    setTimeout(prosesAntreanSuara, 500);
                };

                utterance.onerror = function () {
                    isSpeaking = false;
                    prosesAntreanSuara();
                };

                window.speechSynthesis.speak(utterance);
            });
        }

        function playBellSound(callback) {
            try {
                const AudioContext = window.AudioContext || window.webkitAudioContext;
                const ctx = new AudioContext();

                const osc1 = ctx.createOscillator();
                const gain1 = ctx.createGain();
                osc1.type = 'sine';
                osc1.frequency.setValueAtTime(659.25, ctx.currentTime);
                gain1.gain.setValueAtTime(0.3, ctx.currentTime);
                gain1.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
                osc1.connect(gain1);
                gain1.connect(ctx.destination);
                osc1.start(ctx.currentTime);
                osc1.stop(ctx.currentTime + 0.6);

                const osc2 = ctx.createOscillator();
                const gain2 = ctx.createGain();
                osc2.type = 'sine';
                osc2.frequency.setValueAtTime(523.25, ctx.currentTime + 0.4);
                gain2.gain.setValueAtTime(0.3, ctx.currentTime + 0.4);
                gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2);
                osc2.connect(gain2);
                gain2.connect(ctx.destination);
                osc2.start(ctx.currentTime + 0.4);
                osc2.stop(ctx.currentTime + 1.2);

                setTimeout(() => {
                    if (callback) callback();
                }, 1100);
            } catch (e) {
                if (callback) callback();
            }
        }

        if ('speechSynthesis' in window) {
            window.speechSynthesis.onvoiceschanged = function() {
                window.speechSynthesis.getVoices();
            };
        }

        let lastCallSignature = "";
        let audioEnabled = false;

        function aktifkanSuara() {
            audioEnabled = true;
            document.getElementById('bannerAudio').style.display = 'none';
            playBellSound(() => {
                const u = new SpeechSynthesisUtterance("Sistem suara antrian aktif");
                u.lang = 'id-ID';
                window.speechSynthesis.speak(u);
            });
        }

        function updateClock() {
            const now = new Date();
            const jam = String(now.getHours()).padStart(2, '0');
            const menit = String(now.getMinutes()).padStart(2, '0');
            const detik = String(now.getSeconds()).padStart(2, '0');
            document.getElementById('jamDigital').innerText = `${jam}:${menit}:${detik} WIB`;

            const opsiTanggal = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
            document.getElementById('tanggalHariIni').innerText = now.toLocaleDateString('id-ID', opsiTanggal);
        }
        setInterval(updateClock, 1000);
        updateClock();

        function fetchStatusAntrian() {
            fetch('?page=api_status')
                .then(res => res.json())
                .then(data => {
                    if (data.status !== 'success') return;

                    if (data.latest_call) {
                        const call = data.latest_call;
                        document.getElementById('displayNomorUtama').innerText = call.nomor_antrian;
                        document.getElementById('displayNamaPelanggan').innerText = call.nama_pelanggan + " (" + call.nama_layanan + ")";
                        document.getElementById('displayLoketUtama').innerText = call.nama_loket;

                        const currentSignature = `${call.id}_${call.recall_count}_${call.waktu_panggil}`;
                        if (lastCallSignature !== currentSignature) {
                            lastCallSignature = currentSignature;

                            const card = document.getElementById('cardUtama');
                            card.classList.remove('blink-highlight');
                            void card.offsetWidth;
                            card.classList.add('blink-highlight');

                            panggilSuaraAntrian(call.nomor_antrian, call.nama_loket);
                        }
                    } else {
                        document.getElementById('displayNomorUtama').innerText = "---";
                        document.getElementById('displayNamaPelanggan').innerText = "Belum ada panggilan aktif";
                        document.getElementById('displayLoketUtama').innerText = "-";
                    }

                    let loketHtml = '';
                    data.daftar_loket.forEach(loket => {
                        const nomorTampil = loket.nomor_terakhir ? loket.nomor_terakhir : '---';
                        const badgeStatus = loket.status_terakhir === 'dipanggil'
                            ? '<span class="badge bg-success">Sedang Melayani</span>'
                            : '<span class="badge bg-secondary">Standby</span>';

                        loketHtml += `
                            <div class="col-md-6">
                                <div class="loket-box p-3 shadow-sm h-100">
                                    <div class="d-flex justify-content-between align-items-center mb-1">
                                        <span class="fw-bold fs-5 text-white">${loket.nama_loket}</span>
                                        ${badgeStatus}
                                    </div>
                                    <small class="text-info d-block mb-2">${loket.nama_layanan}</small>
                                    <div class="bg-dark rounded-3 py-2 text-center">
                                        <span class="display-6 fw-bold text-warning">${nomorTampil}</span>
                                    </div>
                                </div>
                            </div>
                        `;
                    });
                    document.getElementById('containerDaftarLoket').innerHTML = loketHtml;

                    let sisaHtml = '';
                    data.sisa_kategori.forEach(kat => {
                        sisaHtml += `
                            <div class="col-4">
                                <div class="bg-dark border border-secondary rounded-3 p-2 text-center">
                                    <small class="text-info d-block fw-bold">Sisa Antrian ${kat.kode}</small>
                                    <span class="fs-4 fw-bold text-white">${kat.jumlah_menunggu}</span>
                                </div>
                            </div>
                        `;
                    });
                    document.getElementById('containerSisaAntrian').innerHTML = sisaHtml;
                })
                .catch(err => console.error('Polling error:', err));
        }

        setInterval(fetchStatusAntrian, 2000);
        fetchStatusAntrian();
    </script>
</body>
</html>
<?php
    exit;
}

// ============================================================================
// 5. HALAMAN DASHBOARD PETUGAS LOKET (loket.php)
// ============================================================================
if ($page === 'loket') {
    $stmtLoket = $pdo->query("SELECT l.*, k.nama_layanan, k.warna FROM loket l JOIN kategori_layanan k ON l.kategori_kode = k.kode WHERE l.status = 'aktif' ORDER BY l.id ASC");
    $daftarLoket = $stmtLoket->fetchAll();

    $selectedLoketId = isset($_GET['loket_id']) ? (int)$_GET['loket_id'] : ($daftarLoket[0]['id'] ?? 0);

    $stmtCurrentLoket = $pdo->prepare("SELECT l.*, k.nama_layanan, k.warna FROM loket l JOIN kategori_layanan k ON l.kategori_kode = k.kode WHERE l.id = ?");
    $stmtCurrentLoket->execute([$selectedLoketId]);
    $currentLoket = $stmtCurrentLoket->fetch();

    $antrianAktif = null;
    $daftarMenunggu = [];

    if ($currentLoket) {
        $stmtAktif = $pdo->prepare("SELECT * FROM antrian WHERE loket_id = ? AND status = 'dipanggil' AND tanggal = ? LIMIT 1");
        $stmtAktif->execute([$selectedLoketId, $hari_ini]);
        $antrianAktif = $stmtAktif->fetch();

        $stmtWait = $pdo->prepare("SELECT * FROM antrian WHERE kategori_kode = ? AND status = 'menunggu' AND tanggal = ? ORDER BY nomor_urut ASC");
        $stmtWait->execute([$currentLoket['kategori_kode'], $hari_ini]);
        $daftarMenunggu = $stmtWait->fetchAll();
    }
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard Petugas Loket - Service Center</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css" rel="stylesheet">
</head>
<body class="bg-light">

    <nav class="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm mb-4">
        <div class="container">
            <a class="navbar-brand fw-bold" href="?page=loket"><i class="bi bi-headset me-2"></i>PANEL PETUGAS SERVICE CENTER</a>
            <div class="d-flex align-items-center">
                <a href="?page=index" target="_blank" class="btn btn-outline-light btn-sm me-2">Kiosk Pelanggan</a>
                <a href="?page=display" target="_blank" class="btn btn-outline-info btn-sm me-2">Layar TV</a>
                <a href="?page=admin" class="btn btn-outline-warning btn-sm">Admin</a>
            </div>
        </div>
    </nav>

    <div class="container pb-5">
        <div class="card border-0 shadow-sm rounded-4 mb-4">
            <div class="card-body p-3 d-flex flex-wrap justify-content-between align-items-center gap-3">
                <div>
                    <span class="text-muted small d-block">Lokasi Meja Kerja Anda:</span>
                    <h4 class="fw-bold mb-0 text-primary">
                        <?= $currentLoket ? htmlspecialchars($currentLoket['nama_loket']) : 'Belum ada loket' ?>
                        <?php if ($currentLoket): ?>
                            <span class="badge bg-<?= htmlspecialchars($currentLoket['warna']) ?> fs-6 ms-2">
                                Kategori <?= htmlspecialchars($currentLoket['kategori_kode']) ?> - <?= htmlspecialchars($currentLoket['nama_layanan']) ?>
                            </span>
                        <?php endif; ?>
                    </h4>
                </div>
                <form method="GET" class="d-flex align-items-center gap-2">
                    <input type="hidden" name="page" value="loket">
                    <label class="fw-semibold text-nowrap">Ganti Loket:</label>
                    <select name="loket_id" class="form-select" onchange="this.form.submit()">
                        <?php foreach ($daftarLoket as $l): ?>
                            <option value="<?= $l['id'] ?>" <?= $l['id'] == $selectedLoketId ? 'selected' : '' ?>>
                                <?= htmlspecialchars($l['nama_loket']) ?> (Kategori <?= htmlspecialchars($l['kategori_kode']) ?>)
                            </option>
                        <?php endforeach; ?>
                    </select>
                </form>
            </div>
        </div>

        <div class="row g-4">
            <div class="col-lg-7">
                <div class="card border-0 shadow-sm rounded-4 h-100">
                    <div class="card-header bg-white py-3 border-bottom">
                        <h5 class="fw-bold mb-0"><i class="bi bi-person-workspace me-2 text-primary"></i>Pelanggan Sedang Dilayani</h5>
                    </div>
                    <div class="card-body p-4 text-center">
                        <?php if ($antrianAktif): ?>
                            <span class="badge bg-success px-3 py-2 mb-2">SEDANG DIPANGGIL / DILAYANI</span>
                            <h1 class="display-1 fw-bold text-dark my-2"><?= htmlspecialchars($antrianAktif['nomor_antrian']) ?></h1>
                            <h4 class="fw-semibold mb-1"><?= htmlspecialchars($antrianAktif['nama_pelanggan']) ?></h4>
                            <p class="text-muted mb-4">
                                <i class="bi bi-whatsapp text-success me-1"></i><?= htmlspecialchars($antrianAktif['no_hp']) ?>
                                &nbsp;|&nbsp; Jam Ambil: <?= htmlspecialchars($antrianAktif['waktu_ambil']) ?>
                            </p>

                            <div class="text-start mb-4 bg-light p-3 rounded-3 border">
                                <label class="form-label fw-bold text-secondary">
                                    <i class="bi bi-journal-text me-1"></i>Catatan Keluhan / Kerusakan Unit:
                                </label>
                                <textarea id="catatan_kerusakan" class="form-control mb-2" rows="3" placeholder="Tulis tipe HP/Laptop dan detail kerusakan di sini..."><?= htmlspecialchars($antrianAktif['catatan_kerusakan'] ?? '') ?></textarea>
                                <button type="button" onclick="aksiAntrian('simpan_catatan', <?= $antrianAktif['id'] ?>)" class="btn btn-sm btn-outline-secondary">
                                    <i class="bi bi-save me-1"></i>Simpan Catatan Sementara
                                </button>
                            </div>

                            <div class="row g-2">
                                <div class="col-md-4">
                                    <button type="button" onclick="aksiAntrian('panggil_ulang', <?= $antrianAktif['id'] ?>)" class="btn btn-warning btn-lg w-100 fw-bold">
                                        <i class="bi bi-megaphone-fill me-1"></i>Panggil Ulang
                                    </button>
                                </div>
                                <div class="col-md-4">
                                    <button type="button" onclick="aksiAntrian('selesai', <?= $antrianAktif['id'] ?>)" class="btn btn-success btn-lg w-100 fw-bold">
                                        <i class="bi bi-check-circle-fill me-1"></i>Selesai
                                    </button>
                                </div>
                                <div class="col-md-4">
                                    <button type="button" onclick="aksiAntrian('batal', <?= $antrianAktif['id'] ?>)" class="btn btn-danger btn-lg w-100 fw-bold">
                                        <i class="bi bi-skip-forward-fill me-1"></i>Lewati
                                    </button>
                                </div>
                            </div>
                        <?php else: ?>
                            <div class="py-5">
                                <i class="bi bi-cup-hot display-1 text-muted opacity-50"></i>
                                <h4 class="mt-3 text-secondary">Belum ada pelanggan di loket Anda</h4>
                                <p class="text-muted">Klik tombol di bawah untuk memanggil antrian berikutnya.</p>
                                <button type="button" onclick="panggilBerikutnya()" class="btn btn-primary btn-lg px-5 py-3 fw-bold rounded-pill shadow">
                                    <i class="bi bi-volume-up-fill me-2"></i>PANGGIL ANTRIAN BERIKUTNYA
                                </button>
                            </div>
                        <?php endif; ?>
                    </div>
                </div>
            </div>

            <div class="col-lg-5">
                <div class="card border-0 shadow-sm rounded-4 h-100">
                    <div class="card-header bg-white py-3 d-flex justify-content-between align-items-center">
                        <h5 class="fw-bold mb-0"><i class="bi bi-people-fill me-2 text-warning"></i>Daftar Tunggu Kategori <?= htmlspecialchars($currentLoket['kategori_kode'] ?? '') ?></h5>
                        <span class="badge bg-primary rounded-pill fs-6"><?= count($daftarMenunggu) ?> Menunggu</span>
                    </div>
                    <div class="card-body p-0">
                        <div class="table-responsive" style="max-height: 450px; overflow-y: auto;">
                            <table class="table table-hover align-middle mb-0">
                                <thead class="table-light">
                                    <tr>
                                        <th class="ps-3">No. Antrian</th>
                                        <th>Nama Pelanggan</th>
                                        <th>Waktu Ambil</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <?php if (count($daftarMenunggu) > 0): ?>
                                        <?php foreach ($daftarMenunggu as $wait): ?>
                                        <tr>
                                            <td class="ps-3 fw-bold text-primary fs-5"><?= htmlspecialchars($wait['nomor_antrian']) ?></td>
                                            <td>
                                                <div class="fw-semibold"><?= htmlspecialchars($wait['nama_pelanggan']) ?></div>
                                                <small class="text-muted"><?= htmlspecialchars($wait['no_hp']) ?></small>
                                            </td>
                                            <td class="text-muted small"><?= htmlspecialchars($wait['waktu_ambil']) ?></td>
                                        </tr>
                                        <?php endforeach; ?>
                                    <?php else: ?>
                                        <tr>
                                            <td colspan="3" class="text-center py-4 text-muted">Tidak ada antrian menunggu</td>
                                        </tr>
                                    <?php endif; ?>
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div class="card-footer bg-white text-end">
                        <button class="btn btn-sm btn-outline-primary" onclick="location.reload()">
                            <i class="bi bi-arrow-clockwise me-1"></i>Refresh Daftar Tunggu
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <script>
        const loketId = <?= $selectedLoketId ?>;

        function panggilBerikutnya() {
            const formData = new FormData();
            formData.append('action', 'panggil_berikutnya');
            formData.append('loket_id', loketId);

            fetch('?page=api_proses', {
                method: 'POST',
                body: formData
            })
            .then(res => res.json())
            .then(data => {
                if (data.status === 'success') {
                    location.reload();
                } else {
                    alert(data.message);
                }
            });
        }

        function aksiAntrian(action, antrianId) {
            if (action === 'batal' && !confirm('Yakin ingin melewati/membatalkan antrian ini?')) {
                return;
            }

            const catatanEl = document.getElementById('catatan_kerusakan');
            const catatan = catatanEl ? catatanEl.value : '';

            const formData = new FormData();
            formData.append('action', action);
            formData.append('antrian_id', antrianId);
            formData.append('catatan_kerusakan', catatan);

            fetch('?page=api_proses', {
                method: 'POST',
                body: formData
            })
            .then(res => res.json())
            .then(data => {
                if (data.status === 'success') {
                    if (action === 'panggil_ulang' || action === 'simpan_catatan') {
                        alert(data.message);
                    } else {
                        location.reload();
                    }
                } else {
                    alert('Error: ' + data.message);
                }
            });
        }
    </script>
</body>
</html>
<?php
    exit;
}

// ============================================================================
// 6. HALAMAN ADMIN PANEL (admin.php)
// ============================================================================
if ($page === 'admin') {
    $pesan = '';

    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        $aksi = $_POST['aksi'] ?? '';

        if ($aksi === 'reset_antrian') {
            $stmt = $pdo->prepare("DELETE FROM antrian WHERE tanggal = ?");
            $stmt->execute([$hari_ini]);
            $pesan = "Seluruh data antrian hari ini berhasil di-reset. Nomor antrian akan dimulai dari 001 lagi.";
        }

        if ($aksi === 'tambah_kategori') {
            $kode = strtoupper(trim($_POST['kode']));
            $nama = trim($_POST['nama_layanan']);
            $desk = trim($_POST['deskripsi']);
            $warna = $_POST['warna'];

            try {
                $stmt = $pdo->prepare("INSERT INTO kategori_layanan (kode, nama_layanan, deskripsi, warna) VALUES (?, ?, ?, ?)");
                $stmt->execute([$kode, $nama, $desk, $warna]);
                $pesan = "Kategori layanan $kode berhasil ditambahkan!";
            } catch (Exception $e) {
                $pesan = "Gagal menambah kategori (Kode mungkin sudah ada): " . $e->getMessage();
            }
        }

        if ($aksi === 'tambah_loket') {
            $nama_loket = trim($_POST['nama_loket']);
            $kategori_kode = $_POST['kategori_kode'];

            $stmt = $pdo->prepare("INSERT INTO loket (nama_loket, kategori_kode, status) VALUES (?, ?, 'aktif')");
            $stmt->execute([$nama_loket, $kategori_kode]);
            $pesan = "Loket baru ($nama_loket) berhasil ditambahkan!";
        }

        if ($aksi === 'toggle_loket') {
            $id = (int)$_POST['id'];
            $status_baru = $_POST['status_baru'];
            $stmt = $pdo->prepare("UPDATE loket SET status = ? WHERE id = ?");
            $stmt->execute([$status_baru, $id]);
            $pesan = "Status loket berhasil diperbarui!";
        }

        if ($aksi === 'hapus_loket') {
            $id = (int)$_POST['id'];
            $stmt = $pdo->prepare("DELETE FROM loket WHERE id = ?");
            $stmt->execute([$id]);
            $pesan = "Loket berhasil dihapus!";
        }
    }

    $statTotal = $pdo->query("SELECT COUNT(*) FROM antrian WHERE tanggal = '$hari_ini'")->fetchColumn();
    $statMenunggu = $pdo->query("SELECT COUNT(*) FROM antrian WHERE tanggal = '$hari_ini' AND status = 'menunggu'")->fetchColumn();
    $statDipanggil = $pdo->query("SELECT COUNT(*) FROM antrian WHERE tanggal = '$hari_ini' AND status = 'dipanggil'")->fetchColumn();
    $statSelesai = $pdo->query("SELECT COUNT(*) FROM antrian WHERE tanggal = '$hari_ini' AND status = 'selesai'")->fetchColumn();

    $kategoriList = $pdo->query("SELECT * FROM kategori_layanan ORDER BY kode ASC")->fetchAll();
    $loketList = $pdo->query("SELECT l.*, k.nama_layanan FROM loket l JOIN kategori_layanan k ON l.kategori_kode = k.kode ORDER BY l.id ASC")->fetchAll();

    $laporanList = $pdo->query("
        SELECT a.*, l.nama_loket, k.nama_layanan
        FROM antrian a
        LEFT JOIN loket l ON a.loket_id = l.id
        JOIN kategori_layanan k ON a.kategori_kode = k.kode
        WHERE a.tanggal = '$hari_ini'
        ORDER BY a.id DESC
    ")->fetchAll();
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Panel - Sistem Antrian Service Center</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css" rel="stylesheet">
</head>
<body class="bg-light">

    <nav class="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
        <div class="container">
            <a class="navbar-brand fw-bold" href="?page=admin"><i class="bi bi-gear-fill me-2"></i>ADMIN SERVICE CENTER</a>
            <div>
                <a href="?page=index" target="_blank" class="btn btn-outline-light btn-sm me-2">Kiosk</a>
                <a href="?page=display" target="_blank" class="btn btn-outline-info btn-sm me-2">Display TV</a>
                <a href="?page=loket" target="_blank" class="btn btn-outline-primary btn-sm">Loket Petugas</a>
            </div>
        </div>
    </nav>

    <div class="container pb-5">
        <?php if ($pesan): ?>
            <div class="alert alert-success alert-dismissible fade show" role="alert">
                <i class="bi bi-check-circle-fill me-2"></i><?= htmlspecialchars($pesan) ?>
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>
        <?php endif; ?>

        <div class="row g-3 mb-4">
            <div class="col-md-3">
                <div class="card border-0 shadow-sm bg-primary text-white rounded-4">
                    <div class="card-body">
                        <h6 class="opacity-75">Total Antrian Hari Ini</h6>
                        <h2 class="fw-bold mb-0"><?= $statTotal ?></h2>
                    </div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="card border-0 shadow-sm bg-warning text-dark rounded-4">
                    <div class="card-body">
                        <h6 class="opacity-75">Sedang Menunggu</h6>
                        <h2 class="fw-bold mb-0"><?= $statMenunggu ?></h2>
                    </div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="card border-0 shadow-sm bg-info text-dark rounded-4">
                    <div class="card-body">
                        <h6 class="opacity-75">Sedang Dilayani</h6>
                        <h2 class="fw-bold mb-0"><?= $statDipanggil ?></h2>
                    </div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="card border-0 shadow-sm bg-success text-white rounded-4">
                    <div class="card-body">
                        <h6 class="opacity-75">Selesai Servis</h6>
                        <h2 class="fw-bold mb-0"><?= $statSelesai ?></h2>
                    </div>
                </div>
            </div>
        </div>

        <div class="row g-4 mb-4">
            <div class="col-lg-6">
                <div class="card border-0 shadow-sm rounded-4 h-100">
                    <div class="card-header bg-white py-3 d-flex justify-content-between align-items-center">
                        <h5 class="fw-bold mb-0">Manajemen Loket</h5>
                        <button class="btn btn-sm btn-primary" data-bs-toggle="modal" data-bs-target="#modalTambahLoket">
                            <i class="bi bi-plus-lg"></i> Tambah Loket
                        </button>
                    </div>
                    <div class="card-body">
                        <table class="table table-sm table-bordered align-middle">
                            <thead class="table-light">
                                <tr>
                                    <th>Nama Loket</th>
                                    <th>Kategori</th>
                                    <th>Status</th>
                                    <th>Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                <?php foreach ($loketList as $l): ?>
                                <tr>
                                    <td class="fw-semibold"><?= htmlspecialchars($l['nama_loket']) ?></td>
                                    <td><span class="badge bg-secondary"><?= htmlspecialchars($l['kategori_kode']) ?></span> <?= htmlspecialchars($l['nama_layanan']) ?></td>
                                    <td>
                                        <span class="badge bg-<?= $l['status'] === 'aktif' ? 'success' : 'danger' ?>">
                                            <?= strtoupper($l['status']) ?>
                                        </span>
                                    </td>
                                    <td>
                                        <form method="POST" action="?page=admin" class="d-inline">
                                            <input type="hidden" name="aksi" value="toggle_loket">
                                            <input type="hidden" name="id" value="<?= $l['id'] ?>">
                                            <input type="hidden" name="status_baru" value="<?= $l['status'] === 'aktif' ? 'nonaktif' : 'aktif' ?>">
                                            <button type="submit" class="btn btn-xs btn-outline-secondary py-0 px-2 small">
                                                <?= $l['status'] === 'aktif' ? 'Nonaktifkan' : 'Aktifkan' ?>
                                            </button>
                                        </form>
                                        <form method="POST" action="?page=admin" class="d-inline" onsubmit="return confirm('Hapus loket ini?')">
                                            <input type="hidden" name="aksi" value="hapus_loket">
                                            <input type="hidden" name="id" value="<?= $l['id'] ?>">
                                            <button type="submit" class="btn btn-xs btn-outline-danger py-0 px-2 small">Hapus</button>
                                        </form>
                                    </td>
                                </tr>
                                <?php endforeach; ?>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <div class="col-lg-6">
                <div class="card border-0 shadow-sm rounded-4 h-100">
                    <div class="card-header bg-white py-3 d-flex justify-content-between align-items-center">
                        <h5 class="fw-bold mb-0">Kategori Layanan</h5>
                        <button class="btn btn-sm btn-primary" data-bs-toggle="modal" data-bs-target="#modalTambahKategori">
                            <i class="bi bi-plus-lg"></i> Tambah Kategori
                        </button>
                    </div>
                    <div class="card-body">
                        <table class="table table-sm table-bordered align-middle mb-4">
                            <thead class="table-light">
                                <tr>
                                    <th>Kode</th>
                                    <th>Nama Layanan</th>
                                    <th>Deskripsi</th>
                                </tr>
                            </thead>
                            <tbody>
                                <?php foreach ($kategoriList as $k): ?>
                                <tr>
                                    <td class="text-center"><span class="badge bg-<?= htmlspecialchars($k['warna']) ?> fs-6"><?= htmlspecialchars($k['kode']) ?></span></td>
                                    <td class="fw-semibold"><?= htmlspecialchars($k['nama_layanan']) ?></td>
                                    <td class="small text-muted"><?= htmlspecialchars($k['deskripsi']) ?></td>
                                </tr>
                                <?php endforeach; ?>
                            </tbody>
                        </table>

                        <div class="p-3 bg-danger bg-opacity-10 border border-danger rounded-3 d-flex justify-content-between align-items-center">
                            <div>
                                <strong class="text-danger d-block">Reset Antrian Harian</strong>
                                <small class="text-muted">Menghapus antrian hari ini agar nomor mulai dari 001 lagi.</small>
                            </div>
                            <form method="POST" action="?page=admin" onsubmit="return confirm('PERINGATAN: Semua data antrian hari ini akan dihapus permanen. Lanjutkan?')">
                                <input type="hidden" name="aksi" value="reset_antrian">
                                <button type="submit" class="btn btn-danger fw-bold">
                                    <i class="bi bi-arrow-counterclockwise me-1"></i>Reset Sekarang
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="card border-0 shadow-sm rounded-4">
            <div class="card-header bg-white py-3">
                <h5 class="fw-bold mb-0"><i class="bi bi-file-earmark-spreadsheet me-2"></i>Laporan Log Antrian & Kerusakan Unit Hari Ini (<?= date('d/m/Y') ?>)</h5>
            </div>
            <div class="card-body table-responsive">
                <table class="table table-striped table-hover align-middle">
                    <thead class="table-dark">
                        <tr>
                            <th>No. Tiket</th>
                            <th>Pelanggan</th>
                            <th>No. HP</th>
                            <th>Layanan</th>
                            <th>Loket</th>
                            <th>Catatan Kerusakan</th>
                            <th>Status</th>
                            <th>Waktu Ambil</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php if (count($laporanList) > 0): ?>
                            <?php foreach ($laporanList as $lap): ?>
                            <tr>
                                <td class="fw-bold"><?= htmlspecialchars($lap['nomor_antrian']) ?></td>
                                <td><?= htmlspecialchars($lap['nama_pelanggan']) ?></td>
                                <td><?= htmlspecialchars($lap['no_hp']) ?></td>
                                <td><?= htmlspecialchars($lap['nama_layanan']) ?></td>
                                <td><?= htmlspecialchars($lap['nama_loket'] ?? '-') ?></td>
                                <td class="small"><?= htmlspecialchars($lap['catatan_kerusakan'] ?? '-') ?></td>
                                <td>
                                    <?php
                                        $badgeColor = 'secondary';
                                        if ($lap['status'] === 'menunggu') $badgeColor = 'warning text-dark';
                                        if ($lap['status'] === 'dipanggil') $badgeColor = 'info text-dark';
                                        if ($lap['status'] === 'selesai') $badgeColor = 'success';
                                        if ($lap['status'] === 'batal') $badgeColor = 'danger';
                                    ?>
                                    <span class="badge bg-<?= $badgeColor ?>"><?= strtoupper($lap['status']) ?></span>
                                </td>
                                <td class="small"><?= htmlspecialchars($lap['waktu_ambil']) ?></td>
                            </tr>
                            <?php endforeach; ?>
                        <?php else: ?>
                            <tr>
                                <td colspan="8" class="text-center py-4 text-muted">Belum ada data antrian hari ini.</td>
                            </tr>
                        <?php endif; ?>
                    </tbody>
                </table>
            </div>
        </div>
    </div>

    <div class="modal fade" id="modalTambahLoket" tabindex="-1">
        <div class="modal-dialog">
            <form method="POST" action="?page=admin" class="modal-content">
                <input type="hidden" name="aksi" value="tambah_loket">
                <div class="modal-header">
                    <h5 class="modal-title fw-bold">Tambah Loket Baru</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body">
                    <div class="mb-3">
                        <label class="form-label">Nama Loket</label>
                        <input type="text" name="nama_loket" class="form-control" placeholder="Contoh: Loket 6 (Teknisi 3)" required>
                    </div>
                    <div class="mb-3">
                        <label class="form-label">Kategori Layanan yang Ditangani</label>
                        <select name="kategori_kode" class="form-select" required>
                            <?php foreach ($kategoriList as $k): ?>
                                <option value="<?= $k['kode'] ?>"><?= $k['kode'] ?> - <?= $k['nama_layanan'] ?></option>
                            <?php endforeach; ?>
                        </select>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="submit" class="btn btn-primary">Simpan Loket</button>
                </div>
            </form>
        </div>
    </div>

    <div class="modal fade" id="modalTambahKategori" tabindex="-1">
        <div class="modal-dialog">
            <form method="POST" action="?page=admin" class="modal-content">
                <input type="hidden" name="aksi" value="tambah_kategori">
                <div class="modal-header">
                    <h5 class="modal-title fw-bold">Tambah Kategori Layanan</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body">
                    <div class="mb-3">
                        <label class="form-label">Kode Huruf (1-2 Huruf Kapital)</label>
                        <input type="text" name="kode" maxlength="2" class="form-control text-uppercase" placeholder="Contoh: D" required>
                    </div>
                    <div class="mb-3">
                        <label class="form-label">Nama Layanan</label>
                        <input type="text" name="nama_layanan" class="form-control" placeholder="Contoh: Layanan VIP / Corporate" required>
                    </div>
                    <div class="mb-3">
                        <label class="form-label">Deskripsi Singkat</label>
                        <input type="text" name="deskripsi" class="form-control" placeholder="Keterangan layanan">
                    </div>
                    <div class="mb-3">
                        <label class="form-label">Warna Tombol Kiosk</label>
                        <select name="warna" class="form-select">
                            <option value="primary">Biru (Primary)</option>
                            <option value="success">Hijau (Success)</option>
                            <option value="danger">Merah (Danger)</option>
                            <option value="warning">Kuning (Warning)</option>
                            <option value="info">Biru Muda (Info)</option>
                            <option value="dark">Hitam (Dark)</option>
                        </select>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="submit" class="btn btn-primary">Simpan Kategori</button>
                </div>
            </form>
        </div>
    </div>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>
<?php
    exit;
}

// ============================================================================
// 7. HALAMAN UTAMA / KIOSK PELANGGAN (index.php - default)
// ============================================================================
$stmt = $pdo->query("SELECT * FROM kategori_layanan ORDER BY kode ASC");
$kategoriList = $stmt->fetchAll();
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Ambil Nomor Antrian - Service Center</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css" rel="stylesheet">
    <style>
        body {
            background: linear-gradient(135deg, #f0f4f8 0%, #d9e2ec 100%);
            min-height: 100vh;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        .kiosk-header {
            background: #102a43;
            color: white;
            padding: 20px 0;
            border-bottom: 5px solid #334e68;
        }
        .btn-layanan {
            border-radius: 16px;
            padding: 25px 20px;
            transition: all 0.2s ease-in-out;
            border: none;
            box-shadow: 0 8px 15px rgba(0,0,0,0.1);
            text-align: left;
            height: 100%;
        }
        .btn-layanan:hover {
            transform: translateY(-5px);
            box-shadow: 0 12px 20px rgba(0,0,0,0.18);
        }
        .btn-layanan:active {
            transform: scale(0.98);
        }
        .kode-badge {
            font-size: 2.8rem;
            font-weight: 800;
            width: 80px;
            height: 80px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 14px;
            background: rgba(255, 255, 255, 0.25);
        }
        @media print {
            body * {
                visibility: hidden;
            }
            #areaStruk, #areaStruk * {
                visibility: visible;
            }
            #areaStruk {
                position: absolute;
                left: 0;
                top: 0;
                width: 80mm;
                padding: 10px;
                text-align: center;
                color: #000 !important;
            }
            .no-print {
                display: none !important;
            }
        }
    </style>
</head>
<body>

    <header class="kiosk-header text-center shadow-sm mb-4">
        <div class="container">
            <h1 class="fw-bold mb-1"><i class="bi bi-tools me-2"></i>TECHCARE SERVICE CENTER</h1>
            <p class="mb-0 text-light opacity-75">Silakan isi data singkat (opsional) dan sentuh jenis layanan di bawah ini</p>
        </div>
    </header>

    <div class="container pb-5">
        <div class="row justify-content-center mb-4">
            <div class="col-lg-8">
                <div class="card border-0 shadow-sm rounded-4">
                    <div class="card-body p-4">
                        <h5 class="card-title fw-bold text-secondary mb-3">
                            <i class="bi bi-person-badge me-2"></i>Data Pelanggan (Opsional)
                        </h5>
                        <div class="row g-3">
                            <div class="col-md-6">
                                <label class="form-label fw-semibold">Nama Anda</label>
                                <input type="text" id="nama_pelanggan" class="form-control form-control-lg" placeholder="Contoh: Budi Santoso">
                            </div>
                            <div class="col-md-6">
                                <label class="form-label fw-semibold">Nomor WhatsApp / HP</label>
                                <input type="tel" id="no_hp" class="form-control form-control-lg" placeholder="Contoh: 08123456789">
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="row justify-content-center g-4">
            <?php foreach ($kategoriList as $kat): ?>
            <?php $kodeAman = htmlspecialchars($kat['kode']); ?>
            <div class="col-md-6 col-lg-4">
                <button type="button"
                        onclick="ambilNomor('<?= $kodeAman ?>')"
                        class="btn btn-<?= htmlspecialchars($kat['warna']) ?> btn-layanan w-100 text-white d-flex flex-column justify-content-between">
                    <div>
                        <div class="d-flex align-items-center mb-3">
                            <div class="kode-badge me-3">
                                <?= $kodeAman ?>
                            </div>
                            <div>
                                <span class="badge bg-light text-dark mb-1">LAYANAN <?= $kodeAman ?></span>
                                <h4 class="fw-bold mb-0"><?= htmlspecialchars($kat['nama_layanan']) ?></h4>
                            </div>
                        </div>
                        <p class="mb-3 opacity-90 fs-6"><?= htmlspecialchars($kat['deskripsi']) ?></p>
                    </div>

                    <div id="info-<?= $kodeAman ?>" class="pt-2 mt-2 border-top border-light border-opacity-50 d-flex justify-content-between align-items-center small fw-semibold">
                        <span><i class="bi bi-people-fill me-1"></i>Menunggu: - orang</span>
                        <span>Terakhir: -</span>
                    </div>
                </button>
            </div>
            <?php endforeach; ?>
        </div>

        <div class="text-center mt-5 pt-3 border-top">
            <small class="text-muted d-block mb-2">Akses Cepat Halaman Sistem (Mode Pengembangan):</small>
            <a href="?page=display" target="_blank" class="btn btn-outline-dark btn-sm me-2"><i class="bi bi-tv me-1"></i>Layar TV Display</a>
            <a href="?page=loket" target="_blank" class="btn btn-outline-primary btn-sm me-2"><i class="bi bi-headset me-1"></i>Dashboard Petugas Loket</a>
            <a href="?page=admin" target="_blank" class="btn btn-outline-secondary btn-sm"><i class="bi bi-gear me-1"></i>Panel Admin</a>
        </div>
    </div>

    <div class="modal fade" id="modalTiket" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content rounded-4 border-0 shadow">
                <div class="modal-header bg-dark text-white rounded-top-4 no-print">
                    <h5 class="modal-title"><i class="bi bi-ticket-perforated me-2"></i>Tiket Antrian Anda</h5>
                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body p-4 text-center" id="areaStruk">
                    <h5 class="fw-bold mb-0">TECHCARE SERVICE CENTER</h5>
                    <small class="text-muted">Jl. Teknologi Raya No. 88, Jakarta</small>
                    <hr class="my-2 border-dashed">
                    <p class="mb-1 text-uppercase fw-semibold" id="strukLayanan">-</p>
                    <div class="my-2 py-2 bg-light rounded-3 border">
                        <small class="text-muted d-block">NOMOR ANTRIAN</small>
                        <h1 class="display-2 fw-bold mb-0 text-dark" id="strukNomor">A-000</h1>
                    </div>
                    <p class="mb-1 fw-semibold">Pelanggan: <span id="strukNama">-</span></p>
                    <p class="mb-1 small text-muted" id="strukWaktu">-</p>
                    <div class="alert alert-info py-2 px-3 mt-3 mb-0 small no-print">
                        Sisa antrian di depan Anda: <strong id="strukSisa">0</strong> orang
                    </div>
                    <hr class="my-2">
                    <small class="text-muted">Terima kasih telah menunggu. Mohon perhatikan layar monitor.</small>
                </div>
                <div class="modal-footer justify-content-center no-print">
                    <button type="button" class="btn btn-primary btn-lg px-4" onclick="window.print()">
                        <i class="bi bi-printer me-2"></i>Cetak Struk
                    </button>
                    <button type="button" class="btn btn-secondary btn-lg px-4" data-bs-dismiss="modal">Selesai</button>
                </div>
            </div>
        </div>
    </div>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>
    <script>
        const modalTiket = new bootstrap.Modal(document.getElementById('modalTiket'));

        function updateInfoKartuLayanan() {
            fetch('?page=api_status')
                .then(response => response.json())
                .then(data => {
                    if (data.status !== 'success' || !data.sisa_kategori) return;

                    data.sisa_kategori.forEach(kat => {
                        const el = document.getElementById('info-' + kat.kode);
                        if (el) {
                            const menunggu = kat.jumlah_menunggu ?? 0;
                            const terakhir = kat.nomor_terakhir ?? '-';
                            el.innerHTML = `
                                <span><i class="bi bi-people-fill me-1"></i>Menunggu: ${menunggu} orang</span>
                                <span>Terakhir: ${terakhir}</span>
                            `;
                        }
                    });
                })
                .catch(err => console.error('Gagal memperbarui info kartu:', err));
        }

        updateInfoKartuLayanan();
        setInterval(updateInfoKartuLayanan, 3000);

        function ambilNomor(kategoriKode) {
            const nama = document.getElementById('nama_pelanggan').value;
            const noHp = document.getElementById('no_hp').value;

            const formData = new FormData();
            formData.append('action', 'ambil_antrian');
            formData.append('kategori_kode', kategoriKode);
            formData.append('nama_pelanggan', nama);
            formData.append('no_hp', noHp);

            fetch('?page=api_proses', {
                method: 'POST',
                body: formData
            })
            .then(response => response.json())
            .then(res => {
                if (res.status === 'success') {
                    document.getElementById('strukNomor').innerText = res.data.nomor_antrian;
                    document.getElementById('strukLayanan').innerText = res.data.nama_layanan;
                    document.getElementById('strukNama').innerText = res.data.nama_pelanggan;
                    document.getElementById('strukWaktu').innerText = res.data.waktu;
                    document.getElementById('strukSisa').innerText = res.data.sisa_antrian;

                    document.getElementById('nama_pelanggan').value = '';
                    document.getElementById('no_hp').value = '';

                    modalTiket.show();
                    updateInfoKartuLayanan();
                } else {
                    alert('Gagal mengambil antrian: ' + res.message);
                }
            })
            .catch(err => {
                console.error(err);
                alert('Terjadi kesalahan koneksi ke server.');
            });
        }
    </script>
</body>
</html>
