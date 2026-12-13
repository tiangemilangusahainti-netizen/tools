const STORAGE_KEYS = {
  SESSION: "inv_gui_session_v1",
  ITEMS: "inv_gui_items_v1",
  LOGS: "inv_gui_logs_v1",
};

const DEMO_USER = {
  username: "admin",
  password: "admin123",
  role: "Administrator",
};

const INITIAL_ITEMS = [
  {
    id: crypto.randomUUID(),
    kode: "BRG-001",
    nama: "Kabel LAN Cat6 (Roll 305m)",
    kategori: "Jaringan",
    lokasi: "Gudang A - Rak 1",
    stok: 14,
    harga: 1350000,
    catatan: "Stok utama instalasi",
  },
  {
    id: crypto.randomUUID(),
    kode: "BRG-002",
    nama: "Switch Gigabit 8-Port",
    kategori: "Elektronik",
    lokasi: "Gudang A - Rak 3",
    stok: 4,
    harga: 325000,
    catatan: "Perlu restock minggu depan",
  },
  {
    id: crypto.randomUUID(),
    kode: "BRG-003",
    nama: "Kertas HVS A4 80gsm (Rim)",
    kategori: "ATK",
    lokasi: "Lemari Arsip 2",
    stok: 25,
    harga: 52000,
    catatan: "",
  },
];

let state = {
  session: null,
  items: [],
  logs: [],
};

// Elemen DOM
const loginView = document.getElementById("loginView");
const appView = document.getElementById("appView");
const loginForm = document.getElementById("loginForm");
const autofillDemo = document.getElementById("autofillDemo");
const currentUserLabel = document.getElementById("currentUserLabel");
const btnLogout = document.getElementById("btnLogout");
const btnExportCsv = document.getElementById("btnExportCsv");
const btnResetDemo = document.getElementById("btnResetDemo");

const itemForm = document.getElementById("itemForm");
const formTitle = document.getElementById("formTitle");
const btnCancelEdit = document.getElementById("btnCancelEdit");
const editIdInput = document.getElementById("editId");

const searchInput = document.getElementById("searchInput");
const filterKategori = document.getElementById("filterKategori");
const filterStatus = document.getElementById("filterStatus");
const inventoryTbody = document.getElementById("inventoryTbody");
const activityLogList = document.getElementById("activityLogList");
const btnClearLogs = document.getElementById("btnClearLogs");
const toastEl = document.getElementById("toast");

const formatRupiah = (num) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(num) || 0);

const showToast = (message) => {
  toastEl.textContent = message;
  toastEl.classList.remove("hidden");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toastEl.classList.add("hidden"), 2500);
};

const addLog = (text) => {
  const time = new Date().toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });
  state.logs.unshift(`[${time}] ${text}`);
  state.logs = state.logs.slice(0, 20);
  localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(state.logs));
  renderLogs();
};

const saveItems = () => {
  localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify(state.items));
};

const loadData = () => {
  const savedSession = localStorage.getItem(STORAGE_KEYS.SESSION);
  const savedItems = localStorage.getItem(STORAGE_KEYS.ITEMS);
  const savedLogs = localStorage.getItem(STORAGE_KEYS.LOGS);

  state.session = savedSession ? JSON.parse(savedSession) : null;
  state.items = savedItems ? JSON.parse(savedItems) : structuredClone(INITIAL_ITEMS);
  state.logs = savedLogs ? JSON.parse(savedLogs) : ["Sistem inventaris siap digunakan."];

  if (!savedItems) saveItems();
};

const syncAuthView = () => {
  if (state.session) {
    loginView.classList.add("hidden");
    appView.classList.remove("hidden");
    currentUserLabel.textContent = `Login sebagai: ${state.session.username} (${state.session.role})`;
    renderAll();
  } else {
    appView.classList.add("hidden");
    loginView.classList.remove("hidden");
  }
};

// LOGIN & LOGOUT
autofillDemo.addEventListener("click", () => {
  document.getElementById("username").value = DEMO_USER.username;
  document.getElementById("password").value = DEMO_USER.password;
});

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const u = document.getElementById("username").value.trim();
  const p = document.getElementById("password").value;

  if (u === DEMO_USER.username && p === DEMO_USER.password) {
    state.session = { username: u, role: DEMO_USER.role, loginAt: Date.now() };
    localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(state.session));
    loginForm.reset();
    syncAuthView();
    showToast("Berhasil masuk ke sistem.");
  } else {
    showToast("Username atau password salah. Gunakan akun demo.");
  }
});

btnLogout.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEYS.SESSION);
  state.session = null;
  resetForm();
  syncAuthView();
  showToast("Anda telah keluar.");
});

// CRUD BARANG
const resetForm = () => {
  itemForm.reset();
  editIdInput.value = "";
  formTitle.textContent = "Tambah Barang Baru";
  btnCancelEdit.classList.add("hidden");
};

btnCancelEdit.addEventListener("click", resetForm);

itemForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const payload = {
    kode: document.getElementById("kodeBarang").value.trim().toUpperCase(),
    nama: document.getElementById("namaBarang").value.trim(),
    kategori: document.getElementById("kategori").value.trim(),
    lokasi: document.getElementById("lokasi").value.trim() || "-",
    stok: Math.max(0, parseInt(document.getElementById("stok").value, 10) || 0),
    harga: Math.max(0, parseFloat(document.getElementById("harga").value) || 0),
    catatan: document.getElementById("catatan").value.trim(),
  };

  const editingId = editIdInput.value;

  if (editingId) {
    const idx = state.items.findIndex((item) => item.id === editingId);
    if (idx !== -1) {
      state.items[idx] = { ...state.items[idx], ...payload };
      saveItems();
      addLog(`Mengubah barang ${payload.kode} — ${payload.nama}`);
      showToast("Data barang diperbarui.");
    }
    resetForm();
  } else {
    const duplicate = state.items.some(
      (item) => item.kode.toLowerCase() === payload.kode.toLowerCase()
    );
    if (duplicate) {
      showToast(`Kode barang ${payload.kode} sudah digunakan.`);
      return;
    }

    state.items.unshift({ id: crypto.randomUUID(), ...payload });
    saveItems();
    addLog(`Menambah barang baru ${payload.kode} (${payload.stok} unit)`);
    showToast("Barang berhasil ditambahkan.");
    resetForm();
  }

  renderAll();
});

window.startEditItem = (id) => {
  const target = state.items.find((item) => item.id === id);
  if (!target) return;

  editIdInput.value = target.id;
  document.getElementById("kodeBarang").value = target.kode;
  document.getElementById("namaBarang").value = target.nama;
  document.getElementById("kategori").value = target.kategori;
  document.getElementById("lokasi").value = target.lokasi === "-" ? "" : target.lokasi;
  document.getElementById("stok").value = target.stok;
  document.getElementById("harga").value = target.harga;
  document.getElementById("catatan").value = target.catatan || "";

  formTitle.textContent = `Edit Barang: ${target.kode}`;
  btnCancelEdit.classList.remove("hidden");
  itemForm.scrollIntoView({ behavior: "smooth", block: "center" });
};

window.adjustStock = (id, delta) => {
  const target = state.items.find((item) => item.id === id);
  if (!target) return;

  const nextStok = target.stok + delta;
  if (nextStok < 0) {
    showToast("Stok tidak boleh kurang dari 0.");
    return;
  }

  target.stok = nextStok;
  saveItems();
  const sign = delta > 0 ? `+${delta}` : `${delta}`;
  addLog(`Mutasi stok ${target.kode} (${sign}) -> sisa ${target.stok}`);
  renderAll();
};

window.deleteItem = (id) => {
  const target = state.items.find((item) => item.id === id);
  if (!target) return;
  if (!confirm(`Hapus barang "${target.nama}" (${target.kode})?`)) return;

  state.items = state.items.filter((item) => item.id !== id);
  if (editIdInput.value === id) resetForm();
  saveItems();
  addLog(`Menghapus barang ${target.kode} — ${target.nama}`);
  showToast("Barang dihapus.");
  renderAll();
};

// RENDER
const renderStats = () => {
  const totalItems = state.items.length;
  const totalQty = state.items.reduce((acc, i) => acc + Number(i.stok || 0), 0);
  const lowStock = state.items.filter((i) => Number(i.stok) <= 5).length;
  const totalValue = state.items.reduce(
    (acc, i) => acc + Number(i.stok || 0) * Number(i.harga || 0),
    0
  );

  document.getElementById("statTotalItems").textContent = totalItems;
  document.getElementById("statTotalQty").textContent = totalQty;
  document.getElementById("statLowStock").textContent = lowStock;
  document.getElementById("statTotalValue").textContent = formatRupiah(totalValue);
};

const renderCategoryFilter = () => {
  const current = filterKategori.value;
  const categories = [...new Set(state.items.map((i) => i.kategori).filter(Boolean))].sort();

  filterKategori.innerHTML = `<option value="">Semua Kategori</option>`;
  for (const cat of categories) {
    const opt = document.createElement("option");
    opt.value = cat;
    opt.textContent = cat;
    if (cat === current) opt.selected = true;
    filterKategori.appendChild(opt);
  }
};

const getStatusBadge = (stok) => {
  if (stok <= 0) return `<span class="badge badge-empty">Habis</span>`;
  if (stok <= 5) return `<span class="badge badge-low">Menipis</span>`;
  return `<span class="badge badge-ok">Aman</span>`;
};

const escapeHtml = (str) =>
  String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const renderTable = () => {
  const q = searchInput.value.trim().toLowerCase();
  const cat = filterKategori.value;
  const status = filterStatus.value;

  const filtered = state.items.filter((item) => {
    const matchText =
      !q ||
      item.kode.toLowerCase().includes(q) ||
      item.nama.toLowerCase().includes(q) ||
      item.lokasi.toLowerCase().includes(q);
    const matchCat = !cat || item.kategori === cat;
    const matchStatus =
      status === "all" ||
      (status === "low" && item.stok <= 5) ||
      (status === "empty" && item.stok === 0);
    return matchText && matchCat && matchStatus;
  });

  if (filtered.length === 0) {
    inventoryTbody.innerHTML = `
      <tr>
        <td colspan="9" class="center muted" style="padding: 24px;">
          Tidak ada data barang yang sesuai dengan filter.
        </td>
      </tr>`;
    return;
  }

  inventoryTbody.innerHTML = filtered
    .map((item) => {
      const subtotal = item.stok * item.harga;
      return `
        <tr>
          <td><strong>${escapeHtml(item.kode)}</strong></td>
          <td>
            <div>${escapeHtml(item.nama)}</div>
            ${item.catatan ? `<small class="muted">${escapeHtml(item.catatan)}</small>` : ""}
          </td>
          <td>${escapeHtml(item.kategori)}</td>
          <td>${escapeHtml(item.lokasi)}</td>
          <td class="num">${item.stok}</td>
          <td class="num">${formatRupiah(item.harga)}</td>
          <td class="num">${formatRupiah(subtotal)}</td>
          <td>${getStatusBadge(item.stok)}</td>
          <td class="center">
            <div class="action-group">
              <button type="button" class="btn btn-ghost btn-sm" title="Stok Masuk +1" onclick="adjustStock('${item.id}', 1)">+1</button>
              <button type="button" class="btn btn-ghost btn-sm" title="Stok Keluar -1" onclick="adjustStock('${item.id}', -1)">-1</button>
              <button type="button" class="btn btn-secondary btn-sm" onclick="startEditItem('${item.id}')">Edit</button>
              <button type="button" class="btn btn-danger btn-sm" onclick="deleteItem('${item.id}')">Hapus</button>
            </div>
          </td>
        </tr>`;
    })
    .join("");
};

const renderLogs = () => {
  if (!state.logs.length) {
    activityLogList.innerHTML = `<li class="muted">Belum ada aktivitas tercatat.</li>`;
    return;
  }
  activityLogList.innerHTML = state.logs.map((entry) => `<li>${escapeHtml(entry)}</li>`).join("");
};

const renderAll = () => {
  renderStats();
  renderCategoryFilter();
  renderTable();
  renderLogs();
};

// EXPORT & RESET
btnExportCsv.addEventListener("click", () => {
  if (!state.items.length) {
    showToast("Tidak ada data untuk diexport.");
    return;
  }
  const headers = ["Kode", "Nama Barang", "Kategori", "Lokasi", "Stok", "Harga", "Subtotal", "Catatan"];
  const rows = state.items.map((i) => [
    i.kode,
    i.nama,
    i.kategori,
    i.lokasi,
    i.stok,
    i.harga,
    i.stok * i.harga,
    i.catatan || "",
  ]);

  const csvContent =
    "\uFEFF" +
    [headers, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(","))
      .join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `inventaris-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  showToast("File CSV berhasil diunduh.");
});

btnResetDemo.addEventListener("click", () => {
  if (!confirm("Kembalikan data inventaris ke data awal demo?")) return;
  state.items = structuredClone(INITIAL_ITEMS);
  saveItems();
  resetForm();
  addLog("Data inventaris direset ke data awal demo.");
  renderAll();
  showToast("Data demo dipulihkan.");
});

btnClearLogs.addEventListener("click", () => {
  state.logs = [];
  localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(state.logs));
  renderLogs();
});

searchInput.addEventListener("input", renderTable);
filterKategori.addEventListener("change", renderTable);
filterStatus.addEventListener("change", renderTable);

// INISIALISASI
loadData();
syncAuthView();
