"use client";
import React, { useState, useEffect } from 'react';
import { Users, Calendar, Clock, BookOpen, BarChart3, Menu, X, Search, Plus, Edit2, Trash2, Download, TrendingUp, Award, CheckCircle, XCircle, Filter, RefreshCw, Settings, Bell, Sun, SunMedium, SunDim, ChevronRight, Home, UserCircle, ClipboardList, FileText } from 'lucide-react';

// Interface types
interface Jurusan {
  kode: string;
  nama: string;
  color: string;
  day: number;
}

interface JadwalSholat {
  id: number;
  nama_sholat: string;
  waktu_mulai: string;
  waktu_selesai: string;
  hari: number[];
  jurusan: string;
  kelas: string;
}

interface Siswa {
  id_siswa: number;
  nis: string;
  nama_siswa: string;
  jenis_kelamin: string;
  kelas: string;
  jurusan: string;
  id_kelas: number;
}

interface Absensi {
  id_absen: number;
  id_siswa: number;
  id_sholat: number;
  status: string;
  deskripsi: string;
  created_at: string;
}

interface FormData {
  id?: number;
  nama_sholat?: string;
  waktu_mulai?: string;
  waktu_selesai?: string;
  hari?: number[];
  jurusan?: string;
  kelas?: string;
  nis?: string;
  nama_siswa?: string;
  jenis_kelamin?: string;
  kelas_siswa?: string;
  status?: string;
  deskripsi?: string;
  id_siswa?: number;
  id_sholat?: number;
}

export default function AbsensiSholatMobile() {
  const [currentPage, setCurrentPage] = useState<'dashboard' | 'jadwal' | 'siswa' | 'absensi' | 'laporan'>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState<'jadwal' | 'siswa' | 'absensi' | null>(null);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [filterKelas, setFilterKelas] = useState('all');
  const [filterJurusan, setFilterJurusan] = useState('all');

  const [jadwalSholat, setJadwalSholat] = useState<JadwalSholat[]>([
    { 
      id: 1, 
      nama_sholat: 'Dhuha', 
      waktu_mulai: '07:00', 
      waktu_selesai: '08:00',
      hari: [1, 2, 3, 4, 5],
      jurusan: 'all',
      kelas: '10,11'
    },
    { 
      id: 2, 
      nama_sholat: 'Dhuhr', 
      waktu_mulai: '12:00', 
      waktu_selesai: '13:00',
      hari: [1, 2, 3, 4, 5],
      jurusan: 'all',
      kelas: '10,11'
    },
    { 
      id: 3, 
      nama_sholat: 'Jumat', 
      waktu_mulai: '12:00', 
      waktu_selesai: '13:00',
      hari: [5],
      jurusan: 'all',
      kelas: '10,11'
    }
  ]);

  const jurusanList: Jurusan[] = [
    { kode: 'RPL', nama: 'Rekayasa Perangkat Lunak', color: 'from-blue-500 to-blue-600', day: 1 },
    { kode: 'TKJ', nama: 'Teknik Komputer & Jaringan', color: 'from-green-500 to-green-600', day: 2 },
    { kode: 'DKV', nama: 'Desain Komunikasi Visual', color: 'from-purple-500 to-purple-600', day: 3 },
    { kode: 'ANI', nama: 'Animasi', color: 'from-pink-500 to-pink-600', day: 4 },
    { kode: 'BRC', nama: 'Broadcasting', color: 'from-orange-500 to-orange-600', day: 5 },
    { kode: 'MT', nama: 'Mekatronika', color: 'from-red-500 to-red-600', day: 6 },
    { kode: 'AV', nama: 'Audio Video', color: 'from-indigo-500 to-indigo-600', day: 0 },
    { kode: 'EI', nama: 'Elektronika Industri', color: 'from-teal-500 to-teal-600', day: 1 }
  ];

  const getJurusanHariIni = (): Jurusan => {
    const today = new Date().getDay();
    const jurusan = jurusanList.find(j => j.day === today);
    return jurusan || jurusanList[0];
  };

  const jurusanHariIni = getJurusanHariIni();

  const generateSiswaData = (): Siswa[] => {
    const data: Siswa[] = [];
    let id = 1;
    jurusanList.forEach(jurusan => {
      for (let kelas = 10; kelas <= 12; kelas++) {
        for (let i = 1; i <= 33; i++) {
          data.push({
            id_siswa: id++,
            nis: `${2020 + (12 - kelas)}${jurusan.kode}${String(i).padStart(3, '0')}`,
            nama_siswa: `Siswa ${jurusan.kode} ${i}`,
            jenis_kelamin: i % 2 === 0 ? 'Laki-laki' : 'Perempuan',
            kelas: `${kelas} ${jurusan.kode}`,
            jurusan: jurusan.kode,
            id_kelas: id
          });
        }
      }
    });
    return data;
  };

  const [siswaData, setSiswaData] = useState<Siswa[]>(generateSiswaData());

  const generateAbsensiHariIni = (): Absensi[] => {
    const siswaJurusanHariIni = siswaData.filter(s => s.jurusan === jurusanHariIni.kode);
    return siswaJurusanHariIni.map((siswa, idx) => ({
      id_absen: idx + 1,
      id_siswa: siswa.id_siswa,
      id_sholat: 1,
      status: Math.random() > 0.15 ? 'Hadir' : (Math.random() > 0.5 ? 'Izin' : 'Sakit'),
      deskripsi: '',
      created_at: new Date().toISOString()
    }));
  };

  const [absensiData, setAbsensiData] = useState<Absensi[]>(generateAbsensiHariIni());
  const [formData, setFormData] = useState<FormData>({});

  const siswaJurusanHariIni = siswaData.filter(s => s.jurusan === jurusanHariIni.kode);
  const totalSiswaHariIni = siswaJurusanHariIni.length;
  const totalHadirHariIni = absensiData.filter(a => a.status === 'Hadir').length;
  const totalIzinHariIni = absensiData.filter(a => a.status === 'Izin').length;
  const totalSakitHariIni = absensiData.filter(a => a.status === 'Sakit').length;
  const persentaseKehadiran = totalSiswaHariIni > 0 ? ((totalHadirHariIni / totalSiswaHariIni) * 100).toFixed(1) : 0;

  const getJadwalTerdekat = (): JadwalSholat | null => {
    const now = new Date();
    const currentDay = now.getDay();
    const currentTime = now.getHours() * 60 + now.getMinutes();

    const jadwalHariIni = jadwalSholat.filter(j => j.hari.includes(currentDay));
    const jadwalKelas1011 = jadwalHariIni.filter(j => {
      const kelasArray = j.kelas.split(',').map(k => k.trim());
      return kelasArray.includes('10') || kelasArray.includes('11');
    });

    jadwalKelas1011.sort((a, b) => {
      const [jamA, menitA] = a.waktu_mulai.split(':').map(Number);
      const [jamB, menitB] = b.waktu_mulai.split(':').map(Number);
      return (jamA * 60 + menitA) - (jamB * 60 + menitB);
    });

    const jadwalTerdekat = jadwalKelas1011.find(j => {
      const [jam, menit] = j.waktu_mulai.split(':').map(Number);
      const waktuMulai = jam * 60 + menit;
      return waktuMulai <= currentTime;
    });

    return jadwalTerdekat || null;
  };

  const jadwalTerdekat = getJadwalTerdekat();

  const handleOpenModal = (type: 'jadwal' | 'siswa' | 'absensi', item: any = null) => {
    setModalType(type);
    setSelectedItem(item);
    setFormData(item || {});
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedItem(null);
    setFormData({});
  };

  const handleSave = () => {
    if (modalType === 'jadwal') {
      if (selectedItem) {
        setJadwalSholat(jadwalSholat.map(j => 
          j.id === selectedItem.id ? { ...formData as JadwalSholat, id: selectedItem.id } : j
        ));
      } else {
        const newId = Math.max(...jadwalSholat.map(j => j.id), 0) + 1;
        setJadwalSholat([...jadwalSholat, { ...formData as JadwalSholat, id: newId }]);
      }
    } else if (modalType === 'siswa') {
      if (selectedItem) {
        setSiswaData(siswaData.map(s => s.id_siswa === selectedItem.id_siswa ? { ...formData as Siswa, id_siswa: selectedItem.id_siswa } : s));
      } else {
        setSiswaData([...siswaData, { ...formData as Siswa, id_siswa: siswaData.length + 1 }]);
      }
    } else if (modalType === 'absensi') {
      const existingAbsen = absensiData.find(a => a.id_siswa === (formData as Absensi).id_siswa);
      if (existingAbsen) {
        setAbsensiData(absensiData.map(a => 
          a.id_siswa === (formData as Absensi).id_siswa ? { ...a, status: (formData as Absensi).status || 'Hadir', deskripsi: (formData as Absensi).deskripsi || '' } : a
        ));
      } else {
        const newAbsen: Absensi = { 
          id_absen: absensiData.length + 1,
          id_siswa: (formData as Absensi).id_siswa || 0,
          id_sholat: (formData as Absensi).id_sholat || 1,
          status: (formData as Absensi).status || 'Hadir',
          deskripsi: (formData as Absensi).deskripsi || '',
          created_at: new Date().toISOString()
        };
        setAbsensiData([...absensiData, newAbsen]);
      }
    }
    handleCloseModal();
  };

  const handleDelete = (type: 'jadwal' | 'siswa', id: number) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus data ini?')) {
      if (type === 'jadwal') {
        setJadwalSholat(jadwalSholat.filter(j => j.id !== id));
      } else if (type === 'siswa') {
        setSiswaData(siswaData.filter(s => s.id_siswa !== id));
      }
    }
  };

  const renderDashboard = () => (
    <div className="space-y-4">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-5 text-white shadow-lg">
        <div>
          <h1 className="text-xl font-bold mb-1">Dashboard</h1>
          <p className="text-blue-100 text-xs">{new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' })}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white rounded-xl p-4 shadow-md border-l-4 border-blue-500 active:scale-95 transition">
          <div className="flex flex-col">
            <p className="text-gray-500 text-xs font-medium mb-1">Total Siswa</p>
            <p className="text-2xl font-bold text-gray-800">{siswaData.length}</p>
            <Users className="w-8 h-8 text-blue-500 opacity-80 self-end mt-2" />
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-md border-l-4 border-green-500 active:scale-95 transition">
          <div className="flex flex-col">
            <p className="text-gray-500 text-xs font-medium mb-1">Hadir</p>
            <p className="text-2xl font-bold text-green-600">{totalHadirHariIni}</p>
            <CheckCircle className="w-8 h-8 text-green-500 opacity-80 self-end mt-2" />
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-md border-l-4 border-yellow-500 active:scale-95 transition">
          <div className="flex flex-col">
            <p className="text-gray-500 text-xs font-medium mb-1">Izin/Sakit</p>
            <p className="text-2xl font-bold text-yellow-600">{totalIzinHariIni + totalSakitHariIni}</p>
            <Clock className="w-8 h-8 text-yellow-500 opacity-80 self-end mt-2" />
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-md border-l-4 border-purple-500 active:scale-95 transition">
          <div className="flex flex-col">
            <p className="text-gray-500 text-xs font-medium mb-1">Kehadiran</p>
            <p className="text-2xl font-bold text-purple-600">{persentaseKehadiran}%</p>
            <TrendingUp className="w-8 h-8 text-purple-500 opacity-80 self-end mt-2" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md p-4">
        <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-3">
          <Calendar className="w-5 h-5 text-blue-600" />
          Jadwal Terdekat
        </h2>
        {jadwalTerdekat ? (
          <div className="border border-gray-200 rounded-lg p-3 active:scale-95 transition">
            <div className="flex items-center gap-2 mb-2">
              {jadwalTerdekat.nama_sholat === 'Dhuha' && <SunDim className="w-5 h-5 text-blue-600" />}
              {jadwalTerdekat.nama_sholat === 'Dhuhr' && <SunMedium className="w-5 h-5 text-green-600" />}
              {jadwalTerdekat.nama_sholat === 'Jumat' && <Sun className="w-5 h-5 text-purple-600" />}
              <h3 className="font-bold text-base text-gray-800">{jadwalTerdekat.nama_sholat}</h3>
            </div>
            <p className="text-xs text-gray-600 mb-1">
              <span className="font-medium">Waktu:</span> {jadwalTerdekat.waktu_mulai} - {jadwalTerdekat.waktu_selesai}
            </p>
            <p className="text-xs text-gray-600">
              <span className="font-medium">Kelas:</span> {jadwalTerdekat.kelas}
            </p>
          </div>
        ) : (
          <p className="text-gray-500 text-center py-3 text-sm">Tidak ada jadwal</p>
        )}
      </div>

      <div className={`bg-gradient-to-r ${jurusanHariIni.color} rounded-xl p-4 text-white shadow-md active:scale-95 transition`}>
        <p className="text-xs opacity-90 mb-1">Giliran Hari Ini</p>
        <h2 className="text-xl font-bold">{jurusanHariIni.nama}</h2>
        <p className="text-sm mt-1">({jurusanHariIni.kode})</p>
      </div>

      <div className="bg-white rounded-xl shadow-md p-4">
        <h2 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-blue-600" />
          Absensi Terbaru
        </h2>
        <div className="space-y-2">
          {absensiData.slice(0, 5).map(absen => {
            const siswa = siswaData.find(s => s.id_siswa === absen.id_siswa);
            return (
              <div key={absen.id_absen} className="border border-gray-100 rounded-lg p-3 active:scale-95 transition">
                <div className="flex justify-between items-start mb-1">
                  <div className="flex-1">
                    <p className="font-medium text-sm text-gray-800">{siswa?.nama_siswa}</p>
                    <p className="text-xs text-gray-500">{siswa?.kelas}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    absen.status === 'Hadir' ? 'bg-green-100 text-green-700' :
                    absen.status === 'Izin' ? 'bg-yellow-100 text-yellow-700' :
                    absen.status === 'Sakit' ? 'bg-blue-100 text-blue-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {absen.status}
                  </span>
                </div>
                <p className="text-xs text-gray-400">
                  {new Date(absen.created_at).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderJadwal = () => (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Jadwal Sholat</h1>
        <button 
          onClick={() => handleOpenModal('jadwal')}
          className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-2 rounded-xl shadow-lg active:scale-95 transition"
        >
          <Plus className="w-5 h-5" />
          <span className="text-sm font-medium">Tambah</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-md p-4">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-blue-600" />
            Sholat Dhuha
          </h2>
          <button 
            onClick={() => handleOpenModal('jadwal', jadwalSholat.find(j => j.nama_sholat === 'Dhuha'))}
            className="text-blue-600 p-2 active:scale-95 transition"
          >
            <Edit2 className="w-4 h-4" />
          </button>
        </div>
        <div className="space-y-2">
          {['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'].map((hari, index) => {
            const jurusanHari = jurusanList.find(j => j.day === index + 1);
            return (
              <div key={index} className="flex justify-between items-center border-b border-gray-100 pb-2">
                <span className="text-sm font-medium text-gray-700">{hari}</span>
                {jurusanHari && (
                  <span className="px-2 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
                    {jurusanHari.kode}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="space-y-3">
        {jadwalSholat.filter(j => j.nama_sholat !== 'Dhuha').map(jadwal => {
          const hariNames = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
          const hariStr = jadwal.hari.map(d => hariNames[d]).join(', ');
          const Icon = jadwal.nama_sholat === 'Dhuhr' ? SunMedium : Sun;

          return (
            <div key={jadwal.id} className="bg-white rounded-xl shadow-md p-4 border border-gray-200 active:scale-95 transition">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${jadwal.nama_sholat === 'Dhuhr' ? 'bg-green-100 text-green-600' : 'bg-purple-100 text-purple-600'}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-gray-800">{jadwal.nama_sholat}</h3>
                    <p className="text-xs text-gray-500">{hariStr}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => handleOpenModal('jadwal', jadwal)}
                    className="text-blue-600 p-2 active:scale-95 transition"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => handleDelete('jadwal', jadwal.id)}
                    className="text-red-600 p-2 active:scale-95 transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-gray-600">Waktu:</span>
                  <span className="font-medium">{jadwal.waktu_mulai} - {jadwal.waktu_selesai}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Kelas:</span>
                  <span className="font-medium">{jadwal.kelas}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderSiswa = () => {
    const filteredSiswa = siswaData.filter(s => {
      const matchSearch = s.nama_siswa.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         s.nis.includes(searchTerm);
      const matchJurusan = filterJurusan === 'all' || s.jurusan === filterJurusan;
      const matchKelas = filterKelas === 'all' || s.kelas.includes(filterKelas);
      return matchSearch && matchJurusan && matchKelas;
    });

    return (
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">Data Siswa</h1>
          <button 
            onClick={() => handleOpenModal('siswa')}
            className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-2 rounded-xl shadow-lg active:scale-95 transition"
          >
            <Plus className="w-5 h-5" />
            <span className="text-sm font-medium">Tambah</span>
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-md p-4 space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Cari siswa..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-2">
            <select
              value={filterJurusan}
              onChange={(e) => setFilterJurusan(e.target.value)}
              className="px-3 py-2 text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Semua Jurusan</option>
              {jurusanList.map(j => (
                <option key={j.kode} value={j.kode}>{j.kode}</option>
              ))}
            </select>
            <select
              value={filterKelas}
              onChange={(e) => setFilterKelas(e.target.value)}
              className="px-3 py-2 text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Semua Kelas</option>
              <option value="10">Kelas 10</option>
              <option value="11">Kelas 11</option>
              <option value="12">Kelas 12</option>
            </select>
          </div>

          <p className="text-xs text-gray-500">
            Menampilkan {filteredSiswa.length} dari {siswaData.length} siswa
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                <tr>
                  <th className="px-3 py-3 text-left text-xs font-semibold">No</th>
                  <th className="px-3 py-3 text-left text-xs font-semibold">NIS</th>
                  <th className="px-3 py-3 text-left text-xs font-semibold">Nama</th>
                  <th className="px-3 py-3 text-left text-xs font-semibold">Kelas</th>
                  <th className="px-3 py-3 text-center text-xs font-semibold">JK</th>
                  <th className="px-3 py-3 text-center text-xs font-semibold">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredSiswa.slice(0, 100).map((siswa, index) => (
                  <tr key={siswa.id_siswa} className="hover:bg-gray-50 transition">
                    <td className="px-3 py-3 text-xs text-gray-600">{index + 1}</td>
                    <td className="px-3 py-3 text-xs text-gray-700 font-medium">{siswa.nis}</td>
                    <td className="px-3 py-3">
                      <p className="text-xs font-semibold text-gray-800">{siswa.nama_siswa}</p>
                    </td>
                    <td className="px-3 py-3">
                      <span className="text-xs text-gray-700">{siswa.kelas}</span>
                    </td>
                    <td className="px-3 py-3 text-center">
                      <span className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${
                        siswa.jenis_kelamin === 'Laki-laki' 
                          ? 'bg-blue-100 text-blue-700' 
                          : 'bg-pink-100 text-pink-700'
                      }`}>
                        {siswa.jenis_kelamin === 'Laki-laki' ? 'L' : 'P'}
                      </span>
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex justify-center gap-2">
                        <button 
                          onClick={() => handleOpenModal('siswa', siswa)}
                          className="text-blue-600 p-1 hover:bg-blue-50 rounded active:scale-95 transition"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleDelete('siswa', siswa.id_siswa)}
                          className="text-red-600 p-1 hover:bg-red-50 rounded active:scale-95 transition"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {filteredSiswa.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              <Users className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p className="text-sm">Tidak ada data siswa</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderAbsensi = () => {
    const absensiWithSiswa = absensiData.map(absen => {
      const siswa = siswaData.find(s => s.id_siswa === absen.id_siswa);
      return { ...absen, siswa };
    });

    return (
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">Absensi Sholat</h1>
          <button 
            onClick={() => handleOpenModal('absensi')}
            className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-2 rounded-xl shadow-lg active:scale-95 transition"
          >
            <Plus className="w-5 h-5" />
            <span className="text-sm font-medium">Tambah</span>
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-md p-4">
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">{totalHadirHariIni}</p>
              <p className="text-xs text-gray-500">Hadir</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-yellow-600">{totalIzinHariIni}</p>
              <p className="text-xs text-gray-500">Izin</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600">{totalSakitHariIni}</p>
              <p className="text-xs text-gray-500">Sakit</p>
            </div>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-green-500 to-green-600 h-2 rounded-full" 
              style={{ width: `${persentaseKehadiran}%` }}
            ></div>
          </div>
          <p className="text-center text-sm font-medium text-gray-700 mt-2">
            Kehadiran: {persentaseKehadiran}%
          </p>
        </div>

        <div className="space-y-2">
          {absensiWithSiswa.map(absen => (
            <div key={absen.id_absen} className="bg-white rounded-xl shadow-sm p-4 border border-gray-100 active:scale-95 transition">
              <div className="flex justify-between items-start mb-2">
                <div className="flex-1">
                  <p className="font-semibold text-sm text-gray-800">{absen.siswa?.nama_siswa}</p>
                  <p className="text-xs text-gray-500">{absen.siswa?.kelas}</p>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                  absen.status === 'Hadir' ? 'bg-green-100 text-green-700' :
                  absen.status === 'Izin' ? 'bg-yellow-100 text-yellow-700' :
                  absen.status === 'Sakit' ? 'bg-blue-100 text-blue-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {absen.status}
                </span>
              </div>
              <div className="flex justify-between text-xs text-gray-500">
                <span>{new Date(absen.created_at).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}</span>
                <button 
                  onClick={() => handleOpenModal('absensi', absen)}
                  className="text-blue-600 hover:text-blue-800"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
              </div>
              {absen.deskripsi && (
                <p className="text-xs text-gray-600 mt-2 bg-gray-50 p-2 rounded-lg">
                  {absen.deskripsi}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderLaporan = () => (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Laporan</h1>
        <button className="flex items-center gap-2 bg-gradient-to-r from-green-600 to-green-700 text-white px-4 py-2 rounded-xl shadow-lg active:scale-95 transition">
          <Download className="w-5 h-5" />
          <span className="text-sm font-medium">Export</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-md p-4">
        <h2 className="text-lg font-bold text-gray-800 mb-4">Statistik Mingguan</h2>
        <div className="space-y-3">
          {['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'].map((hari, index) => {
            const hadir = Math.floor(Math.random() * 30) + 20;
            const total = 33;
            const persentase = Math.round((hadir / total) * 100);
            
            return (
              <div key={index} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-gray-700">{hari}</span>
                  <span className="text-gray-600">{hadir}/{total} siswa</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-green-500 to-green-600 h-2 rounded-full" 
                    style={{ width: `${persentase}%` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md p-4">
        <h2 className="text-lg font-bold text-gray-800 mb-4">Rekap Bulanan</h2>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold text-green-600">95%</p>
            <p className="text-xs text-gray-500">Kehadiran</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-yellow-600">3%</p>
            <p className="text-xs text-gray-500">Izin</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-blue-600">2%</p>
            <p className="text-xs text-gray-500">Sakit</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderModal = () => {
    if (!showModal || !modalType) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
          <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex justify-between items-center rounded-t-2xl">
            <h2 className="text-lg font-bold text-gray-800">
              {selectedItem ? 'Edit' : 'Tambah'} {modalType === 'jadwal' ? 'Jadwal' : modalType === 'siswa' ? 'Siswa' : 'Absensi'}
            </h2>
            <button onClick={handleCloseModal} className="text-gray-500 hover:text-gray-700">
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="p-4 space-y-4">
            {modalType === 'jadwal' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nama Sholat</label>
                  <input
                    type="text"
                    value={formData.nama_sholat || ''}
                    onChange={(e) => setFormData({...formData, nama_sholat: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Contoh: Dhuha"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Waktu Mulai</label>
                    <input
                      type="time"
                      value={formData.waktu_mulai || ''}
                      onChange={(e) => setFormData({...formData, waktu_mulai: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Waktu Selesai</label>
                    <input
                      type="time"
                      value={formData.waktu_selesai || ''}
                      onChange={(e) => setFormData({...formData, waktu_selesai: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Kelas</label>
                  <input
                    type="text"
                    value={formData.kelas || ''}
                    onChange={(e) => setFormData({...formData, kelas: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Contoh: 10,11"
                  />
                </div>
              </>
            )}

            {modalType === 'siswa' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">NIS</label>
                  <input
                    type="text"
                    value={formData.nis || ''}
                    onChange={(e) => setFormData({...formData, nis: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Nomor Induk Siswa"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nama Siswa</label>
                  <input
                    type="text"
                    value={formData.nama_siswa || ''}
                    onChange={(e) => setFormData({...formData, nama_siswa: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Nama lengkap siswa"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Jenis Kelamin</label>
                  <select
                    value={formData.jenis_kelamin || ''}
                    onChange={(e) => setFormData({...formData, jenis_kelamin: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Pilih Jenis Kelamin</option>
                    <option value="Laki-laki">Laki-laki</option>
                    <option value="Perempuan">Perempuan</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Jurusan</label>
                    <select
                      value={formData.jurusan || ''}
                      onChange={(e) => setFormData({...formData, jurusan: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Pilih Jurusan</option>
                      {jurusanList.map(j => (
                        <option key={j.kode} value={j.kode}>{j.kode}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Kelas</label>
                    <input
                      type="text"
                      value={formData.kelas_siswa || ''}
                      onChange={(e) => setFormData({...formData, kelas_siswa: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      placeholder="10 RPL"
                    />
                  </div>
                </div>
              </>
            )}

            {modalType === 'absensi' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Siswa</label>
                  <select
                    value={formData.id_siswa || ''}
                    onChange={(e) => setFormData({...formData, id_siswa: Number(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Pilih Siswa</option>
                    {siswaData.map(s => (
                      <option key={s.id_siswa} value={s.id_siswa}>{s.nama_siswa} - {s.kelas}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <select
                    value={formData.status || ''}
                    onChange={(e) => setFormData({...formData, status: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Pilih Status</option>
                    <option value="Hadir">Hadir</option>
                    <option value="Izin">Izin</option>
                    <option value="Sakit">Sakit</option>
                    <option value="Alpa">Alpa</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Keterangan (Opsional)</label>
                  <textarea
                    value={formData.deskripsi || ''}
                    onChange={(e) => setFormData({...formData, deskripsi: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    rows={3}
                    placeholder="Tambahkan keterangan jika diperlukan"
                  />
                </div>
              </>
            )}
          </div>

          <div className="sticky bottom-0 bg-white border-t border-gray-200 p-4 flex gap-3 rounded-b-2xl">
            <button
              onClick={handleCloseModal}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 active:scale-95 transition"
            >
              Batal
            </button>
            <button
              onClick={handleSave}
              className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-medium shadow-lg hover:shadow-xl active:scale-95 transition"
            >
              Simpan
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg sticky top-0 z-40">
        <div className="px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 rounded-lg text-white hover:bg-white/20 active:scale-95 transition"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-lg font-bold text-white">
                {currentPage === 'dashboard' && 'Dashboard'}
                {currentPage === 'jadwal' && 'Jadwal Sholat'}
                {currentPage === 'siswa' && 'Data Siswa'}
                {currentPage === 'absensi' && 'Absensi'}
                {currentPage === 'laporan' && 'Laporan'}
              </h1>
              <p className="text-xs text-blue-100">SMK Negeri 1 Malang</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 rounded-lg text-white hover:bg-white/20 active:scale-95 transition relative">
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">3</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-4 pb-24">
        {currentPage === 'dashboard' && renderDashboard()}
        {currentPage === 'jadwal' && renderJadwal()}
        {currentPage === 'siswa' && renderSiswa()}
        {currentPage === 'absensi' && renderAbsensi()}
        {currentPage === 'laporan' && renderLaporan()}
      </main>

      {/* Sidebar */}
      {isSidebarOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50" onClick={() => setIsSidebarOpen(false)}>
          <div 
            className="absolute left-0 top-0 h-full w-72 bg-white shadow-2xl transform transition-transform duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-xl font-bold">Menu</h2>
                  <p className="text-sm text-blue-100 mt-1">Absensi Sholat</p>
                </div>
                <button 
                  onClick={() => setIsSidebarOpen(false)}
                  className="p-1 rounded-lg hover:bg-white/20 active:scale-95 transition"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="flex items-center gap-3 bg-white/10 rounded-xl p-3 backdrop-blur-sm">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <UserCircle className="w-8 h-8" />
                </div>
                <div>
                  <p className="font-semibold">Admin</p>
                  <p className="text-xs text-blue-100">Administrator</p>
                </div>
              </div>
            </div>

            <nav className="p-4 space-y-2">
              <button
                onClick={() => { setCurrentPage('dashboard'); setIsSidebarOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition active:scale-95 ${
                  currentPage === 'dashboard' 
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg' 
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Home className="w-5 h-5" />
                <span>Dashboard</span>
                {currentPage === 'dashboard' && <ChevronRight className="w-5 h-5 ml-auto" />}
              </button>

              <button
                onClick={() => { setCurrentPage('jadwal'); setIsSidebarOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition active:scale-95 ${
                  currentPage === 'jadwal' 
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg' 
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Calendar className="w-5 h-5" />
                <span>Jadwal Sholat</span>
                {currentPage === 'jadwal' && <ChevronRight className="w-5 h-5 ml-auto" />}
              </button>

              <button
                onClick={() => { setCurrentPage('siswa'); setIsSidebarOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition active:scale-95 ${
                  currentPage === 'siswa' 
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg' 
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Users className="w-5 h-5" />
                <span>Data Siswa</span>
                {currentPage === 'siswa' && <ChevronRight className="w-5 h-5 ml-auto" />}
              </button>

              <button
                onClick={() => { setCurrentPage('absensi'); setIsSidebarOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition active:scale-95 ${
                  currentPage === 'absensi' 
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg' 
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <ClipboardList className="w-5 h-5" />
                <span>Absensi</span>
                {currentPage === 'absensi' && <ChevronRight className="w-5 h-5 ml-auto" />}
              </button>

              <button
                onClick={() => { setCurrentPage('laporan'); setIsSidebarOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition active:scale-95 ${
                  currentPage === 'laporan' 
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg' 
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <BarChart3 className="w-5 h-5" />
                <span>Laporan</span>
                {currentPage === 'laporan' && <ChevronRight className="w-5 h-5 ml-auto" />}
              </button>

              <div className="border-t border-gray-200 my-4"></div>

              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-gray-700 hover:bg-gray-100 transition active:scale-95">
                <Settings className="w-5 h-5" />
                <span>Pengaturan</span>
              </button>
            </nav>

            <div className="absolute bottom-4 left-4 right-4">
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4 border border-blue-200">
                <p className="text-sm font-semibold text-gray-800 mb-1">Butuh Bantuan?</p>
                <p className="text-xs text-gray-600 mb-3">Hubungi admin untuk bantuan teknis</p>
                <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-medium px-4 py-2 rounded-lg active:scale-95 transition">
                  Hubungi Admin
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-2 py-2 z-40 shadow-lg">
        <div className="flex justify-around items-center max-w-md mx-auto">
          <button
            onClick={() => setCurrentPage('dashboard')}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition active:scale-95 ${
              currentPage === 'dashboard' ? 'text-blue-600' : 'text-gray-500'
            }`}
          >
            <Home className={`w-6 h-6 ${currentPage === 'dashboard' ? 'fill-blue-600' : ''}`} />
            <span className="text-xs font-medium">Home</span>
          </button>

          <button
            onClick={() => setCurrentPage('jadwal')}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition active:scale-95 ${
              currentPage === 'jadwal' ? 'text-blue-600' : 'text-gray-500'
            }`}
          >
            <Calendar className={`w-6 h-6 ${currentPage === 'jadwal' ? 'fill-blue-600' : ''}`} />
            <span className="text-xs font-medium">Jadwal</span>
          </button>

          <button
            onClick={() => setCurrentPage('absensi')}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition active:scale-95 ${
              currentPage === 'absensi' ? 'text-blue-600' : 'text-gray-500'
            }`}
          >
            <ClipboardList className={`w-6 h-6 ${currentPage === 'absensi' ? 'fill-blue-600' : ''}`} />
            <span className="text-xs font-medium">Absensi</span>
          </button>

          <button
            onClick={() => setCurrentPage('laporan')}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition active:scale-95 ${
              currentPage === 'laporan' ? 'text-blue-600' : 'text-gray-500'
            }`}
          >
            <BarChart3 className={`w-6 h-6 ${currentPage === 'laporan' ? 'fill-blue-600' : ''}`} />
            <span className="text-xs font-medium">Laporan</span>
          </button>
        </div>
      </nav>

      {/* Modal */}
      {renderModal()}
    </div>
  );
}