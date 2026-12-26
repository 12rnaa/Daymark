import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
const sb = SUPABASE_URL && SUPABASE_KEY ? createClient(SUPABASE_URL, SUPABASE_KEY) : null;

(function () {
  'use strict';

  /* ---------- Konstanta ---------- */
  var MODULES = [
    { id: 'beranda',     label: 'Dashboard',            color: 'var(--butter)',   phase: 0 },
    { id: 'tugas',       label: 'Tasks',              color: 'var(--mint)',     phase: 2 },
    { id: 'kalender',    label: 'Calendar',           color: 'var(--blue)',     phase: 2 },
    { id: 'mendatang', label: 'Upcoming Agenda', color: 'var(--mint)', phase: 0 },
    { id: 'keuangan',    label: 'Finance',           color: 'var(--soft-red)', phase: 3 },
    { id: 'akademik',    label: 'Academic',           color: 'var(--lav)',      phase: 3 },
    { id: 'kerja', label: 'Part-time Shift', color: 'var(--butter)', phase: 0 },
    { id: 'hima',        label: 'HIMA',               color: 'var(--soft-red)', phase: 4 },
    { id: 'sekretariat', label: 'Secretariat',        color: 'var(--blue)',     phase: 4 },
    { id: 'notulen',     label: 'Meeting Notes',  color: 'var(--butter)',   phase: 4 },
    { id: 'kontak',      label: 'Contacts',             color: 'var(--mint)',     phase: 4 },
    { id: 'bisnis',      label: 'Business',             color: 'var(--lav)',      phase: 5 },
    { id: 'sewabot',     label: 'Bot Rental',           color: 'var(--blue)',     phase: 5 },
    { id: 'tujuan',      label: 'Goals & Habits', color: 'var(--soft-red)', phase: 3 },
    { id: 'pengaturan',  label: 'Settings',         color: 'var(--butter)',   phase: 0 }
  ];
  var CATEGORIES = { kuliah: 'Academic', hima: 'HIMA', bisnis: 'Business', pribadi: 'Personal' };
  var PRIORITIES = { tinggi: 'High', sedang: 'Medium', rendah: 'Low' };
  var PRI_ORDER = { tinggi: 0, sedang: 1, rendah: 2 };
  var TX_CAT = { kuliah: 'Academic', pribadi: 'Personal', hima: 'HIMA', bisnis: 'Business', lainnya: 'Other' };
  var GRADE_POINTS = { A: 4, AB: 3.5, B: 3, BC: 2.5, C: 2, D: 1, E: 0 };
  var PROG_STATUS = { rencana: 'Planned', berjalan: 'In progress', selesai: 'Done' };
  var LETTER_TYPE = { masuk: 'Incoming letter', keluar: 'Outgoing letter' };
  var NOTE_TYPE = { notulen: 'Meeting minutes', catatan: 'Note' };
  var PROJ_STATUS = { baru: 'New', dikerjakan: 'In progress', selesai: 'Done' };
  var BIZ_TABS = { proyek: 'Projects', klien: 'Clients', pembayaran: 'Payments', laporan: 'Report' };
  var STORE_KEY = 'daymark-data-v1';

  // kode singkat untuk tiap koleksi data
  var COL = {
    t: 'tasks', e: 'events', x: 'transactions', c: 'courses', g: 'goals', h: 'habits',
    p: 'programs', s: 'letters', n: 'notes', k: 'contacts',
    l: 'clients', j: 'projects', y: 'payments', r: 'rentals',
    w: 'shifts', v: 'classes'
  };
  var FORM_OF = {
    t: 'taskForm', x: 'txForm', c: 'courseForm', g: 'goalForm', p: 'programForm', s: 'letterForm', n: 'noteForm', k: 'contactForm',
    l: 'clientForm', j: 'projectForm', y: 'paymentForm', r: 'rentalForm', e: 'eventForm', w: 'shiftForm', v: 'classForm'
  };
  var EDITABLE = { t: 1, x: 1, c: 1, g: 1, p: 1, s: 1, n: 1, k: 1, l: 1, j: 1, y: 1, r: 1, e: 1, w: 1, v: 1 };
  var ADD_MSG = {
    t: 'Tugas added.', e: 'Agenda added.', x: 'Transaksi recorded.', c: 'Mata kuliah added.',
    g: 'Tujuan added.', h: 'Kebiasaan added.', p: 'Work programs added.', s: 'Surat recorded.',
    n: 'Catatan saved.', k: 'Kontak added.', l: 'Klien added.', j: 'Proyek added.',
    y: 'Pembayaran recorded.', r: 'Sewa bot added.'
  };
  var DEL_MSG = {
    t: 'Tugas deleted.', e: 'Agenda deleted.', x: 'Transaksi deleted.', c: 'Mata kuliah deleted.',
    g: 'Tujuan deleted.', h: 'Kebiasaan deleted.', p: 'Work programs deleted.', s: 'Surat deleted.',
    n: 'Catatan deleted.', k: 'Kontak deleted.', l: 'Klien deleted.', j: 'Proyek deleted.',
    y: 'Pembayaran deleted.', r: 'Sewa bot deleted.'
  };
  var DEL_ASK = {
    t: 'Delete this task?', e: 'Delete this agenda?', x: 'Delete this transaction?', c: 'Delete this course?',
    g: 'Delete this goal?', h: 'Delete this habit?', p: 'Delete this program?', s: 'Delete this letter?',
    n: 'Delete this note?', k: 'Delete this contact?', l: 'Delete this client?', j: 'Delete this project?',
    y: 'Delete this payment?', r: 'Delete this rental?'
  };

  ADD_MSG.w = 'Shift added.'; ADD_MSG.v = 'Class added.';
  DEL_MSG.w = 'Shift deleted.'; DEL_MSG.v = 'Class deleted.';
  DEL_ASK.w = 'Delete this shift?'; DEL_ASK.v = 'Delete this class?';

  var CAL_ICON = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>';
  function dateTag(str) { return '<span class="date-pill">' + CAL_ICON + fmtShort(str) + '</span>'; }

  /* ---------- Utilitas ---------- */
  var $ = function (s) { return document.querySelector(s); };
  var content = $('#content');
  var sheetBackdrop = $('#sheetBackdrop');
  var moreBtn = $('#moreBtn');
  var sysDark = matchMedia('(prefers-color-scheme: dark)');

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
  function fmtKey(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function todayStr() {
    return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Makassar', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  }
  function parseDay(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function addDays(s, n) { var d = parseDay(s); d.setDate(d.getDate() + n); return fmtKey(d); }
  function addMonths(s, n) {
    var d = parseDay(s);
    var day = d.getDate();
    d.setDate(1);
    d.setMonth(d.getMonth() + n);
    var max = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    d.setDate(Math.min(day, max));
    return fmtKey(d);
  }
  function diffDays(from, to) { return Math.round((parseDay(to) - parseDay(from)) / 86400000); }
  function fmtLong(s) { return new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(parseDay(s)); }
  function fmtShort(s) { return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }).format(parseDay(s)); }
  function fmtRp(n) { return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n); }
  function parseRp(raw) {
    var s = String(raw).replace(/[.\s]/g, '');
    return /^\d+$/.test(s) ? Number(s) : NaN;
  }
  function byTime(a, b) { return (a.time || '99:99') < (b.time || '99:99') ? -1 : 1; }
  function isDate(s) { return /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(parseDay(s).getTime()); }

  var data = { locked: false };
  Object.keys(COL).forEach(function (k) { data[COL[k]] = []; });

  /* ---------- Penyimpanan (Supabase) ---------- */
  var COLLECTIONS = Object.keys(COL).map(function (k) { return COL[k]; });
  var session = null;
  var loaded = false;
  var loadError = false;
  var listening = false;
  var snapshot = {};                 // koleksi -> { id: json } yang terakhir tersimpan di server
  var sync = { at: null };
  var saveChain = Promise.resolve(false);

  function viewLoading() {
    return '<header class="page-head"><h1>Loading data</h1><p class="muted">Mengambil data dari server…</p></header>';
  }
  function viewLoadError() {
    return '<header class="page-head"><h1>Data failed to load</h1><p class="muted">Periksa koneksi internet, lalu coba lagi.</p></header>' +
      '<section class="grid"><article class="card card--red"><div class="form-actions">' +
      '<button class="btn" type="button" data-action="retry">Retry</button></div></article></section>';
  }
  function viewLogin() {
    return '<header class="page-head"><h1>Log in</h1><p class="muted">Log in to open DAYMARK.</p></header>' +
      '<section class="grid"><article class="card card--lift"><form id="loginForm" class="form-grid" novalidate>' +
      '<label class="field"><span>Email</span><input class="input" type="email" name="email" autocomplete="email"></label>' +
      '<label class="field"><span>Password</span><input class="input" type="password" name="password" autocomplete="current-password"></label>' +
      '<p class="form-error" role="alert"></p>' +
      '<div class="form-actions"><button class="btn" type="submit">Log in</button></div>' +
      '</form></article></section>';
  }

  async function loadRemote() {
    var rows = [];
    var from = 0;
    var PAGE = 1000;
    for (;;) {
      var res = await sb.from('records').select('collection,id,data').order('collection').order('id').range(from, from + PAGE - 1);
      if (res.error) throw res.error;
      rows = rows.concat(res.data);
      if (res.data.length < PAGE) break;
      from += PAGE;
    }
    COLLECTIONS.forEach(function (c) { data[c] = []; });
    rows.forEach(function (r) { if (data[r.collection]) data[r.collection].push(r.data); });
    COLLECTIONS.forEach(function (c) {
      data[c].sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); });
    });
    snapshot = {};
    COLLECTIONS.forEach(function (c) {
      snapshot[c] = {};
      data[c].forEach(function (rec) { snapshot[c][rec.id] = JSON.stringify(rec); });
    });
    sync.at = new Date();
  }

  // Hanya mengirim yang berubah sejak sinkronisasi terakhir.
  async function doPersist() {
    if (!session) return false;
    var upserts = [];
    var deletes = {};
    var next = {};
    COLLECTIONS.forEach(function (c) {
      var prev = snapshot[c] || {};
      var cur = {};
      data[c].forEach(function (rec) {
        var json = JSON.stringify(rec);
        cur[rec.id] = json;
        if (prev[rec.id] !== json) {
          upserts.push({ user_id: session.user.id, collection: c, id: rec.id, data: rec, updated_at: new Date().toISOString() });
        }
      });
      var gone = Object.keys(prev).filter(function (id) { return !(id in cur); });
      if (gone.length) deletes[c] = gone;
      next[c] = cur;
    });
    for (var i = 0; i < upserts.length; i += 500) {
      var up = await sb.from('records').upsert(upserts.slice(i, i + 500), { onConflict: 'user_id,collection,id' });
      if (up.error) { notify('Gagal menyimpan ke server: ' + up.error.message, 'error'); return false; }
    }
    var cols = Object.keys(deletes);
    for (var j = 0; j < cols.length; j++) {
      var del = await sb.from('records').delete().eq('collection', cols[j]).in('id', deletes[cols[j]]);
      if (del.error) { notify('Gagal menghapus di server: ' + del.error.message, 'error'); return false; }
    }
    snapshot = next;
    sync.at = new Date();
    return true;
  }

  async function persistSafe() {
    try { return await doPersist(); }
    catch (e) { notify('Koneksi ke server gagal. Perubahan belum tersimpan, coba lagi.', 'error'); return false; }
  }
  // Antrean: penyimpanan berjalan satu per satu agar tidak saling tabrak.
  function persist() {
    saveChain = saveChain.then(persistSafe);
    return saveChain;
  }

  function legacyLocal() {
    try {
      var raw = localStorage.getItem('daymark-data-v1');
      if (!raw) return null;
      var d = JSON.parse(raw);
      var has = COLLECTIONS.some(function (c) { return Array.isArray(d[c]) && d[c].length > 0; });
      return has ? d : null;
    } catch (e) { return null; }
  }

  async function maybeMigrate() {
    var total = COLLECTIONS.reduce(function (s, c) { return s + data[c].length; }, 0);
    var legacy = legacyLocal();
    if (total > 0 || !legacy) return;
    if (!window.confirm('Ada data dari browser ini yang belum ada di akun. Pindahkan sekarang?')) return;
    COLLECTIONS.forEach(function (c) { data[c] = Array.isArray(legacy[c]) ? legacy[c] : []; });
    if (await persist()) notify('Data dari browser berhasil dipindahkan ke akun.');
  }

  async function boot() {
    if (!sb) {
      content.innerHTML = '<div class="empty" style="margin:24px"><p>Konfigurasi Supabase belum diisi. Isi VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY (lihat README), lalu muat ulang.</p></div>';
      return;
    }
    if (!listening) {
      listening = true;
      sb.auth.onAuthStateChange(function (event) {
        if (event === 'SIGNED_OUT') {
          session = null; loaded = false; loadError = false; snapshot = {};
          COLLECTIONS.forEach(function (c) { data[c] = []; });
          route();
        }
      });
    }
    var res = await sb.auth.getSession();
    session = res.data.session;
    loaded = false;
    loadError = false;
    if (session) {
      try {
        await loadRemote();
        loaded = true;
        await maybeMigrate();
      } catch (e) {
        loadError = true;
        notify('Gagal memuat data: ' + (e.message || 'periksa koneksi'), 'error');
      }
    }
    route();
  }

  async function submitLogin(f) {
    var email = f.email.value.trim();
    var password = f.password.value;
    var errs = [];
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.push('Email tidak valid.');
    if (!password) errs.push('Password wajib diisi.');
    if (!sb) errs.push('Konfigurasi Supabase belum diisi.');
    if (!showErrors('loginForm', errs)) return;
    var res = await sb.auth.signInWithPassword({ email: email, password: password });
    if (res.error) { showErrors('loginForm', ['Email atau kata sandi salah.']); return; }
    await boot();
  }

  async function logout() {
    var res = await sb.auth.signOut();
    if (res.error) notify('Gagal keluar: ' + res.error.message, 'error');
  }

  function syncStatusHTML() {
    var status = sync.at ? 'Last synced: ' + fmtStamp(sync.at.toISOString()) + '.' : 'Not synced in this session yet.';
    return '<p>' + status + '</p>' +
      '<p class="muted" style="font-size:14px;margin-top:8px">Data disimpan di akun kamu. Untuk melihat perubahan dari perangkat lain, muat ulang halaman.</p>' +
      '<p style="margin-top:12px;font-size:14px">Logged in as <strong>' + esc(session ? session.user.email : '-') + '</strong>.</p>' +
      '<div class="form-actions" style="margin-top:14px"><button class="btn btn--ghost" type="button" data-action="logout">Log out</button></div>';
  }

  /* ---------- Notifikasi ---------- */
  function notify(msg, type) {
    var el = document.createElement('div');
    el.className = 'toast' + (type === 'error' ? ' toast--error' : '');
    el.textContent = msg;
    $('#toasts').appendChild(el);
    setTimeout(function () {
      el.classList.add('out');
      setTimeout(function () { el.remove(); }, 260);
    }, 2800);
  }

  /* ---------- Operasi data generik ---------- */
  // Tambah atau ubah satu catatan. Sukses hanya ditampilkan bila penyimpanan berhasil.
  async function commit(kind, rec) {
    var key = COL[kind];
    var backup = data[key].slice();
    var editing = ui.edit && ui.edit.kind === kind;
    if (editing) {
      var eid = ui.edit.id;
      data[key] = data[key].map(function (x) { return x.id === eid ? Object.assign({}, x, rec) : x; });
    } else {
      data[key].unshift(Object.assign({ id: uid(), createdAt: Date.now(), done: false }, rec));
    }
    if (!(await persist())) { data[key] = backup; return false; }
    ui.edit = null;
    render();
    notify(editing ? 'Perubahan saved.' : ADD_MSG[kind]);
    return true;
  }

  // Alasan data tidak boleh dihapus karena masih dipakai data lain
  function blockReason(kind, id) {
    if (kind === 'l') {
      var used = data.projects.some(function (p) { return p.clientId === id; }) ||
        data.rentals.some(function (r) { return r.clientId === id; });
      if (used) return 'Klien ini masih dipakai proyek atau sewa bot. Ubah atau hapus datanya dulu.';
    }
    if (kind === 'j' && data.payments.some(function (y) { return y.projectId === id; })) {
      return 'Proyek ini sudah punya pembayaran. Hapus pembayarannya dulu.';
    }
    return null;
  }

  async function removeItem(kind, id) {
    var why = blockReason(kind, id);
    ui.confirm = null;
    if (why) { render(); notify(why, 'error'); return; }
    var key = COL[kind];
    var backup = data[key].slice();
    data[key] = data[key].filter(function (x) { return x.id !== id; });
    if (!(await persist())) { data[key] = backup; render(); return; }
    render();
    notify(DEL_MSG[kind]);
  }

  function showErrors(formId, errs) {
    var box = document.querySelector('#' + formId + ' .form-error');
    if (box) box.textContent = errs.join(' ');
    return errs.length === 0;
  }

  function tasksOn(key) { return data.tasks.filter(function (t) { return t.deadline === key; }); }
  function eventsOn(key) {
    return data.events.filter(function (e) { return e.date <= key && key <= (e.endDate || e.date); })
      .sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : byTime(a, b); });
  }
  function filteredTasks() {
    var f = ui.filter;
    return data.tasks.filter(function (t) {
      if (f.status === 'aktif' && t.done) return false;
      if (f.status === 'selesai' && !t.done) return false;
      if (f.kategori !== 'semua' && t.category !== f.kategori) return false;
      return true;
    }).sort(function (a, b) {
      if (f.urut === 'prioritas') {
        var d = PRI_ORDER[a.priority] - PRI_ORDER[b.priority];
        if (d) return d;
      }
      var da = a.deadline || '9999-12-31', db = b.deadline || '9999-12-31';
      if (da !== db) return da < db ? -1 : 1;
      return (b.createdAt || 0) - (a.createdAt || 0);
    });
  }
  function streak(h) {
    var set = new Set(h.dates || []);
    var d = todayStr();
    if (!set.has(d)) d = addDays(d, -1);
    var n = 0;
    while (set.has(d)) { n++; d = addDays(d, -1); }
    return n;
  }
  function ipk() {
    var graded = data.courses.filter(function (c) { return GRADE_POINTS[c.nilai] !== undefined; });
    var sks = graded.reduce(function (s, c) { return s + c.sks; }, 0);
    if (!sks) return null;
    var pts = graded.reduce(function (s, c) { return s + GRADE_POINTS[c.nilai] * c.sks; }, 0);
    return pts / sks;
  }
  function fmtIpk(x) { return x.toFixed(2).replace('.', ','); }

  /* ---------- Bisnis helpers ---------- */
  function paidFor(projectId, exceptId) {
    return data.payments.filter(function (y) { return y.projectId === projectId && y.id !== exceptId; })
      .reduce(function (s, y) { return s + y.amount; }, 0);
  }
  function clientName(id) {
    if (!id) return 'No client';
    var c = data.clients.filter(function (x) { return x.id === id; })[0];
    return c ? c.name : 'Client not found';
  }
  function projectName(id) {
    var p = data.projects.filter(function (x) { return x.id === id; })[0];
    return p ? p.name : 'Project not found';
  }
  function rentalState(r) {
    var end = addMonths(r.start, r.months);
    var left = diffDays(todayStr(), end);
    var state = left < 0 ? 'berakhir' : left <= 7 ? 'segera' : 'aktif';
    return { end: end, left: left, state: state };
  }
  function rentalChip(st) {
    if (st.state === 'berakhir') return '<span class="chip st-berakhir">Expired ' + fmtShort(st.end) + '</span>';
    var label = st.state === 'segera' ? 'Expiring soon' : 'Aktif';
    return '<span class="chip st-' + st.state + '">' + label + ', sisa ' + st.left + ' days</span>';
  }

  /* ---------- State UI ---------- */
  var ui = {
    edit: null,               // { kind, id } — catatan yang sedang diubah
    confirm: null,            // 'kind:id' — konfirmasi hapus yang sedang terbuka
    filter: { status: 'aktif', kategori: 'semua', urut: 'tenggat' },
    selected: todayStr(),
    month: todayStr().slice(0, 8) + '01',
    finMonth: todayStr().slice(0, 7),
    letterType: 'semua',
    noteType: 'semua',
    bizTab: 'proyek',
    importState: null,
    importMode: 'gabung',
    calView: 'ringkas',
    upFilter: 'open'
  };

  /* ---------- Tema ---------- */
  var SUN = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>';
  var MOON = '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>';

  function getPref() {
    try { return localStorage.getItem('daymark-theme') || 'system'; } catch (e) { return 'system'; }
  }
  function applyTheme() {
    var pref = getPref();
    var dark = pref === 'dark' || (pref === 'system' && sysDark.matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    $('#themeIcon').innerHTML = dark ? MOON : SUN;
    document.querySelectorAll('input[name="theme"]').forEach(function (r) { r.checked = r.value === pref; });
  }
  function setPref(p) {
    try { localStorage.setItem('daymark-theme', p); } catch (e) {}
    applyTheme();
    var s = document.getElementById('themeStatus');
    if (s) s.textContent = 'Theme set to ' + ({ light: 'light', dark: 'dark', system: 'follow system' })[p] + '.';
  }
  sysDark.addEventListener('change', applyTheme);
  $('#themeBtn').addEventListener('click', function () {
    setPref(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
  });

  /* ---------- Menu ---------- */
  function menuItem(m) {
    return '<li><a href="#' + m.id + '" data-nav="' + m.id + '"><span class="swatch" style="--c:' + m.color + '">' +
      m.label.slice(0, 2) + '</span><span class="label">' + m.label + '</span></a></li>';
  }
  $('#menuDesktop').innerHTML = MODULES.map(menuItem).join('');
  $('#menuSheet').innerHTML = MODULES.map(menuItem).join('');

  /* ---------- Komponen bersama ---------- */
  function opts(obj, cur) {
    return Object.keys(obj).map(function (k) {
      return '<option value="' + k + '"' + (k === cur ? ' selected' : '') + '>' + obj[k] + '</option>';
    }).join('');
  }
  function clientOpts(cur) {
    return '<option value="">No client</option>' + data.clients.map(function (c) {
      return '<option value="' + c.id + '"' + (c.id === cur ? ' selected' : '') + '>' + esc(c.name) + '</option>';
    }).join('');
  }
  function confirmRow(kind, id) {
    return '<div class="confirm" role="group" aria-label="Konfirmasi hapus"><span>' + DEL_ASK[kind] + '</span>' +
      '<button class="btn btn--sm" type="button" data-action="del-yes" data-kind="' + kind + '" data-id="' + id + '">Yes, delete</button>' +
      '<button class="btn btn--sm btn--ghost" type="button" data-action="del-no">Cancel</button></div>';
  }
  function rowActions(kind, id) {
    if (ui.confirm === kind + ':' + id) return confirmRow(kind, id);
    var edit = EDITABLE[kind]
      ? '<button class="btn btn--sm btn--ghost" type="button" data-action="edit" data-kind="' + kind + '" data-id="' + id + '">' + (kind === 'e' ? 'Reschedule' : 'Edit') + '</button>' : '';
    return edit + '<button class="btn btn--sm btn--ghost" type="button" data-action="del-ask" data-kind="' + kind + '" data-id="' + id + '">Delete</button>';
  }
  function formHead(kind, title) {
    return (ui.edit && ui.edit.kind === kind ? 'Edit ' : 'Add ') + title;
  }
  function formButtons(kind, addLabel, editLabel) {
    var editing = ui.edit && ui.edit.kind === kind;
    return '<div class="form-actions"><button class="btn" type="submit">' + (editing ? editLabel : addLabel) + '</button>' +
      (editing ? '<button class="btn btn--ghost" type="button" data-action="cancel-edit">Cancel</button>' : '') + '</div>';
  }
  function editingRec(kind) {
    if (!ui.edit || ui.edit.kind !== kind) return null;
    return data[COL[kind]].filter(function (x) { return x.id === ui.edit.id; })[0] || null;
  }
  function emptyBox(text) { return '<div class="empty"><p>' + text + '</p></div>'; }

  /* ---------- Tugas ---------- */
  function submitTask(f) {
    var title = f.title.value.trim();
    var deadline = f.deadline.value;
    var priority = f.priority.value;
    var category = f.category.value;
    var errs = [];
    if (!title) errs.push('Task title wajib diisi.');
    else if (title.length > 120) errs.push('Judul maksimal 120 karakter.');
    if (deadline && !isDate(deadline)) errs.push('Format tenggat tidak valid.');
    if (!PRIORITIES[priority]) errs.push('Pilih prioritas.');
    if (!CATEGORIES[category]) errs.push('Pilih kategori.');
    if (!showErrors('taskForm', errs)) return;
    commit('t', { title: title, deadline: deadline, priority: priority, category: category });
  }

  async function toggleDone(kind, id) {
    var key = COL[kind];
    var backup = data[key].slice();
    data[key] = data[key].map(function (x) { return x.id === id ? Object.assign({}, x, { done: !x.done }) : x; });
    if (!(await persist())) { data[key] = backup; render(); return; }
    render();
  }

  function doneBtn(kind, rec) {
    var d = !!rec.done;
    return '<button class="btn btn--sm ' + (d ? 'btn--on' : 'btn--ghost') + '" type="button" data-action="done-toggle" data-kind="' + kind +
      '" data-id="' + rec.id + '" aria-pressed="' + d + '">' + (d ? 'Undo' : 'Mark done') + '</button>';
  }

  async function toggleTask(id) {
    var backup = data.tasks.slice();
    data.tasks = data.tasks.map(function (t) { return t.id === id ? Object.assign({}, t, { done: !t.done }) : t; });
    if (!(await persist())) { data.tasks = backup; render(); return; }
    render();
  }

  function taskItem(t, today) {
    var late = !t.done && t.deadline && t.deadline < today;
    var chips =
      '<span class="chip k-' + t.category + '">' + CATEGORIES[t.category] + '</span>' +
      '<span class="chip p-' + t.priority + '">Priority ' + PRIORITIES[t.priority].toLowerCase() + '</span>' +
      (t.deadline
        ? '<span class="chip' + (late ? ' chip--late' : '') + '">' + (late ? 'Overdue: ' : 'Deadline: ') + dateTag(t.deadline) + '</span>'
        : '<span class="chip">No deadline</span>');
    return '<li class="item' + (t.done ? ' is-done' : '') + '">' +
      '<label class="check"><input type="checkbox" data-action="task-toggle" data-id="' + t.id + '"' + (t.done ? ' checked' : '') + '>' +
      '<span class="sr-only">Mark done: ' + esc(t.title) + '</span></label>' +
      '<div class="item-body"><p class="item-title">' + esc(t.title) + '</p><div class="chips">' + chips + '</div></div>' +
      '<div class="item-actions">' + doneBtn('t', t) + rowActions('t', t.id) + '</div></li>';
  }

  function viewTugas() {
    var today = todayStr();
    var active = data.tasks.filter(function (t) { return !t.done; }).length;
    var editing = editingRec('t');
    var v = editing || { title: '', deadline: '', priority: 'sedang', category: 'kuliah' };
    var f = ui.filter;
    var list = filteredTasks();
    var listHTML = !data.tasks.length
      ? emptyBox('Belum ada tugas. Isi formulir di samping untuk menambahkan tugas pertama.')
      : !list.length
        ? emptyBox('Tidak ada tugas yang cocok dengan filter ini.')
        : '<ul class="list">' + list.map(function (t) { return taskItem(t, today); }).join('') + '</ul>';

    return '<header class="page-head"><h1>Tasks</h1>' +
      '<p class="muted">' + (active ? 'Ada ' + active + ' tugas belum selesai.' : 'Tidak ada tugas yang belum selesai.') + '</p></header>' +
      '<section class="grid">' +
        '<article class="card card--lift"><h2>' + formHead('t', 'task') + '</h2>' +
          '<form id="taskForm" class="form-grid" novalidate>' +
            '<label class="field"><span>Task title</span><input class="input" name="title" maxlength="120" value="' + esc(v.title) + '" placeholder="Contoh: Kumpulkan laporan praktikum"></label>' +
            '<label class="field"><span>Deadline (optional)</span><input class="input" type="date" name="deadline" value="' + (v.deadline || '') + '"></label>' +
            '<label class="field"><span>Priority</span><select class="input" name="priority">' + opts(PRIORITIES, v.priority) + '</select></label>' +
            '<label class="field"><span>Category</span><select class="input" name="category">' + opts(CATEGORIES, v.category) + '</select></label>' +
            '<p class="form-error" role="alert"></p>' +
            formButtons('t', 'Save task', 'Save changes') +
          '</form></article>' +
        '<article class="card span-2"><h2>Task list</h2>' +
          '<div class="toolbar">' +
            '<label class="field"><span>Status</span><select class="input" data-filter="status">' +
              '<option value="aktif"' + (f.status === 'aktif' ? ' selected' : '') + '>Open</option>' +
              '<option value="selesai"' + (f.status === 'selesai' ? ' selected' : '') + '>Done</option>' +
              '<option value="semua"' + (f.status === 'semua' ? ' selected' : '') + '>All</option></select></label>' +
            '<label class="field"><span>Category</span><select class="input" data-filter="kategori">' +
              '<option value="semua">All</option>' + opts(CATEGORIES, f.kategori) + '</select></label>' +
            '<label class="field"><span>Sort</span><select class="input" data-filter="urut">' +
              '<option value="tenggat"' + (f.urut === 'tenggat' ? ' selected' : '') + '>Nearest deadline</option>' +
              '<option value="prioritas"' + (f.urut === 'prioritas' ? ' selected' : '') + '>Priority</option></select></label>' +
          '</div>' + listHTML +
        '</article>' +
      '</section>';
  }

  /* ---------- Kalender & agenda ---------- */
  function submitEvent(f) {
    var title = f.title.value.trim();
    var date = f.date.value;
    var endDate = f.endDate.value;
    var time = f.time.value;
    var errs = [];
    if (!title) errs.push('Judul agenda wajib diisi.');
    else if (title.length > 120) errs.push('Judul maksimal 120 karakter.');
    if (!isDate(date)) errs.push('Pilih tanggal mulai.');
    if (endDate && !isDate(endDate)) errs.push('Format tanggal selesai tidak valid.');
    else if (endDate && isDate(date) && endDate < date) errs.push('Tanggal selesai tidak boleh sebelum tanggal mulai.');
    if (time && !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) errs.push('Format jam tidak valid.');
    if (!showErrors('eventForm', errs)) return;
    commit('e', { title: title, date: date, endDate: endDate || date, time: time });
  }

  function rangeLabel(e) {
    var end = e.endDate || e.date;
    return end === e.date ? fmtShort(e.date) : fmtShort(e.date) + ' – ' + fmtShort(end);
  }
  function timeLabel(e) { return e.time ? 'At ' + e.time + ' WITA' : 'Time TBD'; }

  function eventItem(e) {
    return '<li class="item"><div class="item-body"><p class="item-title">' + esc(e.title) + '</p>' +
      '<div class="chips"><span class="chip chip--date">' + rangeLabel(e) + '</span>' +
      '<span class="chip chip--time">' + timeLabel(e) + '</span>' + (e.done ? '<span class="chip st-selesai">Done</span>' : '') + '</div></div>' +
      '<div class="item-actions">' + doneBtn('e', e) + rowActions('e', e.id) + '</div></li>';
  }

  function viewKalender() {
    var ev = editingRec('e') || {};
    var today = todayStr();
    var ms = parseDay(ui.month);
    var y = ms.getFullYear(), mo = ms.getMonth();
    var monthTitle = new Intl.DateTimeFormat('id-ID', { month: 'long', year: 'numeric' }).format(ms);
    var firstDow = (ms.getDay() + 6) % 7;
    var days = new Date(y, mo + 1, 0).getDate();
    var DOW = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    var head = DOW.map(function (x) { return '<span class="dow">' + x + '</span>'; }).join('');
    var full = ui.calView === 'full';

    var lead = '', cells = '';
    for (var i = 0; i < firstDow; i++) lead += full ? '<span class="cell cell--empty" aria-hidden="true"></span>' : '<span aria-hidden="true"></span>';
    for (var d = 1; d <= days; d++) {
      var key = fmtKey(new Date(y, mo, d));
      var evs = eventsOn(key), tks = tasksOn(key);
      var cls = (key === today ? ' is-today' : '') + (key === ui.selected ? ' is-sel' : '');
      if (full) {
        var items = evs.map(function (e) { return '<span class="cal-chip cal-chip--e" title="' + esc(e.title) + '">' + esc(e.title) + '</span>'; })
          .concat(tks.map(function (t) { return '<span class="cal-chip cal-chip--t" title="' + esc(t.title) + '">' + esc(t.title) + '</span>'; }));
        items = shiftsOn(key).map(function () { return '<span class="cal-chip cal-chip--s">Shift</span>'; })
          .concat(classesOn(key).map(function (c) { return '<span class="cal-chip cal-chip--c">' + esc(c.name) + '</span>'; }), items);
        var more = items.length > 3 ? '<span class="cal-more">+' + (items.length - 3) + ' more</span>' : '';
        cells += '<button type="button" class="cell' + cls + '" data-action="day-select" data-date="' + key + '"' +
          ' aria-label="' + fmtLong(key) + ', ' + evs.length + ' agenda, ' + tks.length + ' tasks">' +
          '<span class="cell-num">' + d + '</span>' + items.slice(0, 3).join('') + more + '</button>';
      } else {
        var dots = (tks.length ? '<i class="dot dot-t"></i>' : '') + (evs.length ? '<i class="dot dot-e"></i>' : '');
        cells += '<button type="button" class="day' + cls + '" data-action="day-select" data-date="' + key + '"' +
          (key === ui.selected ? ' aria-pressed="true"' : '') +
          ' aria-label="' + fmtLong(key) + ', ' + tks.length + ' tasks, ' + evs.length + ' agenda">' +
          '<span>' + d + '</span><span class="dots">' + dots + '</span></button>';
      }
    }

    var grid = full
      ? '<div class="cal-scroll"><div class="cal-grid cal-grid--full" role="group" aria-label="Month view">' + head + lead + cells + '</div></div>'
      : '<div class="cal-grid" role="group" aria-label="Month view">' + head + lead + cells + '</div>';

    var evs2 = eventsOn(ui.selected);
    var tks2 = tasksOn(ui.selected);
    var agendaBody;
    if (!evs2.length && !tks2.length) {
      agendaBody = emptyBox('Belum ada agenda atau deadline di tanggal ini.');
    } else {
      agendaBody = '';
      if (evs2.length) agendaBody += '<p class="section-label">Agenda</p><ul class="list">' + evs2.map(eventItem).join('') + '</ul>';
      if (tks2.length) {
        agendaBody += '<p class="section-label">Task deadlines</p><ul class="list">' + tks2.map(function (t) {
          return '<li class="item"><div class="item-body"><p class="item-title">' + esc(t.title) + '</p><div class="chips">' +
            '<span class="chip k-' + t.category + '">' + CATEGORIES[t.category] + '</span>' +
            '<span class="chip">' + (t.done ? 'Done' : 'Open') + '</span></div></div></li>';
        }).join('') + '</ul>';
      }
    }

    return '<header class="page-head"><h1>Calendar</h1>' +
      '<p class="muted">Agenda bisa punya rentang tanggal. Jam yang belum ditentukan ditandai Time TBD.</p></header>' +
      '<section class="grid">' +
        '<article class="card span-2">' +
          '<div class="cal-head"><div class="cal-nav">' +
            '<button class="btn btn--ghost btn--sm" type="button" data-action="cal-prev" aria-label="Previous month">‹</button>' +
            '<button class="btn btn--ghost btn--sm" type="button" data-action="cal-today">Today</button>' +
            '<button class="btn btn--ghost btn--sm" type="button" data-action="cal-next" aria-label="Next month">›</button></div>' +
            '<h2>' + monthTitle + '</h2></div>' +
          '<div class="tabs" role="group" aria-label="Calendar view">' +
            '<button class="tab" type="button" data-action="cal-view" data-view="ringkas" aria-pressed="' + (!full) + '">Simple</button>' +
            '<button class="tab" type="button" data-action="cal-view" data-view="full" aria-pressed="' + full + '">Full month</button>' +
          '</div>' +
          grid +
          (full ? '' : '<p class="muted" style="font-size:14px;margin-top:10px">Di layar kecil, gunakan panel agenda di bawah.</p>') +
        '</article>' +
        '<article class="card"><div class="agenda-head">' +
          '<button class="btn btn--ghost btn--sm" type="button" data-action="day-prev" aria-label="Previous day">‹</button>' +
          '<h2>' + fmtLong(ui.selected) + '</h2>' +
          '<button class="btn btn--ghost btn--sm" type="button" data-action="day-next" aria-label="Next day">›</button>' +
        '</div>' + agendaBody + '</article>' +
        '<article class="card card--lift"><h2>' + formHead('e', 'agenda') + '</h2>' +
          '<form id="eventForm" class="form-grid" novalidate>' +
            '<label class="field"><span>Title</span><input class="input" name="title" maxlength="120" value="' + esc(ev.title || '') + '" placeholder="Contoh: Open Recruitment"></label>' +
            '<label class="field"><span>Start date</span><input class="input" type="date" name="date" value="' + (ev.date || ui.selected) + '"></label>' +
            '<label class="field"><span>End date (optional)</span><input class="input" type="date" name="endDate" value="' + (ev.endDate && ev.endDate !== ev.date ? ev.endDate : '') + '"></label>' +
            '<label class="field"><span>Time (optional, kosongkan kalau TBD)</span><input class="input" type="time" name="time" value="' + esc(ev.time || '') + '"></label>' +
            '<p class="form-error" role="alert"></p>' +
            formButtons('e', 'Save agenda', 'Save reschedule') +
          '</form></article>' +
      '</section>';
  }

  /* ---------- Keuangan ---------- */
  function submitTx(f) {
    var type = f.type.value;
    var amount = parseRp(f.amount.value);
    var date = f.date.value;
    var category = f.category.value;
    var note = f.note.value.trim();
    var errs = [];
    if (type !== 'masuk' && type !== 'keluar') errs.push('Pilih jenis transaksi.');
    if (!(amount > 0) || amount > 1e12) errs.push('Nominal harus angka lebih dari nol (tanpa desimal).');
    if (!isDate(date)) errs.push('Pilih tanggal transaksi.');
    if (!TX_CAT[category]) errs.push('Pilih kategori.');
    if (note.length > 120) errs.push('Catatan maksimal 120 karakter.');
    if (!showErrors('txForm', errs)) return;
    commit('x', { type: type, amount: amount, date: date, category: category, note: note });
  }

  function viewKeuangan() {
    var month = ui.finMonth;
    var list = data.transactions.filter(function (x) { return x.date.slice(0, 7) === month; })
      .sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : (b.createdAt || 0) - (a.createdAt || 0); });
    var masuk = list.filter(function (x) { return x.type === 'masuk'; }).reduce(function (s, x) { return s + x.amount; }, 0);
    var keluar = list.filter(function (x) { return x.type === 'keluar'; }).reduce(function (s, x) { return s + x.amount; }, 0);
    var saldo = masuk - keluar;
    var label = new Intl.DateTimeFormat('id-ID', { month: 'long', year: 'numeric' }).format(parseDay(month + '-01'));
    var editing = editingRec('x');
    var v = editing ? Object.assign({}, editing, { amount: String(editing.amount) })
      : { type: 'keluar', amount: '', category: 'kuliah', date: todayStr(), note: '' };

    var listHTML = !list.length
      ? emptyBox('Belum ada transaksi di ' + label + '. Catat pemasukan atau pengeluaran di formulir.')
      : '<ul class="list">' + list.map(function (x) {
          var sign = x.type === 'masuk' ? '+ ' : '− ';
          return '<li class="item"><div class="item-body"><p class="item-title">' + esc(x.note || TX_CAT[x.category]) + '</p>' +
            '<div class="chips"><span class="chip t-' + x.type + '">' + (x.type === 'masuk' ? 'Income' : 'Expense') + '</span>' +
            '<span class="chip k-' + x.category + '">' + TX_CAT[x.category] + '</span>' +
            '<span class="chip">' + dateTag(x.date) + '</span></div></div>' +
            '<p class="amount">' + sign + fmtRp(x.amount) + '</p>' +
            '<div class="item-actions">' + rowActions('x', x.id) + '</div></li>';
        }).join('') + '</ul>';

    return '<header class="page-head"><h1>Finance</h1>' +
      '<p class="muted">Catat pemasukan dan pengeluaran. Angka dalam rupiah (IDR).</p></header>' +
      '<section class="grid">' +
        '<article class="card card--butter"><h2>Balance ' + label + '</h2><p class="big">' + fmtRp(saldo) + '</p></article>' +
        '<article class="card card--mint"><h2>Income</h2><p class="big">' + fmtRp(masuk) + '</p></article>' +
        '<article class="card card--red"><h2>Expenses</h2><p class="big">' + fmtRp(keluar) + '</p></article>' +
        '<article class="card card--lift"><h2>' + formHead('x', 'transaction') + '</h2>' +
          '<form id="txForm" class="form-grid" novalidate>' +
            '<label class="field"><span>Type</span><select class="input" name="type">' +
              '<option value="keluar"' + (v.type === 'keluar' ? ' selected' : '') + '>Expense</option>' +
              '<option value="masuk"' + (v.type === 'masuk' ? ' selected' : '') + '>Income</option></select></label>' +
            '<label class="field"><span>Amount (Rp)</span><input class="input" name="amount" inputmode="numeric" value="' + esc(v.amount) + '" placeholder="Contoh: 150000"></label>' +
            '<label class="field"><span>Date</span><input class="input" type="date" name="date" value="' + v.date + '"></label>' +
            '<label class="field"><span>Category</span><select class="input" name="category">' + opts(TX_CAT, v.category) + '</select></label>' +
            '<label class="field"><span>Note (optional)</span><input class="input" name="note" maxlength="120" value="' + esc(v.note || '') + '"></label>' +
            '<p class="form-error" role="alert"></p>' +
            formButtons('x', 'Record transaction', 'Save changes') +
          '</form></article>' +
        '<article class="card span-2"><h2>Transaction history</h2>' +
          '<div class="toolbar"><label class="field"><span>Month</span>' +
            '<input class="input" type="month" data-filter="finMonth" value="' + month + '"></label></div>' +
          listHTML + '</article>' +
      '</section>';
  }

  /* ---------- Shift kerja & jadwal kuliah ---------- */
  var DAYS = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];
  function dowOf(dateStr) { return (parseDay(dateStr).getDay() + 6) % 7; }
  function classesOn(dateStr) {
    var d = dowOf(dateStr);
    return data.classes.filter(function (c) { return c.day === d; })
      .sort(function (a, b) { return a.start < b.start ? -1 : 1; });
  }
  function shiftsOn(dateStr) { return data.shifts.filter(function (s) { return s.date === dateStr; }); }
  function toMin(hm) { var p = hm.split(':'); return +p[0] * 60 + +p[1]; }
  function fmtMin(m) { return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); }
  function freeWindows(dateStr) {
    var cursor = toMin('07:00'), to = toMin('22:00'), out = [];
    classesOn(dateStr).forEach(function (c) {
      var s = toMin(c.start), e = toMin(c.end);
      if (s > cursor && s - cursor >= 30) out.push(fmtMin(cursor) + ' – ' + fmtMin(s));
      if (e > cursor) cursor = e;
    });
    if (to - cursor >= 30) out.push(fmtMin(cursor) + ' – ' + fmtMin(to));
    return out;
  }

  function submitShift(f) {
    var date = f.date.value;
    var pay = parseRp(f.pay.value);
    var paid = f.paid.checked;
    var note = f.note.value.trim();
    var errs = [];
    if (!isDate(date)) errs.push('Pilih tanggal shift.');
    if (!(pay > 0) || pay > 1e12) errs.push('Pay harus angka lebih dari nol (tanpa desimal).');
    if (note.length > 120) errs.push('Note maksimal 120 karakter.');
    if (!showErrors('shiftForm', errs)) return;
    commit('w', { date: date, pay: pay, paid: paid, note: note });
  }

  function submitClass(f) {
    var name = f.name.value.trim();
    var day = Number(f.day.value);
    var start = f.start.value;
    var end = f.end.value;
    var errs = [];
    if (!name) errs.push('Nama mata kuliah wajib diisi.');
    else if (name.length > 80) errs.push('Nama maksimal 80 karakter.');
    if (!(day >= 0 && day <= 6)) errs.push('Pilih hari.');
    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(start) || !/^([01]\d|2[0-3]):[0-5]\d$/.test(end)) errs.push('Isi jam mulai dan selesai.');
    else if (end <= start) errs.push('Jam selesai harus setelah jam mulai.');
    if (!showErrors('classForm', errs)) return;
    commit('v', { name: name, day: day, start: start, end: end });
  }

  function viewKerja() {
    var today = todayStr();
    var list = data.shifts.slice().sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; });
    var monthList = list.filter(function (s) { return s.date.slice(0, 7) === today.slice(0, 7); });
    var monthPay = monthList.reduce(function (s, x) { return s + (x.paid ? x.pay : 0); }, 0);
    var unpaid = list.filter(function (x) { return !x.paid; }).reduce(function (s, x) { return s + x.pay; }, 0);
    var next = data.shifts.filter(function (s) { return s.date >= today; })
      .sort(function (a, b) { return a.date < b.date ? -1 : 1; })[0];
    var editing = editingRec('w');
    var v = editing ? Object.assign({}, editing, { pay: String(editing.pay) }) : { date: today, pay: '', paid: true, note: '' };

    var listHTML = !list.length
      ? emptyBox('Belum ada shift tercatat. Catat setelah kamu dipanggil.')
      : '<ul class="list">' + list.map(function (s) {
          return '<li class="item"><div class="item-body"><p class="item-title">Shift ' + dateTag(s.date) + '</p><div class="chips">' +
            '<span class="chip">00.00 – 05.00</span>' +
            '<span class="chip ' + (s.paid ? 'st-lunas' : 'st-belum') + '">' + (s.paid ? 'Paid (cash)' : 'Unpaid') + '</span>' +
            (s.note ? '<span class="chip">' + esc(s.note) + '</span>' : '') + '</div></div>' +
            '<p class="amount">' + fmtRp(s.pay) + '</p><div class="item-actions">' + rowActions('w', s.id) + '</div></li>';
        }).join('') + '</ul>';

    return '<header class="page-head"><h1>Part-time Shift</h1>' +
      '<p class="muted">Shift dihitung dari tanggal mulai, 00.00 sampai 05.00. Dibayar per shift saat selesai.</p></header>' +
      '<section class="grid">' +
        '<article class="card card--butter"><h2>Shifts this month</h2><p class="big">' + monthList.length + '</p></article>' +
        '<article class="card card--mint"><h2>Income this month</h2><p class="big">' + fmtRp(monthPay) + '</p></article>' +
        '<article class="card card--red"><h2>Unpaid</h2><p class="big">' + fmtRp(unpaid) + '</p></article>' +
        '<article class="card card--blue"><h2>Next shift</h2><p class="big">' + (next ? dateTag(next.date) : '—') + '</p></article>' +
        '<article class="card card--lift"><h2>' + formHead('w', 'shift') + '</h2>' +
          '<form id="shiftForm" class="form-grid" novalidate>' +
            '<label class="field"><span>Date</span><input class="input" type="date" name="date" value="' + v.date + '"></label>' +
            '<label class="field"><span>Pay per shift (Rp)</span><input class="input" name="pay" inputmode="numeric" value="' + esc(v.pay) + '" placeholder="Contoh: 75000"></label>' +
            '<label class="check-field"><input type="checkbox" name="paid"' + (v.paid ? ' checked' : '') + '> Already paid (cash)</label>' +
            '<label class="field"><span>Note (optional)</span><input class="input" name="note" maxlength="120" value="' + esc(v.note || '') + '"></label>' +
            '<p class="form-error" role="alert"></p>' +
            formButtons('w', 'Save shift', 'Save changes') +
          '</form></article>' +
        '<article class="card span-2"><h2>Shift list</h2>' + listHTML + '</article>' +
      '</section>';
  }

  function jadwalSection() {
    var ev = editingRec('v') || {};
    var groups = DAYS.map(function (name, i) {
      var items = data.classes.filter(function (c) { return c.day === i; })
        .sort(function (a, b) { return a.start < b.start ? -1 : 1; });
      if (!items.length) return '';
      return '<p class="section-label">' + name + '</p><ul class="list">' + items.map(function (c) {
        return '<li class="agenda-row"><span class="time-pill">' + c.start + ' – ' + c.end + '</span>' +
          '<span class="todo-title">' + esc(c.name) + '</span><div class="item-actions">' + rowActions('v', c.id) + '</div></li>';
      }).join('') + '</ul>';
    }).join('');
    var dayOpts = DAYS.map(function (n, i) {
      return '<option value="' + i + '"' + (ev.day === i ? ' selected' : '') + '>' + n + '</option>';
    }).join('');
    return '<section class="grid">' +
      '<article class="card span-2"><h2>Weekly class schedule</h2>' +
        '<p class="muted">Jadwal ini berulang setiap minggu. Semester 4 bisa diisi nanti.</p>' +
        (groups || emptyBox('Belum ada jadwal kuliah. Tambah dari formulir di samping.')) + '</article>' +
      '<article class="card card--lift"><h2>' + formHead('v', 'class') + '</h2>' +
        '<form id="classForm" class="form-grid" novalidate>' +
          '<label class="field"><span>Course name</span><input class="input" name="name" maxlength="80" value="' + esc(ev.name || '') + '" placeholder="Contoh: Basis Data"></label>' +
          '<label class="field"><span>Day</span><select class="input" name="day">' + dayOpts + '</select></label>' +
          '<label class="field"><span>Start</span><input class="input" type="time" name="start" value="' + (ev.start || '') + '"></label>' +
          '<label class="field"><span>End</span><input class="input" type="time" name="end" value="' + (ev.end || '') + '"></label>' +
          '<p class="form-error" role="alert"></p>' +
          formButtons('v', 'Save class', 'Save changes') +
        '</form></article>' +
      '</section>';
  }

  function viewAkademik() { return viewAkademikBase() + jadwalSection(); }

  /* ---------- Akademik ---------- */
  function submitCourse(f) {
    var name = f.name.value.trim();
    var sks = Number(f.sks.value);
    var nilai = f.nilai.value;
    var semester = f.semester.value.trim();
    var errs = [];
    if (!name) errs.push('Course name wajib diisi.');
    else if (name.length > 80) errs.push('Nama maksimal 80 karakter.');
    if (!Number.isInteger(sks) || sks < 1 || sks > 6) errs.push('SKS harus angka bulat 1 sampai 6.');
    if (nilai && GRADE_POINTS[nilai] === undefined) errs.push('Pilih nilai yang valid.');
    if (semester.length > 30) errs.push('Semester maksimal 30 karakter.');
    if (!showErrors('courseForm', errs)) return;
    commit('c', { name: name, sks: sks, nilai: nilai, semester: semester });
  }

  function viewAkademikBase() {
    var totalSks = data.courses.reduce(function (s, c) { return s + c.sks; }, 0);
    var x = ipk();
    var editing = editingRec('c');
    var v = editing || { name: '', sks: 3, nilai: '', semester: '' };
    var gradeOpts = '<option value="">No grade yet</option>' + Object.keys(GRADE_POINTS).map(function (g) {
      return '<option value="' + g + '"' + (g === v.nilai ? ' selected' : '') + '>' + g + '</option>';
    }).join('');
    var sksOpts = [1, 2, 3, 4, 5, 6].map(function (n) {
      return '<option value="' + n + '"' + (n === Number(v.sks) ? ' selected' : '') + '>' + n + ' SKS</option>';
    }).join('');

    var listHTML = !data.courses.length
      ? emptyBox('Belum ada mata kuliah. Tambahkan mata kuliah semester ini di formulir.')
      : '<ul class="list">' + data.courses.map(function (c) {
          return '<li class="item"><div class="item-body"><p class="item-title">' + esc(c.name) + '</p>' +
            '<div class="chips"><span class="chip">' + c.sks + ' SKS</span>' +
            '<span class="chip">' + (c.nilai ? 'Grade ' + c.nilai : 'No grade yet') + '</span>' +
            (c.semester ? '<span class="chip">' + esc(c.semester) + '</span>' : '') + '</div></div>' +
            '<div class="item-actions">' + rowActions('c', c.id) + '</div></li>';
        }).join('') + '</ul>';

    return '<header class="page-head"><h1>Academic</h1>' +
      '<p class="muted">Course list, SKS, dan nilai.</p></header>' +
      '<section class="grid">' +
        '<article class="card card--butter"><h2>Total SKS</h2><p class="big">' + totalSks + '</p></article>' +
        '<article class="card card--blue"><h2>IPK</h2>' +
          '<p class="big">' + (x === null ? '—' : fmtIpk(x)) + '</p>' +
          '<p style="margin-top:8px;font-size:14px">' + (x === null ? 'Isi nilai mata kuliah untuk menghitung IPK.' : 'Dihitung dari mata kuliah yang sudah ada nilainya.') + '</p></article>' +
        '<article class="card card--lift"><h2>' + formHead('c', 'course') + '</h2>' +
          '<form id="courseForm" class="form-grid" novalidate>' +
            '<label class="field"><span>Course name</span><input class="input" name="name" maxlength="80" value="' + esc(v.name) + '" placeholder="Contoh: Basis Data"></label>' +
            '<label class="field"><span>SKS</span><select class="input" name="sks">' + sksOpts + '</select></label>' +
            '<label class="field"><span>Grade</span><select class="input" name="nilai">' + gradeOpts + '</select></label>' +
            '<label class="field"><span>Semester (optional)</span><input class="input" name="semester" maxlength="30" value="' + esc(v.semester || '') + '" placeholder="Contoh: Ganjil 2026/2027"></label>' +
            '<p class="form-error" role="alert"></p>' +
            formButtons('c', 'Save course', 'Save changes') +
          '</form></article>' +
        '<article class="card span-2"><h2>Course list</h2>' + listHTML + '</article>' +
      '</section>';
  }

  /* ---------- Tujuan & Kebiasaan ---------- */
  function submitGoal(f) {
    var title = f.title.value.trim();
    var target = f.target.value;
    var raw = f.progress.value === '' ? 0 : Number(f.progress.value);
    var errs = [];
    if (!title) errs.push('Judul tujuan wajib diisi.');
    else if (title.length > 120) errs.push('Judul maksimal 120 karakter.');
    if (target && !isDate(target)) errs.push('Format tanggal target tidak valid.');
    if (!Number.isInteger(raw) || raw < 0 || raw > 100) errs.push('Progress harus angka bulat 0 sampai 100.');
    if (!showErrors('goalForm', errs)) return;
    commit('g', { title: title, target: target, progress: raw });
  }

  function submitHabit(f) {
    var name = f.name.value.trim();
    var errs = [];
    if (!name) errs.push('Habit name wajib diisi.');
    else if (name.length > 80) errs.push('Nama maksimal 80 karakter.');
    if (!showErrors('habitForm', errs)) return;
    commit('h', { name: name, dates: [] });
  }

  async function toggleHabit(id) {
    var today = todayStr();
    var backup = data.habits.slice();
    data.habits = data.habits.map(function (h) {
      if (h.id !== id) return h;
      var dates = (h.dates || []).slice();
      var i = dates.indexOf(today);
      if (i >= 0) dates.splice(i, 1); else dates.push(today);
      return Object.assign({}, h, { dates: dates });
    });
    if (!(await persist())) { data.habits = backup; render(); return; }
    render();
  }

  function viewTujuan() {
    var today = todayStr();
    var eg = editingRec('g');
    var vg = eg || { title: '', target: '', progress: 0 };

    var goalsHTML = !data.goals.length
      ? emptyBox('Belum ada tujuan. Tulis satu tujuan yang ingin dicapai.')
      : '<ul class="list">' + data.goals.map(function (g) {
          var p = Math.max(0, Math.min(100, Number(g.progress) || 0));
          return '<li class="item"><div class="item-body"><p class="item-title">' + esc(g.title) + '</p>' +
            '<div class="chips"><span class="chip">' + p + '% done</span>' +
            (g.target ? '<span class="chip">Target: ' + dateTag(g.target) + '</span>' : '') + '</div>' +
            '<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + p + '" aria-label="Progress ' + esc(g.title) + '"><span style="--p:' + p + '%"></span></div></div>' +
            '<div class="item-actions">' + rowActions('g', g.id) + '</div></li>';
        }).join('') + '</ul>';

    var habitsHTML = !data.habits.length
      ? emptyBox('Belum ada kebiasaan. Tambahkan kebiasaan harian, lalu centang setiap hari.')
      : '<ul class="list">' + data.habits.map(function (h) {
          var done = (h.dates || []).indexOf(today) >= 0;
          return '<li class="item"><div class="item-body"><p class="item-title">' + esc(h.name) + '</p>' +
            '<div class="chips"><span class="chip">Streak: ' + streak(h) + ' days</span></div></div>' +
            '<div class="item-actions">' +
              '<button class="btn btn--sm ' + (done ? 'btn--on' : 'btn--ghost') + '" type="button" data-action="habit-toggle" data-id="' + h.id + '" aria-pressed="' + done + '">' +
                (done ? 'Done today ✓' : 'Mark today') + '</button>' +
              rowActions('h', h.id) + '</div></li>';
        }).join('') + '</ul>';

    return '<header class="page-head"><h1>Goals & Habits</h1>' +
      '<p class="muted">Pantau tujuan jangka panjang dan kebiasaan harian.</p></header>' +
      '<section class="grid">' +
        '<article class="card card--lift"><h2>' + formHead('g', 'goal') + '</h2>' +
          '<form id="goalForm" class="form-grid" novalidate>' +
            '<label class="field"><span>Goal</span><input class="input" name="title" maxlength="120" value="' + esc(vg.title) + '" placeholder="Contoh: Lulus semester dengan IPK 3,5"></label>' +
            '<label class="field"><span>Target date (optional)</span><input class="input" type="date" name="target" value="' + (vg.target || '') + '"></label>' +
            '<label class="field"><span>Progress (%)</span><input class="input" type="number" name="progress" min="0" max="100" step="1" value="' + vg.progress + '"></label>' +
            '<p class="form-error" role="alert"></p>' +
            formButtons('g', 'Save goal', 'Save changes') +
          '</form></article>' +
        '<article class="card span-2"><h2>Goals</h2>' + goalsHTML + '</article>' +
        '<article class="card card--lift"><h2>Add habit</h2>' +
          '<form id="habitForm" class="form-grid" novalidate>' +
            '<label class="field"><span>Habit name</span><input class="input" name="name" maxlength="80" placeholder="Contoh: Baca 20 menit"></label>' +
            '<p class="form-error" role="alert"></p>' +
            '<div class="form-actions"><button class="btn" type="submit">Save habit</button></div>' +
          '</form></article>' +
        '<article class="card span-2"><h2>Habits</h2>' + habitsHTML + '</article>' +
      '</section>';
  }

  /* ---------- HIMA: program kerja ---------- */
  function submitProgram(f) {
    var name = f.name.value.trim();
    var pj = f.pj.value.trim();
    var deadline = f.deadline.value;
    var status = f.status.value;
    var errs = [];
    if (!name) errs.push('Program name wajib diisi.');
    else if (name.length > 120) errs.push('Nama maksimal 120 karakter.');
    if (pj.length > 80) errs.push('Penanggung jawab maksimal 80 karakter.');
    if (deadline && !isDate(deadline)) errs.push('Format tenggat tidak valid.');
    if (!PROG_STATUS[status]) errs.push('Pilih status program.');
    if (!showErrors('programForm', errs)) return;
    commit('p', { name: name, pj: pj, deadline: deadline, status: status });
  }

  function viewHima() {
    var today = todayStr();
    var counts = { rencana: 0, berjalan: 0, selesai: 0 };
    data.programs.forEach(function (p) { counts[p.status] = (counts[p.status] || 0) + 1; });
    var editing = editingRec('p');
    var v = editing || { name: '', pj: '', deadline: '', status: 'rencana' };

    var listHTML = !data.programs.length
      ? emptyBox('Belum ada program kerja. Tambahkan program HIMA di formulir.')
      : '<ul class="list">' + data.programs.slice().sort(function (a, b) {
          var da = a.deadline || '9999-12-31', db = b.deadline || '9999-12-31';
          return da < db ? -1 : da > db ? 1 : 0;
        }).map(function (p) {
          var late = p.status !== 'selesai' && p.deadline && p.deadline < today;
          return '<li class="item"><div class="item-body"><p class="item-title">' + esc(p.name) + '</p><div class="chips">' +
            '<span class="chip st-' + p.status + '">' + PROG_STATUS[p.status] + '</span>' +
            (p.pj ? '<span class="chip">PJ: ' + esc(p.pj) + '</span>' : '') +
            (p.deadline ? '<span class="chip' + (late ? ' chip--late' : '') + '">' + (late ? 'Overdue: ' : 'Deadline: ') + dateTag(p.deadline) + '</span>' : '') +
            '</div></div><div class="item-actions">' + rowActions('p', p.id) + '</div></li>';
        }).join('') + '</ul>';

    return '<header class="page-head"><h1>HIMA</h1>' +
      '<p class="muted">Pantau program kerja HIMA, penanggung jawab, dan tenggatnya.</p></header>' +
      '<section class="grid">' +
        '<article class="card card--lav"><h2>Planned</h2><p class="big">' + counts.rencana + '</p></article>' +
        '<article class="card card--butter"><h2>In progress</h2><p class="big">' + counts.berjalan + '</p></article>' +
        '<article class="card card--mint"><h2>Done</h2><p class="big">' + counts.selesai + '</p></article>' +
        '<article class="card card--lift"><h2>' + formHead('p', 'work program') + '</h2>' +
          '<form id="programForm" class="form-grid" novalidate>' +
            '<label class="field"><span>Program name</span><input class="input" name="name" maxlength="120" value="' + esc(v.name) + '" placeholder="Contoh: Seminar akademik"></label>' +
            '<label class="field"><span>PIC (optional)</span><input class="input" name="pj" maxlength="80" value="' + esc(v.pj || '') + '"></label>' +
            '<label class="field"><span>Deadline (optional)</span><input class="input" type="date" name="deadline" value="' + (v.deadline || '') + '"></label>' +
            '<label class="field"><span>Status</span><select class="input" name="status">' + opts(PROG_STATUS, v.status) + '</select></label>' +
            '<p class="form-error" role="alert"></p>' +
            formButtons('p', 'Save program', 'Save changes') +
          '</form></article>' +
        '<article class="card span-2"><h2>Work programs</h2>' + listHTML + '</article>' +
      '</section>';
  }

  /* ---------- Sekretariat: surat masuk & keluar ---------- */
  function submitLetter(f) {
    var type = f.type.value;
    var number = f.number.value.trim();
    var date = f.date.value;
    var subject = f.subject.value.trim();
    var party = f.party.value.trim();
    var errs = [];
    if (!LETTER_TYPE[type]) errs.push('Pilih jenis surat.');
    if (number.length > 60) errs.push('Nomor surat maksimal 60 karakter.');
    if (!isDate(date)) errs.push('Pilih tanggal surat.');
    if (!subject) errs.push('Subject wajib diisi.');
    else if (subject.length > 120) errs.push('Subject maksimal 120 karakter.');
    if (party.length > 80) errs.push('Pihak maksimal 80 karakter.');
    if (!showErrors('letterForm', errs)) return;
    commit('s', { type: type, number: number, date: date, subject: subject, party: party });
  }

  function viewSekretariat() {
    var list = data.letters.filter(function (s) { return ui.letterType === 'semua' || s.type === ui.letterType; })
      .sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : (b.createdAt || 0) - (a.createdAt || 0); });
    var masuk = data.letters.filter(function (s) { return s.type === 'masuk'; }).length;
    var keluar = data.letters.filter(function (s) { return s.type === 'keluar'; }).length;
    var editing = editingRec('s');
    var v = editing || { type: 'masuk', number: '', date: todayStr(), subject: '', party: '' };

    var listHTML = !list.length
      ? emptyBox(data.letters.length ? 'Tidak ada surat yang cocok dengan filter ini.' : 'Belum ada surat tercatat. Catat surat masuk atau keluar di formulir.')
      : '<ul class="list">' + list.map(function (s) {
          return '<li class="item"><div class="item-body"><p class="item-title">' + esc(s.subject) + '</p><div class="chips">' +
            '<span class="chip t-' + s.type + '">' + LETTER_TYPE[s.type] + '</span>' +
            (s.number ? '<span class="chip">No. ' + esc(s.number) + '</span>' : '') +
            (s.party ? '<span class="chip">' + (s.type === 'masuk' ? 'From: ' : 'To: ') + esc(s.party) + '</span>' : '') +
            '<span class="chip">' + dateTag(s.date) + '</span></div></div>' +
            '<div class="item-actions">' + rowActions('s', s.id) + '</div></li>';
        }).join('') + '</ul>';

    return '<header class="page-head"><h1>Secretariat</h1>' +
      '<p class="muted">Letter archive masuk dan keluar HIMA.</p></header>' +
      '<section class="grid">' +
        '<article class="card card--mint"><h2>Incoming letter</h2><p class="big">' + masuk + '</p></article>' +
        '<article class="card card--red"><h2>Outgoing letter</h2><p class="big">' + keluar + '</p></article>' +
        '<article class="card card--lift"><h2>' + formHead('s', 'letter') + '</h2>' +
          '<form id="letterForm" class="form-grid" novalidate>' +
            '<label class="field"><span>Type</span><select class="input" name="type">' + opts(LETTER_TYPE, v.type) + '</select></label>' +
            '<label class="field"><span>Letter no. (optional)</span><input class="input" name="number" maxlength="60" value="' + esc(v.number || '') + '" placeholder="Contoh: 012/HIMA/XII/2026"></label>' +
            '<label class="field"><span>Date</span><input class="input" type="date" name="date" value="' + v.date + '"></label>' +
            '<label class="field"><span>Subject</span><input class="input" name="subject" maxlength="120" value="' + esc(v.subject) + '"></label>' +
            '<label class="field"><span>Party (sender or recipient, optional)</span><input class="input" name="party" maxlength="80" value="' + esc(v.party || '') + '"></label>' +
            '<p class="form-error" role="alert"></p>' +
            formButtons('s', 'Save letter', 'Save changes') +
          '</form></article>' +
        '<article class="card span-2"><h2>Letter archive</h2>' +
          '<div class="toolbar"><label class="field"><span>Type</span><select class="input" data-filter="letterType">' +
            '<option value="semua"' + (ui.letterType === 'semua' ? ' selected' : '') + '>All</option>' +
            '<option value="masuk"' + (ui.letterType === 'masuk' ? ' selected' : '') + '>Incoming letter</option>' +
            '<option value="keluar"' + (ui.letterType === 'keluar' ? ' selected' : '') + '>Outgoing letter</option></select></label></div>' +
          listHTML + '</article>' +
      '</section>';
  }

  /* ---------- Notulen & catatan ---------- */
  function submitNote(f) {
    var type = f.type.value;
    var title = f.title.value.trim();
    var date = f.date.value;
    var attendees = f.attendees.value.trim();
    var body = f.body.value.trim();
    var errs = [];
    if (!NOTE_TYPE[type]) errs.push('Pilih jenis catatan.');
    if (!title) errs.push('Judul wajib diisi.');
    else if (title.length > 120) errs.push('Judul maksimal 120 karakter.');
    if (!isDate(date)) errs.push('Pilih tanggal.');
    if (attendees.length > 200) errs.push('Peserta maksimal 200 karakter.');
    if (body.length > 5000) errs.push('Isi catatan maksimal 5000 karakter.');
    if (!showErrors('noteForm', errs)) return;
    commit('n', { type: type, title: title, date: date, attendees: attendees, body: body });
  }

  function viewNotulen() {
    var list = data.notes.filter(function (n) { return ui.noteType === 'semua' || n.type === ui.noteType; })
      .sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : (b.createdAt || 0) - (a.createdAt || 0); });
    var editing = editingRec('n');
    var v = editing || { type: 'notulen', title: '', date: todayStr(), attendees: '', body: '' };

    var listHTML = !list.length
      ? emptyBox(data.notes.length ? 'Tidak ada catatan yang cocok dengan filter ini.' : 'Belum ada notulen atau catatan. Tulis yang pertama di formulir.')
      : '<ul class="list">' + list.map(function (n) {
          return '<li class="item"><div class="item-body"><p class="item-title">' + esc(n.title) + '</p><div class="chips">' +
            '<span class="chip ' + (n.type === 'notulen' ? 'k-hima' : 'k-pribadi') + '">' + NOTE_TYPE[n.type] + '</span>' +
            '<span class="chip">' + dateTag(n.date) + '</span>' +
            (n.attendees ? '<span class="chip">Peserta: ' + esc(n.attendees) + '</span>' : '') + '</div>' +
            (n.body ? '<p class="item-text">' + esc(n.body) + '</p>' : '') + '</div>' +
            '<div class="item-actions">' + rowActions('n', n.id) + '</div></li>';
        }).join('') + '</ul>';

    return '<header class="page-head"><h1>Meeting Notes</h1>' +
      '<p class="muted">Simpan notulen rapat dan catatan penting.</p></header>' +
      '<section class="grid">' +
        '<article class="card card--lift"><h2>' + formHead('n', 'note') + '</h2>' +
          '<form id="noteForm" class="form-grid" novalidate>' +
            '<label class="field"><span>Type</span><select class="input" name="type">' + opts(NOTE_TYPE, v.type) + '</select></label>' +
            '<label class="field"><span>Title</span><input class="input" name="title" maxlength="120" value="' + esc(v.title) + '" placeholder="Contoh: Rapat koordinasi divisi"></label>' +
            '<label class="field"><span>Date</span><input class="input" type="date" name="date" value="' + v.date + '"></label>' +
            '<label class="field"><span>Attendees (optional)</span><input class="input" name="attendees" maxlength="200" value="' + esc(v.attendees || '') + '"></label>' +
            '<label class="field"><span>Content</span><textarea class="input" name="body" maxlength="5000" placeholder="Write the minutes or note">' + esc(v.body || '') + '</textarea></label>' +
            '<p class="form-error" role="alert"></p>' +
            formButtons('n', 'Save note', 'Save changes') +
          '</form></article>' +
        '<article class="card span-2"><h2>List</h2>' +
          '<div class="toolbar"><label class="field"><span>Type</span><select class="input" data-filter="noteType">' +
            '<option value="semua"' + (ui.noteType === 'semua' ? ' selected' : '') + '>All</option>' +
            '<option value="notulen"' + (ui.noteType === 'notulen' ? ' selected' : '') + '>Meeting minutes</option>' +
            '<option value="catatan"' + (ui.noteType === 'catatan' ? ' selected' : '') + '>Catatan</option></select></label></div>' +
          listHTML + '</article>' +
      '</section>';
  }

  /* ---------- Kontak ---------- */
  function submitContact(f) {
    var name = f.name.value.trim();
    var org = f.org.value.trim();
    var phone = f.phone.value.trim();
    var email = f.email.value.trim();
    var note = f.note.value.trim();
    var errs = [];
    if (!name) errs.push('Nama wajib diisi.');
    else if (name.length > 80) errs.push('Nama maksimal 80 karakter.');
    if (org.length > 80) errs.push('Organisasi atau peran maksimal 80 karakter.');
    if (phone && !(/^[0-9+\-\s()]{6,20}$/.test(phone) && /\d{6,}/.test(phone.replace(/\D/g, '')))) errs.push('Nomor telepon tidak valid.');
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.push('Format email tidak valid.');
    if (note.length > 200) errs.push('Catatan maksimal 200 karakter.');
    if (!showErrors('contactForm', errs)) return;
    commit('k', { name: name, org: org, phone: phone, email: email, note: note });
  }

  function viewKontak() {
    var sorted = data.contacts.slice().sort(function (a, b) { return a.name.toLowerCase() < b.name.toLowerCase() ? -1 : 1; });
    var editing = editingRec('k');
    var v = editing || { name: '', org: '', phone: '', email: '', note: '' };

    var listHTML = !sorted.length
      ? emptyBox('Belum ada kontak. Save contact penting seperti dosen, sekretariat, atau klien bot.')
      : '<ul class="list">' + sorted.map(function (k) {
          var search = (k.name + ' ' + (k.org || '') + ' ' + (k.note || '')).toLowerCase();
          return '<li class="item" data-searchable data-search="' + esc(search) + '"><div class="item-body"><p class="item-title">' + esc(k.name) + '</p><div class="chips">' +
            (k.org ? '<span class="chip">' + esc(k.org) + '</span>' : '') +
            (k.phone ? '<a class="chip" href="tel:' + esc(k.phone.replace(/\s/g, '')) + '">' + esc(k.phone) + '</a>' : '') +
            (k.email ? '<a class="chip" href="mailto:' + esc(k.email) + '">' + esc(k.email) + '</a>' : '') + '</div>' +
            (k.note ? '<p class="muted" style="font-size:14px">' + esc(k.note) + '</p>' : '') + '</div>' +
            '<div class="item-actions">' + rowActions('k', k.id) + '</div></li>';
        }).join('') + '</ul>';

    return '<header class="page-head"><h1>Contacts</h1>' +
      '<p class="muted">Nomor dan email penting, dalam satu tempat.</p></header>' +
      '<section class="grid">' +
        '<article class="card card--lift"><h2>' + formHead('k', 'contact') + '</h2>' +
          '<form id="contactForm" class="form-grid" novalidate>' +
            '<label class="field"><span>Name</span><input class="input" name="name" maxlength="80" value="' + esc(v.name) + '"></label>' +
            '<label class="field"><span>Organization or role (optional)</span><input class="input" name="org" maxlength="80" value="' + esc(v.org || '') + '" placeholder="Contoh: Sekretariat fakultas"></label>' +
            '<label class="field"><span>Phone (optional)</span><input class="input" type="tel" name="phone" maxlength="20" value="' + esc(v.phone || '') + '" placeholder="Contoh: 0812 3456 7890"></label>' +
            '<label class="field"><span>Email (opsional)</span><input class="input" type="email" name="email" maxlength="120" value="' + esc(v.email || '') + '"></label>' +
            '<label class="field"><span>Note (optional)</span><input class="input" name="note" maxlength="200" value="' + esc(v.note || '') + '"></label>' +
            '<p class="form-error" role="alert"></p>' +
            formButtons('k', 'Save contact', 'Save changes') +
          '</form></article>' +
        '<article class="card span-2"><h2>Contact list</h2>' +
          '<div class="toolbar"><label class="field"><span>Search</span>' +
            '<input class="input" type="search" data-search-input placeholder="Search name, org, or note"></label></div>' +
          listHTML + '</article>' +
      '</section>';
  }

  /* ---------- Bisnis: klien, proyek, pembayaran, laporan ---------- */
  function submitClient(f) {
    var name = f.name.value.trim();
    var contact = f.contact.value.trim();
    var note = f.note.value.trim();
    var errs = [];
    if (!name) errs.push('Client name wajib diisi.');
    else if (name.length > 80) errs.push('Nama maksimal 80 karakter.');
    if (contact.length > 80) errs.push('Kontak maksimal 80 karakter.');
    if (note.length > 200) errs.push('Catatan maksimal 200 karakter.');
    if (!showErrors('clientForm', errs)) return;
    commit('l', { name: name, contact: contact, note: note });
  }

  function submitProject(f) {
    var name = f.name.value.trim();
    var clientId = f.client.value;
    var status = f.status.value;
    var fee = parseRp(f.fee.value);
    var deadline = f.deadline.value;
    var errs = [];
    if (!name) errs.push('Project name wajib diisi.');
    else if (name.length > 120) errs.push('Nama maksimal 120 karakter.');
    if (clientId && !data.clients.some(function (c) { return c.id === clientId; })) errs.push('Client not found.');
    if (!PROJ_STATUS[status]) errs.push('Pilih status proyek.');
    if (!(fee > 0) || fee > 1e12) errs.push('Biaya harus angka lebih dari nol (tanpa desimal).');
    if (deadline && !isDate(deadline)) errs.push('Format tenggat tidak valid.');
    if (!showErrors('projectForm', errs)) return;
    commit('j', { name: name, clientId: clientId, status: status, fee: fee, deadline: deadline });
  }

  function submitPayment(f) {
    var projectId = f.project.value;
    var amount = parseRp(f.amount.value);
    var date = f.date.value;
    var note = f.note.value.trim();
    var editing = ui.edit && ui.edit.kind === 'y' ? ui.edit.id : null;
    var errs = [];
    var project = data.projects.filter(function (p) { return p.id === projectId; })[0];
    if (!project) errs.push('Select project.');
    if (!(amount > 0) || amount > 1e12) errs.push('Nominal harus angka lebih dari nol (tanpa desimal).');
    if (!isDate(date)) errs.push('Pilih tanggal pembayaran.');
    if (note.length > 120) errs.push('Catatan maksimal 120 karakter.');
    if (project && amount > 0) {
      var sisa = project.fee - paidFor(projectId, editing);
      if (amount > sisa) errs.push('Nominal melebihi sisa tagihan (' + fmtRp(Math.max(0, sisa)) + ').');
    }
    if (!showErrors('paymentForm', errs)) return;
    commit('y', { projectId: projectId, amount: amount, date: date, note: note });
  }

  function viewBisnis() {
    var paidTotal = data.payments.reduce(function (s, y) { return s + y.amount; }, 0);
    var piutang = data.projects.reduce(function (s, p) { return s + Math.max(0, p.fee - paidFor(p.id, null)); }, 0);
    var aktif = data.projects.filter(function (p) { return p.status !== 'selesai'; }).length;
    var tab = ui.bizTab;

    var tabsHTML = '<div class="tabs" role="group" aria-label="Bagian bisnis">' +
      Object.keys(BIZ_TABS).map(function (k) {
        return '<button class="tab" type="button" data-action="biz-tab" data-tab="' + k + '" aria-pressed="' + (k === tab) + '">' + BIZ_TABS[k] + '</button>';
      }).join('') + '</div>';

    var body = '';
    if (tab === 'proyek') {
      var pe = editingRec('j') || { name: '', client: '', status: 'baru', fee: '', deadline: '' };
      var pList = data.projects.slice().sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); });
      var pListHTML = !pList.length
        ? emptyBox('Belum ada proyek. Tambahkan proyek coding bot dari formulir di samping.')
        : '<ul class="list">' + pList.map(function (p) {
            var paid = paidFor(p.id, null);
            var sisa = Math.max(0, p.fee - paid);
            var late = p.status !== 'selesai' && p.deadline && p.deadline < todayStr();
            return '<li class="item"><div class="item-body"><p class="item-title">' + esc(p.name) + '</p><div class="chips">' +
              '<span class="chip">' + esc(clientName(p.clientId)) + '</span>' +
              '<span class="chip st-' + p.status + '">' + PROJ_STATUS[p.status] + '</span>' +
              '<span class="chip">Biaya: ' + fmtRp(p.fee) + '</span>' +
              '<span class="chip ' + (sisa === 0 ? 'st-lunas' : 'st-belum') + '">' + (sisa === 0 ? 'Paid' : 'Remaining: ' + fmtRp(sisa)) + '</span>' +
              (p.deadline ? '<span class="chip' + (late ? ' chip--late' : '') + '">Deadline: ' + dateTag(p.deadline) + '</span>' : '') +
              '</div></div><div class="item-actions">' + rowActions('j', p.id) + '</div></li>';
          }).join('') + '</ul>';
      body = '<section class="grid">' +
        '<article class="card card--lift"><h2>' + formHead('j', 'project') + '</h2>' +
          '<form id="projectForm" class="form-grid" novalidate>' +
            '<label class="field"><span>Project name</span><input class="input" name="name" maxlength="120" value="' + esc(pe.name) + '" placeholder="Contoh: Bot pemesanan toko X"></label>' +
            '<label class="field"><span>Client</span><select class="input" name="client">' + clientOpts(pe.clientId) + '</select></label>' +
            '<label class="field"><span>Status</span><select class="input" name="status">' + opts(PROJ_STATUS, pe.status) + '</select></label>' +
            '<label class="field"><span>Fee (Rp)</span><input class="input" name="fee" inputmode="numeric" value="' + (pe.fee ? esc(pe.fee) : '') + '" placeholder="Contoh: 1500000"></label>' +
            '<label class="field"><span>Deadline (optional)</span><input class="input" type="date" name="deadline" value="' + (pe.deadline || '') + '"></label>' +
            '<p class="form-error" role="alert"></p>' +
            formButtons('j', 'Save project', 'Save changes') +
          '</form></article>' +
        '<article class="card span-2"><h2>Project list</h2>' + pListHTML + '</article></section>';
    } else if (tab === 'klien') {
      var ce = editingRec('l') || { name: '', contact: '', note: '' };
      var cList = data.clients.slice().sort(function (a, b) { return a.name.toLowerCase() < b.name.toLowerCase() ? -1 : 1; });
      var cListHTML = !cList.length
        ? emptyBox('Belum ada klien. Simpan data klien sebelum membuat proyek atau sewa bot.')
        : '<ul class="list">' + cList.map(function (c) {
            var np = data.projects.filter(function (p) { return p.clientId === c.id; }).length;
            var nr = data.rentals.filter(function (r) { return r.clientId === c.id; }).length;
            return '<li class="item"><div class="item-body"><p class="item-title">' + esc(c.name) + '</p><div class="chips">' +
              (c.contact ? '<span class="chip">' + esc(c.contact) + '</span>' : '') +
              '<span class="chip">' + np + ' proyek</span><span class="chip">' + nr + ' sewa bot</span></div>' +
              (c.note ? '<p class="muted" style="font-size:14px">' + esc(c.note) + '</p>' : '') + '</div>' +
              '<div class="item-actions">' + rowActions('l', c.id) + '</div></li>';
          }).join('') + '</ul>';
      body = '<section class="grid">' +
        '<article class="card card--lift"><h2>' + formHead('l', 'client') + '</h2>' +
          '<form id="clientForm" class="form-grid" novalidate>' +
            '<label class="field"><span>Client name</span><input class="input" name="name" maxlength="80" value="' + esc(ce.name) + '"></label>' +
            '<label class="field"><span>Contact (optional)</span><input class="input" name="contact" maxlength="80" value="' + esc(ce.contact || '') + '" placeholder="WhatsApp number or email"></label>' +
            '<label class="field"><span>Note (optional)</span><input class="input" name="note" maxlength="200" value="' + esc(ce.note || '') + '"></label>' +
            '<p class="form-error" role="alert"></p>' +
            formButtons('l', 'Save client', 'Save changes') +
          '</form></article>' +
        '<article class="card span-2"><h2>Client list</h2>' + cListHTML + '</article></section>';
    } else if (tab === 'pembayaran') {
      var ye = editingRec('y') || { projectId: '', amount: '', date: todayStr(), note: '' };
      var yList = data.payments.slice().sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : (b.createdAt || 0) - (a.createdAt || 0); });
      var yListHTML = !yList.length
        ? emptyBox('Belum ada pembayaran tercatat.')
        : '<ul class="list">' + yList.map(function (y) {
            return '<li class="item"><div class="item-body"><p class="item-title">' + esc(projectName(y.projectId)) + '</p><div class="chips">' +
              '<span class="chip">' + esc(clientName((data.projects.filter(function (p) { return p.id === y.projectId; })[0] || {}).clientId)) + '</span>' +
              '<span class="chip">' + fmtShort(y.date) + '</span>' +
              (y.note ? '<span class="chip">' + esc(y.note) + '</span>' : '') + '</div></div>' +
              '<p class="amount">' + fmtRp(y.amount) + '</p>' +
              '<div class="item-actions">' + rowActions('y', y.id) + '</div></li>';
          }).join('') + '</ul>';
      var projOpts = '<option value="">Select project</option>' + data.projects.map(function (p) {
        return '<option value="' + p.id + '"' + (p.id === ye.projectId ? ' selected' : '') + '>' + esc(p.name) + '</option>';
      }).join('');
      body = '<section class="grid">' +
        '<article class="card card--lift"><h2>' + formHead('y', 'payment') + '</h2>' +
          (data.projects.length
            ? '<form id="paymentForm" class="form-grid" novalidate>' +
                '<label class="field"><span>Project</span><select class="input" name="project">' + projOpts + '</select></label>' +
                '<label class="field"><span>Amount (Rp)</span><input class="input" name="amount" inputmode="numeric" value="' + (ye.amount ? esc(String(ye.amount)) : '') + '" placeholder="Contoh: 500000"></label>' +
                '<label class="field"><span>Date</span><input class="input" type="date" name="date" value="' + ye.date + '"></label>' +
                '<label class="field"><span>Note (optional)</span><input class="input" name="note" maxlength="120" value="' + esc(ye.note || '') + '" placeholder="Contoh: DP 50 persen"></label>' +
                '<p class="form-error" role="alert"></p>' +
                formButtons('y', 'Record payment', 'Save changes') +
              '</form>'
            : '<div class="empty"><p>Buat proyek dulu sebelum mencatat pembayaran.</p></div>') +
        '</article>' +
        '<article class="card span-2"><h2>Payment history</h2>' + yListHTML + '</article></section>';
    } else {
      var year = todayStr().slice(0, 4);
      var rows = '', grandProj = 0, grandRent = 0;
      for (var m = 0; m < 12; m++) {
        var key = year + '-' + String(m + 1).padStart(2, '0');
        var pj = data.payments.filter(function (y) { return y.date.slice(0, 7) === key; }).reduce(function (s, y) { return s + y.amount; }, 0);
        var rt = data.rentals.filter(function (r) { return r.paid && r.start.slice(0, 7) === key; }).reduce(function (s, r) { return s + r.price; }, 0);
        grandProj += pj; grandRent += rt;
        var monthName = new Intl.DateTimeFormat('id-ID', { month: 'long' }).format(new Date(+year, m, 1));
        rows += '<tr><td>' + monthName + '</td><td class="num">' + fmtRp(pj) + '</td><td class="num">' + fmtRp(rt) + '</td><td class="num">' + fmtRp(pj + rt) + '</td></tr>';
      }
      body = '<section class="grid"><article class="card span-2"><h2>Income report ' + year + '</h2>' +
        '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Month</th><th class="num">Proyek</th><th class="num">Paid rentals</th><th class="num">Total</th></tr></thead>' +
        '<tbody>' + rows + '</tbody><tfoot><tr><td>Total</td><td class="num">' + fmtRp(grandProj) + '</td><td class="num">' + fmtRp(grandRent) + '</td><td class="num">' + fmtRp(grandProj + grandRent) + '</td></tr></tfoot></table></div>' +
        '<p class="muted" style="font-size:14px;margin-top:12px">Pembayaran proyek dihitung dari tanggal pembayaran. Sewa bot dihitung dari tanggal mulai, jika sudah lunas.</p>' +
        '</article></section>';
    }

    return '<header class="page-head"><h1>Business</h1>' +
      '<p class="muted">Kelola klien, proyek coding bot, dan pembayaran.</p></header>' +
      '<section class="grid">' +
        '<article class="card card--mint"><h2>Income received</h2><p class="big">' + fmtRp(paidTotal) + '</p></article>' +
        '<article class="card card--red"><h2>Project receivables</h2><p class="big">' + fmtRp(piutang) + '</p></article>' +
        '<article class="card card--butter"><h2>Projects in progress</h2><p class="big">' + aktif + '</p></article>' +
      '</section>' +
      '<div style="height:20px"></div>' + tabsHTML + body;
  }

  /* ---------- Sewa Bot ---------- */
  function submitRental(f) {
    var name = f.name.value.trim();
    var clientId = f.client.value;
    var start = f.start.value;
    var months = Number(f.months.value);
    var price = parseRp(f.price.value);
    var paid = f.paid.checked;
    var errs = [];
    if (!name) errs.push('Bot or package name wajib diisi.');
    else if (name.length > 120) errs.push('Nama maksimal 120 karakter.');
    if (clientId && !data.clients.some(function (c) { return c.id === clientId; })) errs.push('Client not found.');
    if (!isDate(start)) errs.push('Pilih tanggal mulai sewa.');
    if (!Number.isInteger(months) || months < 1 || months > 24) errs.push('Durasi harus 1 sampai 24 bulan.');
    if (!(price > 0) || price > 1e12) errs.push('Harga harus angka lebih dari nol (tanpa desimal).');
    if (!showErrors('rentalForm', errs)) return;
    commit('r', { name: name, clientId: clientId, start: start, months: months, price: price, paid: paid });
  }

  function viewSewaBot() {
    var rentals = data.rentals.map(function (r) { return { r: r, st: rentalState(r) }; });
    rentals.sort(function (a, b) { return a.st.end < b.st.end ? -1 : a.st.end > b.st.end ? 1 : 0; });
    var aktif = rentals.filter(function (x) { return x.st.state === 'aktif'; }).length;
    var segera = rentals.filter(function (x) { return x.st.state === 'segera'; }).length;
    var belumPaid = data.rentals.filter(function (r) { return !r.paid; }).length;
    var editing = editingRec('r');
    var v = editing || { name: '', clientId: '', start: todayStr(), months: 1, price: '', paid: false };

    var listHTML = !rentals.length
      ? emptyBox('Belum ada sewa bot. Catat sewa bot dari formulir di samping.')
      : '<ul class="list">' + rentals.map(function (x) {
          var r = x.r;
          return '<li class="item"><div class="item-body"><p class="item-title">' + esc(r.name) + '</p><div class="chips">' +
            '<span class="chip">' + esc(clientName(r.clientId)) + '</span>' +
            rentalChip(x.st) +
            '<span class="chip">Mulai: ' + fmtShort(r.start) + '</span>' +
            '<span class="chip">' + r.months + ' bulan</span>' +
            '<span class="chip st-' + (r.paid ? 'lunas' : 'belum') + '">' + (r.paid ? 'Paid' : 'Unpaid') + '</span>' +
            '</div></div>' +
            '<p class="amount">' + fmtRp(r.price) + '</p>' +
            '<div class="item-actions">' + rowActions('r', r.id) + '</div></li>';
        }).join('') + '</ul>';

    return '<header class="page-head"><h1>Bot Rental</h1>' +
      '<p class="muted">Pantau masa sewa bot dan pembayarannya. Sewa yang akan berakhir dalam 7 hari diberi tanda.</p></header>' +
      '<section class="grid">' +
        '<article class="card card--mint"><h2>Active rentals</h2><p class="big">' + aktif + '</p></article>' +
        '<article class="card card--butter"><h2>Expiring soon</h2><p class="big">' + segera + '</p></article>' +
        '<article class="card card--red"><h2>Unpaid</h2><p class="big">' + belumPaid + '</p></article>' +
        '<article class="card card--lift"><h2>' + formHead('r', 'bot rental') + '</h2>' +
          '<form id="rentalForm" class="form-grid" novalidate>' +
            '<label class="field"><span>Bot or package name</span><input class="input" name="name" maxlength="120" value="' + esc(v.name) + '" placeholder="Contoh: Bot reservasi, paket Pro"></label>' +
            '<label class="field"><span>Client (optional)</span><select class="input" name="client">' + clientOpts(v.clientId) + '</select></label>' +
            '<label class="field"><span>Start date</span><input class="input" type="date" name="start" value="' + v.start + '"></label>' +
            '<label class="field"><span>Duration (months, 1–24)</span><input class="input" name="months" type="number" min="1" max="24" step="1" value="' + v.months + '"></label>' +
            '<label class="field"><span>Price (Rp)</span><input class="input" name="price" inputmode="numeric" value="' + (v.price ? esc(String(v.price)) : '') + '" placeholder="Contoh: 300000"></label>' +
            '<label class="check-field"><input type="checkbox" name="paid"' + (v.paid ? ' checked' : '') + '> Paid</label>' +
            '<p class="form-error" role="alert"></p>' +
            formButtons('r', 'Save rental', 'Save changes') +
          '</form></article>' +
        '<article class="card span-2"><h2>Rental list</h2>' + listHTML + '</article>' +
      '</section>';
  }

  /* ---------- Cadangan & impor data ---------- */
  var IMPORT_LABELS = {
    tasks: 'Tugas', events: 'Agenda', transactions: 'Transaksi', courses: 'Mata kuliah', goals: 'Tujuan',
    habits: 'Kebiasaan', programs: 'Work programs', letters: 'Surat', notes: 'Notulen & catatan',
    contacts: 'Kontak', clients: 'Klien', projects: 'Proyek', payments: 'Pembayaran', rentals: 'Sewa bot'
  };
  IMPORT_LABELS.shifts = 'Shifts';
  IMPORT_LABELS.classes = 'Classes';
  var IMPORT_KEYS = Object.keys(IMPORT_LABELS);

  function fmtStamp(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Makassar' }).format(d) + ' WITA';
  }

  function exportData() {
    var out = { app: 'DAYMARK', version: 1, exportedAt: new Date().toISOString() };
    IMPORT_KEYS.forEach(function (k) { out[k] = data[k]; });
    var blob = new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'daymark-cadangan-' + todayStr() + '.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    notify('Backup is downloading.');
  }

  function parseBackup(text) {
    var obj;
    try { obj = JSON.parse(text); } catch (e) { return { error: 'File bukan JSON yang valid.' }; }
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return { error: 'Isi file tidak dikenali.' };
    if (obj.app !== 'DAYMARK' || obj.version !== 1) return { error: 'File ini bukan cadangan DAYMARK versi 1.' };
    var sets = {}, counts = {}, total = 0;
    for (var i = 0; i < IMPORT_KEYS.length; i++) {
      var k = IMPORT_KEYS[i];
      var arr = obj[k];
      if (arr === undefined) { sets[k] = []; counts[k] = 0; continue; }
      if (!Array.isArray(arr)) return { error: 'Data "' + IMPORT_LABELS[k] + '" dalam file rusak.' };
      for (var j = 0; j < arr.length; j++) {
        var r = arr[j];
        if (!r || typeof r !== 'object' || typeof r.id !== 'string' || !r.id) {
          return { error: 'Sebagian data "' + IMPORT_LABELS[k] + '" tidak valid.' };
        }
      }
      sets[k] = arr;
      counts[k] = arr.length;
      total += arr.length;
    }
    return { sets: sets, counts: counts, total: total, exportedAt: obj.exportedAt || '' };
  }

  function handleImportFile(file) {
    if (!file) { ui.importState = null; ui.confirm = null; render(); return; }
    var reader = new FileReader();
    reader.onload = function () {
      var r = parseBackup(String(reader.result));
      ui.importState = r.error
        ? { error: r.error }
        : { sets: r.sets, counts: r.counts, total: r.total, exportedAt: r.exportedAt, name: file.name };
      ui.confirm = null;
      render();
    };
    reader.onerror = function () { ui.importState = { error: 'File tidak bisa dibaca.' }; ui.confirm = null; render(); };
    reader.readAsText(file);
  }

  async function applyImport() {
    var st = ui.importState;
    if (!st || st.error) return;
    var mode = ui.importMode;
    if (mode === 'ganti' && ui.confirm !== 'import') { ui.confirm = 'import'; render(); return; }
    if (data.locked) { notify('Data tersimpan tidak bisa dibaca, impor dibatalkan.', 'error'); return; }
    var backup = {};
    IMPORT_KEYS.forEach(function (k) { backup[k] = data[k].slice(); });
    var added = 0, skipped = 0;
    IMPORT_KEYS.forEach(function (k) {
      var incoming = st.sets[k];
      if (mode === 'ganti') { data[k] = incoming.slice(); added += incoming.length; return; }
      var have = new Set(data[k].map(function (x) { return x.id; }));
      var fresh = incoming.filter(function (x) { return !have.has(x.id); });
      skipped += incoming.length - fresh.length;
      added += fresh.length;
      data[k] = data[k].concat(fresh);
    });
    if (!(await persist())) { IMPORT_KEYS.forEach(function (k) { data[k] = backup[k]; }); render(); return; }
    ui.importState = null;
    ui.confirm = null;
    render();
    notify(mode === 'ganti'
      ? added + ' catatan dimuat dan menggantikan data lama.'
      : added + ' catatan ditambahkan, ' + skipped + ' dilewati karena sudah ada.');
  }

  function importPreviewHTML() {
    var st = ui.importState;
    if (!st) return '';
    if (st.error) return '<p class="form-error" role="alert" style="margin-top:12px">' + esc(st.error) + '</p>';
    var rows = IMPORT_KEYS.filter(function (k) { return st.counts[k] > 0; }).map(function (k) {
      return '<dt>' + IMPORT_LABELS[k] + '</dt><dd>' + st.counts[k] + '</dd>';
    }).join('');
    var mode = ui.importMode;
    var stamp = st.exportedAt && fmtStamp(st.exportedAt) ? ', dibuat ' + fmtStamp(st.exportedAt) : '';
    var actions = ui.confirm === 'import'
      ? '<div class="confirm" role="group" aria-label="Konfirmasi ganti data"><span>Replace all current data? This cannot be undone.</span>' +
        '<button class="btn btn--sm" type="button" data-action="import-apply">Yes, replace</button>' +
        '<button class="btn btn--sm btn--ghost" type="button" data-action="import-cancel">Cancel</button></div>'
      : '<div class="form-actions"><button class="btn" type="button" data-action="import-apply">Apply import</button>' +
        '<button class="btn btn--ghost" type="button" data-action="import-cancel">Cancel</button></div>';
    return '<div style="margin-top:14px">' +
      '<p style="font-size:14px">File: <strong>' + esc(st.name) + '</strong>' + stamp + '</p>' +
      (st.total === 0
        ? '<p class="muted" style="margin-top:8px">File ini tidak berisi data.</p>'
        : '<dl class="defs" style="margin-top:10px">' + rows + '</dl>') +
      '<fieldset class="choices" style="margin-top:14px"><legend>Import mode</legend>' +
        '<label class="choice"><input type="radio" name="importMode" value="gabung"' + (mode === 'gabung' ? ' checked' : '') + '> Merge: add new items, keep existing data</label>' +
        '<label class="choice"><input type="radio" name="importMode" value="ganti"' + (mode === 'ganti' ? ' checked' : '') + '> Replace all: delete current data and load the file</label>' +
      '</fieldset>' +
      '<div style="margin-top:14px">' + actions + '</div></div>';
  }

  function viewPengaturanLengkap() {
    var total = IMPORT_KEYS.reduce(function (s, k) { return s + data[k].length; }, 0);
    return viewPengaturan() +
      '<section class="grid">' +
        '<article class="card card--lift"><h2>Backup</h2>' +
          '<p>Export all data to a JSON file, then import it anytime.</p>' +
          '<p class="muted" style="margin-top:8px;font-size:14px">Saat ini ada ' + total + ' catatan tersimpan di akun kamu.</p>' +
          '<div class="form-actions" style="margin-top:14px"><button class="btn" type="button" data-action="export-data">Export data (JSON)</button></div>' +
        '</article>' +
        '<article class="card card--lift"><h2>Import data</h2>' +
          '<p class="muted">Pick a DAYMARK backup file (.json). Its contents are shown before saving.</p>' +
          '<label class="field" style="margin-top:12px"><span>Backup file</span>' +
            '<input class="input" type="file" id="importFile" accept="application/json,.json"></label>' +
          importPreviewHTML() +
        '</article>' +
        '<article class="card card--lav"><h2>Sync & account</h2>' +
          syncStatusHTML() +
        '</article>' +
      '</section>';
  }

  function viewMendatang() {
    var today = todayStr();
    var all = data.events.filter(function (e) { return (e.endDate || e.date) >= today; })
      .sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : byTime(a, b); });
    var open = all.filter(function (e) { return !e.done; });
    var list = ui.upFilter === 'all' ? all : open;
    var tabs = '<div class="tabs" role="group" aria-label="Filter agenda">' +
      '<button class="tab" type="button" data-action="up-filter" data-val="open" aria-pressed="' + (ui.upFilter !== 'all') + '">Open (' + open.length + ')</button>' +
      '<button class="tab" type="button" data-action="up-filter" data-val="all" aria-pressed="' + (ui.upFilter === 'all') + '">All (' + all.length + ')</button></div>';
    var body = !list.length
      ? emptyBox(all.length ? 'Semua agenda sudah selesai.' : 'Belum ada agenda mendatang. Tambah dari Calendar.')
      : '<ul class="list">' + list.map(function (e) {
          var ongoing = e.date <= today && (e.endDate || e.date) >= today;
          return '<li class="item' + (e.done ? ' is-done' : '') + '"><div class="item-body"><p class="item-title">' + esc(e.title) + '</p><div class="chips">' +
            '<span class="chip chip--date">' + rangeLabel(e) + '</span><span class="chip">' + timeLabel(e) + '</span>' +
            (ongoing ? '<span class="chip st-berjalan">Ongoing</span>' : '') +
            (e.done ? '<span class="chip st-selesai">Done</span>' : '') +
            '</div></div><div class="item-actions">' + doneBtn('e', e) + '</div></li>';
        }).join('') + '</ul>';
    return '<header class="page-head"><h1>Upcoming Agenda</h1>' +
      '<p class="muted">Agenda yang belum lewat, urut dari yang paling dekat. Bisa dicetak untuk dibagikan.</p></header>' +
      '<section class="grid"><article class="card span-2">' +
        '<div class="toolbar" style="justify-content:space-between;align-items:center">' + tabs +
        '<button class="btn btn--ghost btn--sm" type="button" data-action="print">Print</button></div>' +
        body + '</article></section>';
  }

  /* ---------- Beranda ---------- */
  function widget(cls, title, link, body) {
    return '<article class="widget ' + cls + '"><header class="widget-head"><h2>' + title + '</h2>' +
      (link ? '<a class="link-arrow" href="#' + link + '">Open</a>' : '') + '</header>' + body + '</article>';
  }
  function meter(label, val, max, tone) {
    var p = Math.round(val / max * 100);
    return '<div class="meter ' + tone + '"><div class="meta-row"><span>' + label + '</span><b>' + fmtRp(val) + '</b></div>' +
      '<div class="bar"><span style="--p:' + p + '%"></span></div></div>';
  }

  function viewBeranda() {
    var today = todayStr();
    var h = parseInt(new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hour12: false, timeZone: 'Asia/Makassar' }).format(new Date()), 10);
    var greet = h < 11 ? 'Selamat pagi' : h < 15 ? 'Selamat siang' : h < 18 ? 'Selamat sore' : 'Selamat malam';
    var dateStr = new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Makassar' }).format(new Date());
    var byDeadline = function (a, b) { return a.deadline < b.deadline ? -1 : 1; };

    var active = data.tasks.filter(function (t) { return !t.done; });
    var overdue = active.filter(function (t) { return t.deadline && t.deadline < today; });
    var dueToday = active.filter(function (t) { return t.deadline === today; });
    var focus = overdue.concat(dueToday).sort(byDeadline).slice(0, 5);
    var next = active.filter(function (t) { return t.deadline && t.deadline > today; }).sort(byDeadline).slice(0, 3);
    var pct = data.tasks.length ? Math.round((data.tasks.length - active.length) / data.tasks.length * 100) : 0;
    var evToday = eventsOn(today);
    var monthTx = data.transactions.filter(function (x) { return x.date.slice(0, 7) === today.slice(0, 7); });
    var masuk = monthTx.filter(function (x) { return x.type === 'masuk'; }).reduce(function (s, x) { return s + x.amount; }, 0);
    var keluar = monthTx.filter(function (x) { return x.type === 'keluar'; }).reduce(function (s, x) { return s + x.amount; }, 0);

    var hero = '<section class="hero" aria-label="Ringkasan hari ini">' +
      '<div><p class="hero-date">' + dateStr + ' (WITA)</p>' +
      '<h1 class="hero-title">' + greet + '.</h1>' +
      '<p class="muted hero-line">' + (active.length
        ? 'Ada ' + active.length + ' tugas belum selesai. ' + (overdue.length ? overdue.length + ' sudah lewat deadline.' : 'Belum ada yang lewat deadline.')
        : 'Semua tugas sudah selesai. Bisa tambah tugas baru atau santai dulu.') + '</p></div>' +
      '<div class="hero-stats">' +
        '<div class="stat stat--mint"><b>' + active.length + '</b><span>Open tasks</span></div>' +
        '<div class="stat stat--blue"><b>' + evToday.length + '</b><span>Agenda today</span></div>' +
        '<div class="stat stat--red"><b>' + overdue.length + '</b><span>Overdue</span></div>' +
      '</div>' +
      '<div class="hero-wide"><div class="meta-row"><span>Tugas selesai</span><b>' + pct + '%</b></div>' +
        '<div class="bar"><span style="--p:' + pct + '%"></span></div></div>' +
      '</section>';

    var focusBody = focus.length
      ? '<ul class="list">' + focus.map(function (t) {
          var late = t.deadline < today;
          return '<li class="todo-row"><label class="check"><input type="checkbox" data-action="task-toggle" data-id="' + t.id + '">' +
            '<span class="sr-only">Mark done: ' + esc(t.title) + '</span></label>' +
            '<span class="todo-title">' + esc(t.title) + '</span>' +
            '<span class="chip' + (late ? ' chip--late' : '') + '">' + (late ? 'Overdue' : 'Due today') + '</span></li>';
        }).join('') + '</ul>'
      : emptyBox('Tidak ada deadline hari ini. Enjoy it!');
    if (next.length) {
      focusBody += '<p class="section-label">Coming up</p><ul class="list">' + next.map(function (t) {
        return '<li class="todo-row"><span class="todo-title">' + esc(t.title) + '</span><span class="chip">' + dateTag(t.deadline) + '</span></li>';
      }).join('') + '</ul>';
    }

    var agendaBody = evToday.length
      ? '<ul class="list">' + evToday.map(function (e) {
          return '<li class="agenda-row"><span class="time-pill">' + (e.time || 'All day') + '</span><span class="todo-title">' + esc(e.title) + '</span></li>';
        }).join('') + '</ul>'
      : emptyBox('Belum ada agenda hari ini. Tambah dari Calendar.');

    var habitBody = data.habits.length
      ? '<ul class="list">' + data.habits.map(function (hb) {
          var set = new Set(hb.dates || []);
          var days = '';
          for (var i = 6; i >= 0; i--) {
            var key = addDays(today, -i);
            days += '<span class="dot-day' + (set.has(key) ? ' on' : '') + (i === 0 ? ' is-today' : '') + '" title="' + fmtShort(key) + '"></span>';
          }
          var done = set.has(today);
          return '<li class="habit-row"><div><p class="todo-title">' + esc(hb.name) + '</p>' +
            '<div class="dots-week" aria-label="Tujuh hari terakhir">' + days + '</div></div>' +
            '<button class="btn btn--sm ' + (done ? 'btn--on' : 'btn--ghost') + '" type="button" data-action="habit-toggle" data-id="' + hb.id + '" aria-pressed="' + done + '">' +
            (done ? 'Done ✓' : 'Mark today') + '</button></li>';
        }).join('') + '</ul>'
      : emptyBox('Belum ada kebiasaan. Tambah di Goals & Habits.');

    var max = Math.max(masuk, keluar, 1);
    var finBody = monthTx.length
      ? '<p class="big">' + fmtRp(masuk - keluar) + '</p><p class="muted" style="font-size:14px">Saldo bulan ini</p>' +
        meter('Income', masuk, max, 'in') + meter('Expense', keluar, max, 'out')
      : emptyBox('Belum ada transaksi bulan ini.');

    var latestNote = data.notes.slice().sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); })[0];
    var noteInner = latestNote
      ? '<p class="sticky-title">' + esc(latestNote.title) + '</p>' +
        (latestNote.body ? '<p class="sticky-text">' + esc(latestNote.body.slice(0, 140)) + (latestNote.body.length > 140 ? '…' : '') + '</p>' : '') +
        '<p class="sticky-meta">' + NOTE_TYPE[latestNote.type] + ' · ' + fmtShort(latestNote.date) + '</p>'
      : '<p class="sticky-text">Belum ada catatan.</p>';
    var stickyHTML = '<article class="widget w-note sticky"><header class="widget-head"><h2>Latest note</h2>' +
      '<a class="link-arrow" href="#notulen">Open</a></header>' + noteInner + '</article>';

    var goalsBody = data.goals.length
      ? '<ul class="list">' + data.goals.slice(0, 3).map(function (g) {
          var p = Math.max(0, Math.min(100, Number(g.progress) || 0));
          return '<li class="goal-row"><div class="meta-row"><span class="todo-title">' + esc(g.title) + '</span><b>' + p + '%</b></div>' +
            '<div class="bar"><span style="--p:' + p + '%"></span></div></li>';
        }).join('') + '</ul>'
      : emptyBox('Belum ada tujuan. Tambah di Goals & Habits.');

    var rents = data.rentals.map(function (r) { return { r: r, st: rentalState(r) }; })
      .sort(function (a, b) { return a.st.end < b.st.end ? -1 : 1; }).slice(0, 3);
    var rentBody = rents.length
      ? '<ul class="list">' + rents.map(function (x) {
          return '<li class="agenda-row"><div class="todo-title">' + esc(x.r.name) +
            '<div class="muted" style="font-size:13px">' + esc(clientName(x.r.clientId)) + '</div></div>' + rentalChip(x.st) + '</li>';
        }).join('') + '</ul>'
      : emptyBox('Belum ada sewa bot.');

    var todayShifts = shiftsOn(today);
    var todayClasses = classesOn(today);
    var free = freeWindows(today);
    var todayBody = '<p class="todo-title">' + (todayShifts.length ? 'Shift 00.00 – 05.00' : 'Tidak ada shift hari ini.') + '</p>' +
      (todayClasses.length
        ? '<ul class="list">' + todayClasses.map(function (c) {
            return '<li class="agenda-row"><span class="time-pill">' + c.start + ' – ' + c.end + '</span><span class="todo-title">' + esc(c.name) + '</span></li>';
          }).join('') + '</ul>'
        : '<p class="muted">Tidak ada kuliah hari ini.</p>') +
      '<p class="section-label">Waktu luang (07.00–22.00)</p>' +
      (free.length
        ? '<div class="chips">' + free.map(function (w) { return '<span class="chip st-selesai">' + w + '</span>'; }).join('') + '</div>'
        : '<p class="muted">Tidak ada waktu luang yang cukup.</p>');

    return hero + '<section class="bento">' +
      widget('w-focus', 'Focus today', 'tugas', focusBody) +
      widget('w-agenda', 'Today’s agenda', 'kalender', agendaBody) +
      widget('w-habit', 'Habits', 'tujuan', habitBody) +
      widget('w-fin', 'Finance', 'keuangan', finBody) +
      stickyHTML +
      widget('w-goals', 'Goals', 'tujuan', goalsBody) +
      widget('w-today', 'Today: work & class', 'kerja', todayBody) +
      widget('w-rent', 'Bot rental', 'sewabot', rentBody) +
      '</section>';
  }

  /* ---------- Pengaturan ---------- */
  function viewPlaceholder(m) {
    return '<header class="page-head"><h1>' + m.label + '</h1></header>' +
      '<section class="grid"><article class="card card--lav"><h2>Coming soon</h2>' +
      '<p>Modul ' + m.label + ' dijadwalkan di Fase ' + m.phase + '. Di versi ini menu ini hanya sebagai tempat navigasi, belum punya fungsi.</p>' +
      '</article></section>';
  }

  function viewPengaturan() {
    return '<header class="page-head"><h1>Settings</h1><p class="muted">Atur tampilan dan lihat pengaturan default aplikasi.</p></header>' +
      '<section class="grid">' +
        '<article class="card card--lift"><fieldset class="choices"><legend>Theme</legend>' +
          '<label class="choice"><input type="radio" name="theme" value="light"> Light</label>' +
          '<label class="choice"><input type="radio" name="theme" value="dark"> Dark</label>' +
          '<label class="choice"><input type="radio" name="theme" value="system"> Follow system</label>' +
          '</fieldset><p class="muted" id="themeStatus" role="status" style="margin-top:12px;font-size:14px"></p></article>' +
        '<article class="card card--butter"><h2>Default settings</h2><dl class="defs">' +
          '<dt>Language</dt><dd>Bahasa Indonesia</dd>' +
          '<dt>Time zone</dt><dd>Asia/Makassar (WITA)</dd>' +
          '<dt>Currency</dt><dd>IDR (Rupiah)</dd>' +
          '<dt>Date format</dt><dd>DD/MM/YYYY</dd></dl>' +
          '<p style="margin-top:14px;font-size:14px">Settings can’t be changed in the app yet.</p></article>' +
      '</section>';
  }

  var VIEWS = {
    beranda: viewBeranda, tugas: viewTugas, kalender: viewKalender, keuangan: viewKeuangan,
    akademik: viewAkademik, tujuan: viewTujuan, hima: viewHima, sekretariat: viewSekretariat,
    notulen: viewNotulen, kontak: viewKontak, bisnis: viewBisnis, sewabot: viewSewaBot, mendatang: viewMendatang, kerja: viewKerja,
    pengaturan: viewPengaturanLengkap
  };
  var SUBMITS = {
    taskForm: submitTask, eventForm: submitEvent, txForm: submitTx, courseForm: submitCourse,
    goalForm: submitGoal, habitForm: submitHabit, programForm: submitProgram, letterForm: submitLetter,
    noteForm: submitNote, contactForm: submitContact, clientForm: submitClient, projectForm: submitProject,
    paymentForm: submitPayment, rentalForm: submitRental, loginForm: submitLogin, shiftForm: submitShift, classForm: submitClass
  };

  /* ---------- Routing & render ---------- */
  function currentModule() {
    var id = location.hash.slice(1);
    return MODULES.filter(function (m) { return m.id === id; })[0] || MODULES[0];
  }
  function markActive(id) {
    document.querySelectorAll('[data-nav]').forEach(function (a) {
      if (a.dataset.nav === id) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  }
  function render() {
    var m = currentModule();
    if (!session) { content.innerHTML = viewLogin(); return; }
    if (!loaded) { content.innerHTML = loadError ? viewLoadError() : viewLoading(); return; }
    content.innerHTML = VIEWS[m.id] ? VIEWS[m.id]() : viewPlaceholder(m);
    if (m.id === 'pengaturan') applyTheme();
    if (ui.edit) {
      var form = document.getElementById(FORM_OF[ui.edit.kind]);
      var first = form && form.querySelector('input, select, textarea');
      if (first) first.focus();
    }
  }
  function route() {
    var m = currentModule();
    $('#pageTitle').textContent = m.label;
    document.title = m.label + ' · DAYMARK';
    markActive(m.id);
    ui.edit = null;
    ui.confirm = null;
    closeSheet();
    render();
  }
  window.addEventListener('hashchange', route);

  /* ---------- Navigasi kalender ---------- */
  function shiftMonth(n) {
    var d = parseDay(ui.month);
    d = new Date(d.getFullYear(), d.getMonth() + n, 1);
    ui.month = fmtKey(d);
    ui.selected = ui.month;
    render();
  }
  function moveDay(n) {
    ui.selected = addDays(ui.selected, n);
    ui.month = ui.selected.slice(0, 8) + '01';
    render();
  }

  /* ---------- Delegasi event ---------- */
  content.addEventListener('click', function (e) {
    var el = e.target.closest('[data-action]');
    if (!el) return;
    var id = el.dataset.id;
    var kind = el.dataset.kind;
    switch (el.dataset.action) {
      case 'edit': ui.edit = { kind: kind, id: id }; ui.confirm = null; render(); break;
      case 'cancel-edit': ui.edit = null; render(); break;
      case 'del-ask': ui.confirm = kind + ':' + id; render(); break;
      case 'del-no': ui.confirm = null; render(); break;
      case 'del-yes': removeItem(kind, id); break;
      case 'habit-toggle': toggleHabit(id); break;
      case 'biz-tab': ui.bizTab = el.dataset.tab; ui.edit = null; render(); break;
      case 'day-select': ui.selected = el.dataset.date; ui.month = ui.selected.slice(0, 8) + '01'; render(); break;
      case 'day-prev': moveDay(-1); break;
      case 'day-next': moveDay(1); break;
      case 'cal-prev': shiftMonth(-1); break;
      case 'cal-next': shiftMonth(1); break;
      case 'export-data': exportData(); break;
      case 'import-apply': applyImport(); break;
      case 'import-cancel': ui.importState = null; ui.confirm = null; render(); break;
      case 'retry': boot(); break;
      case 'logout': logout(); break;
      case 'cal-view': ui.calView = el.dataset.view; render(); break;
      case 'done-toggle': toggleDone(kind, id); break;
      case 'up-filter': ui.upFilter = el.dataset.val; render(); break;
      case 'print': window.print(); break;
      case 'cal-today': ui.selected = todayStr(); ui.month = ui.selected.slice(0, 8) + '01'; render(); break;
    }
  });
  content.addEventListener('change', function (e) {
    var t = e.target;
    if (t.id === 'importFile') { handleImportFile(t.files && t.files[0]); return; }
    if (t.name === 'importMode') { ui.importMode = t.value; ui.confirm = null; render(); return; }
    if (t.dataset.action === 'task-toggle') { toggleTask(t.dataset.id); return; }
    if (t.dataset.filter === 'finMonth') { if (t.value) { ui.finMonth = t.value; render(); } return; }
    if (t.dataset.filter) {
      var k = t.dataset.filter;
      if (k in ui.filter) ui.filter[k] = t.value; else ui[k] = t.value;
      render();
      return;
    }
    if (t.name === 'theme') setPref(t.value);
  });
  // Pencarian kontak: menyaring baris yang sudah ada tanpa menggambar ulang halaman
  content.addEventListener('input', function (e) {
    if (!e.target.hasAttribute('data-search-input')) return;
    var q = e.target.value.trim().toLowerCase();
    content.querySelectorAll('[data-searchable]').forEach(function (li) {
      li.hidden = q !== '' && li.dataset.search.indexOf(q) < 0;
    });
  });
  content.addEventListener('submit', function (e) {
    e.preventDefault();
    var handler = SUBMITS[e.target.id];
    if (!handler) return;
    var btn = e.target.querySelector('button[type="submit"]');
    if (btn) btn.disabled = true;
    Promise.resolve(handler(e.target)).finally(function () { if (btn) btn.disabled = false; });
  });

  /* ---------- Sheet "Lainnya" (mobile) ---------- */
  function openSheet() {
    sheetBackdrop.classList.add('open');
    moreBtn.setAttribute('aria-expanded', 'true');
    sheetBackdrop.querySelector('a').focus();
  }
  function closeSheet() {
    if (!sheetBackdrop.classList.contains('open')) return;
    sheetBackdrop.classList.remove('open');
    moreBtn.setAttribute('aria-expanded', 'false');
  }
  moreBtn.addEventListener('click', openSheet);
  $('#closeSheet').addEventListener('click', closeSheet);
  sheetBackdrop.addEventListener('click', function (e) { if (e.target === sheetBackdrop) closeSheet(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeSheet(); });

  /* ---------- Mulai ---------- */
  boot();
})();
