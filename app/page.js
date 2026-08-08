'use client';

import React, { useState, useEffect } from 'react';
import { ClipboardCheck, PackageCheck, Car, ListOrdered, CheckCircle2 } from 'lucide-react';

export default function Home() {
  const [activeTab, setActiveTab] = useState('cek-unit');
  const [submissions, setSubmissions] = useState([]);
  const [toast, setToast] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('unit_requests');
    if (saved) setSubmissions(JSON.parse(saved));
  }, []);

  const showNotification = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const handleSave = (type, data) => {
    const newEntry = {
      id: 'REQ-' + Date.now().toString().slice(-6),
      type,
      data,
      status: 'Pending',
      createdAt: new Date().toLocaleString('id-ID'),
    };
    const updated = [newEntry, ...submissions];
    setSubmissions(updated);
    localStorage.setItem('unit_requests', JSON.stringify(updated));
    showNotification('Pengajuan berhasil dikirim!');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {toast && (
        <div className="fixed top-5 right-5 z-50 flex items-center gap-2 bg-emerald-600 text-white px-4 py-3 rounded-xl shadow-lg border border-emerald-500 animate-bounce">
          <CheckCircle2 size={20} />
          <span className="font-medium text-sm">{toast}</span>
        </div>
      )}

      <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600 rounded-lg">
              <Car className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">Portal Operasional Unit</h1>
              <p className="text-xs text-slate-400">Pengajuan Cek, Pengambilan Barang & Penyerahan Unit</p>
            </div>
          </div>
          <div className="text-xs bg-slate-800 px-3 py-1.5 rounded-full border border-slate-700 text-slate-300">
            Total Pengajuan: <span className="font-bold text-blue-400">{submissions.length}</span>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-wrap gap-2 mb-8 bg-white p-1.5 rounded-2xl shadow-sm border border-slate-200">
          <TabButton id="cek-unit" label="1. Form Cek Unit" icon={<ClipboardCheck size={18} />} activeTab={activeTab} setActiveTab={setActiveTab} />
          <TabButton id="ambil-barang" label="2. Pengambilan Barang" icon={<PackageCheck size={18} />} activeTab={activeTab} setActiveTab={setActiveTab} />
          <TabButton id="ambil-unit" label="3. Serah/Ambil Unit" icon={<Car size={18} />} activeTab={activeTab} setActiveTab={setActiveTab} />
          <TabButton id="riwayat" label="Daftar Pengajuan" icon={<ListOrdered size={18} />} activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>

        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200">
          {activeTab === 'cek-unit' && <FormCekUnit onSubmit={(data) => handleSave('Cek Unit', data)} />}
          {activeTab === 'ambil-barang' && <FormAmbilBarang onSubmit={(data) => handleSave('Pengambilan Barang', data)} />}
          {activeTab === 'ambil-unit' && <FormAmbilUnit onSubmit={(data) => handleSave('Pengambilan Unit', data)} />}
          {activeTab === 'riwayat' && <DaftarPengajuan items={submissions} />}
        </div>
      </main>
    </div>
  );
}

function TabButton({ id, label, icon, activeTab, setActiveTab }) {
  const active = activeTab === id;
  return (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex-1 min-w-[160px] flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-semibold transition-all ${
        active
          ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

function FormCekUnit({ onSubmit }) {
  const [form, setForm] = useState({ namaPemohon: '', platNomor: '', merekModel: '', tanggalCek: '', catatanKeluhan: '', urgensi: 'Normal' });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm({ namaPemohon: '', platNomor: '', merekModel: '', tanggalCek: '', catatanKeluhan: '', urgensi: 'Normal' });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="border-b border-slate-100 pb-4">
        <h2 className="text-lg font-bold text-slate-900">Formulir Pengajuan Cek Unit</h2>
        <p className="text-xs text-slate-500">Isi data unit yang memerlukan inspeksi atau pengecekan kondisi.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Pemohon / Inspector</label>
          <input required type="text" className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Contoh: Budi Santoso" value={form.namaPemohon} onChange={(e) => setForm({ ...form, namaPemohon: e.target.value })} />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Plat Nomor / No. Polisi</label>
          <input required type="text" className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none uppercase" placeholder="Contoh: B 1234 CD" value={form.platNomor} onChange={(e) => setForm({ ...form, platNomor: e.target.value })} />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Merek & Tipe Vehicle</label>
          <input required type="text" className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Contoh: Toyota Avanza 1.5 G" value={form.merekModel} onChange={(e) => setForm({ ...form, merekModel: e.target.value })} />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Rencana Tanggal Pengecekan</label>
          <input required type="date" className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none" value={form.tanggalCek} onChange={(e) => setForm({ ...form, tanggalCek: e.target.value })} />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">Tingkat Urgensi</label>
        <select className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none" value={form.urgensi} onChange={(e) => setForm({ ...form, urgensi: e.target.value })}>
          <option value="Rendah">Rendah (Rutin)</option>
          <option value="Normal">Normal</option>
          <option value="Tinggi">Tinggi (Darurat / Siap Lelang)</option>
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">Catatan / Detail Bagian yang Dicek</label>
        <textarea rows={3} className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Tuliskan bagian spesifik yang perlu dicek (e.g. Mesin, Kelistrikan, Bodi)..." value={form.catatanKeluhan} onChange={(e) => setForm({ ...form, catatanKeluhan: e.target.value })} />
      </div>

      <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-xl transition-all shadow-md shadow-blue-500/20">Kirim Pengajuan Cek Unit</button>
    </form>
  );
}

function FormAmbilBarang({ onSubmit }) {
  const [form, setForm] = useState({ namaPengambil: '', platNomor: '', daftarBarang: '', alasanAmbil: '', tanggalBarang: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm({ namaPengambil: '', platNomor: '', daftarBarang: '', alasanAmbil: '', tanggalBarang: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="border-b border-slate-100 pb-4">
        <h2 className="text-lg font-bold text-slate-900">Formulir Pengambilan Barang Unit</h2>
        <p className="text-xs text-slate-500">Izin ambil atribut, sparepart, atau barang pribadi dari dalam unit.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Pengambil / Pihak Terkait</label>
          <input required type="text" className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Nama lengkap pengambil" value={form.namaPengambil} onChange={(e) => setForm({ ...form, namaPengambil: e.target.value })} />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Plat Nomor Unit</label>
          <input required type="text" className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none uppercase" placeholder="Contoh: B 5678 EFG" value={form.platNomor} onChange={(e) => setForm({ ...form, platNomor: e.target.value })} />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Tanggal Pengambilan</label>
          <input required type="date" className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none" value={form.tanggalBarang} onChange={(e) => setForm({ ...form, tanggalBarang: e.target.value })} />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Kategori / Tujuan</label>
          <input type="text" className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none" placeholder="e.g. Dokumen Pribadi / Sparepart / Aksesoris" value={form.alasanAmbil} onChange={(e) => setForm({ ...form, alasanAmbil: e.target.value })} />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">Rincian Barang yang Diambil</label>
        <textarea required rows={3} className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Sebutkan detail barang (e.g. 1 Kunci Serep, STNK Asli, Dongkrak)..." value={form.daftarBarang} onChange={(e) => setForm({ ...form, daftarBarang: e.target.value })} />
      </div>

      <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-xl transition-all shadow-md shadow-blue-500/20">Kirim Permohonan Ambil Barang</button>
    </form>
  );
}

function FormAmbilUnit({ onSubmit }) {
  const [form, setForm] = useState({ namaPenerima: '', noKTP: '', platNomor: '', lokasiPool: '', tanggalKeluar: '', noSuratJalan: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm({ namaPenerima: '', noKTP: '', platNomor: '', lokasiPool: '', tanggalKeluar: '', noSuratJalan: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="border-b border-slate-100 pb-4">
        <h2 className="text-lg font-bold text-slate-900">Formulir Serah Terima / Pengambilan Unit</h2>
        <p className="text-xs text-slate-500">Izin pengeluaran unit kendaraan dari area pool/lokasi penyimpanan.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Penerima / Driver</label>
          <input required type="text" className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Nama penerima unit" value={form.namaPenerima} onChange={(e) => setForm({ ...form, namaPenerima: e.target.value })} />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">No. KTP / Identitas</label>
          <input required type="text" className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none" placeholder="3271xxxxxxxxxxxx" value={form.noKTP} onChange={(e) => setForm({ ...form, noKTP: e.target.value })} />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Plat Nomor / No. Polisi Unit</label>
          <input required type="text" className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none uppercase" placeholder="Contoh: B 9999 XYZ" value={form.platNomor} onChange={(e) => setForm({ ...form, platNomor: e.target.value })} />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Lokasi Pool Asal</label>
          <input required type="text" className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none" placeholder="e.g. Pool Jakarta / Pool Makassar" value={form.lokasiPool} onChange={(e) => setForm({ ...form, lokasiPool: e.target.value })} />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Tanggal Keluar Unit</label>
          <input required type="date" className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none" value={form.tanggalKeluar} onChange={(e) => setForm({ ...form, tanggalKeluar: e.target.value })} />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">No. Surat Jalan / BA (Opsional)</label>
          <input type="text" className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none" placeholder="e.g. SJ-2026-001" value={form.noSuratJalan} onChange={(e) => setForm({ ...form, noSuratJalan: e.target.value })} />
        </div>
      </div>

      <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-xl transition-all shadow-md shadow-blue-500/20">Konfirmasi & Kirim Pengambilan Unit</button>
    </form>
  );
}

function DaftarPengajuan({ items }) {
  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-sm text-slate-500">Belum ada data pengajuan yang tersimpan.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="border-b border-slate-100 pb-4">
        <h2 className="text-lg font-bold text-slate-900">Daftar Riwayat Pengajuan</h2>
        <p className="text-xs text-slate-500">Data tersimpan secara otomatis pada sistem lokal Anda.</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
              <th className="p-3">ID Pengajuan</th>
              <th className="p-3">Tipe Form</th>
              <th className="p-3">Plat / Unit</th>
              <th className="p-3">Pemohon / Driver</th>
              <th className="p-3">Tanggal Input</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {items.map((item) => (
              <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                <td className="p-3 font-mono text-slate-500">{item.id}</td>
                <td className="p-3 font-medium text-slate-900">{item.type}</td>
                <td className="p-3 uppercase font-bold text-blue-600">{item.data.platNomor || '-'}</td>
                <td className="p-3 text-slate-700">{item.data.namaPemohon || item.data.namaPengambil || item.data.namaPenerima || '-'}</td>
                <td className="p-3 text-slate-500">{item.createdAt}</td>
                <td className="p-3">
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-amber-100 text-amber-700">{item.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}