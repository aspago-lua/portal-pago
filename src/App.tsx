import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
// Hapus icon Search dan LoaderCircle dari import lucide-react karena kita pakai SVG langsung
import { FileText, CalendarClock, DollarSign, MapPinOff, Sun, Moon } from 'lucide-react';

const supabase = createClient(
  'https://vttlyivwujhzhzuvpysu.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ0dGx5aXZ3dWpoemh6dXZweXN1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Mzg5OTU0NzgsImV4cCI6MjA1NDU3MTQ3OH0.5p6S_0v6F-V2O5qY_0v6F-V2O5qY_0v6F-V2O5qY'
);

export default function App() {
  const [resi, setResi] = useState('');
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const cariResi = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resi.trim()) return;

    setLoading(true);
    setErrorMsg('');
    setData(null);

    const { data: result, error } = await supabase
      .from('service_tracking')
      .select('*')
      .eq('kode_service', resi.trim().toUpperCase())
      .single();

    if (error || !result) {
      setErrorMsg('Maaf, Nomor Resi / ID Servis tidak ditemukan.');
    } else {
      setData(result);
    }
    setLoading(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Selesai': return 'text-emerald-600 bg-emerald-100 border-emerald-200 dark:text-cyan-400 dark:bg-cyan-400/10 dark:border-cyan-400/30 dark:shadow-[0_0_15px_rgba(34,211,238,0.4)]'; 
      case 'Diambil': return 'text-blue-600 bg-blue-100 border-blue-200 dark:text-sky-400 dark:bg-sky-400/10 dark:border-sky-400/30 dark:shadow-[0_0_15px_rgba(56,189,248,0.4)]'; 
      case 'Batal': return 'text-red-600 bg-red-100 border-red-200 dark:text-red-400 dark:bg-red-400/10 dark:border-red-400/30 dark:shadow-[0_0_15px_rgba(248,113,113,0.4)]'; 
      default: return 'text-orange-600 bg-orange-100 border-orange-200 dark:text-orange-400 dark:bg-orange-400/10 dark:border-orange-400/30 dark:shadow-[0_0_15px_rgba(249,115,22,0.4)]'; 
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[#f8fafc] dark:bg-black font-sans relative overflow-hidden text-slate-900 dark:text-white transition-colors duration-300">
      
      {/* TOMBOL GANTI TEMA (DARK/LIGHT) */}
      <button 
        onClick={toggleTheme}
        className="absolute top-6 right-6 p-3 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-orange-500 dark:hover:text-orange-400 shadow-sm hover:shadow-md dark:hover:shadow-[0_0_15px_rgba(249,115,22,0.3)] transition-all duration-300 z-50"
        title="Ganti Tema"
      >
        {theme === 'dark' ? <Sun size={24} /> : <Moon size={24} />}
      </button>

      {/* SUNTIKAN ANIMASI CSS UNTUK AURA ABSTRAK & BLOB */}
      <style>
        {`
          @keyframes blob-animation {
            0% { border-radius: 42% 58% 70% 30% / 45% 45% 55% 55%; transform: translate(0, 0) rotate(0deg); }
            33% { border-radius: 70% 30% 46% 54% / 30% 29% 71% 70%; transform: translate(10%, -5%) rotate(120deg); }
            66% { border-radius: 30% 70% 70% 30% / 50% 30% 70% 50%; transform: translate(-5%, 10%) rotate(240deg); }
            100% { border-radius: 42% 58% 70% 30% / 45% 45% 55% 55%; transform: translate(0, 0) rotate(360deg); }
          }
          .animate-aura { animation: blob-animation 25s infinite linear; }
          .aura-blur { filter: blur(100px); }
        `}
      </style>

      {/* BACKGROUND AURA DENGAN WARNA ADAPTIF */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className={`absolute top-[-10%] left-[10%] w-[70%] h-[60%] animate-aura aura-blur transition-colors duration-1000 ${
          theme === 'dark' ? 'bg-purple-900/40' : 'bg-purple-200/60'
        }`} />
        <div className={`absolute bottom-[-10%] right-[10%] w-[60%] h-[50%] animate-aura aura-blur transition-colors duration-1000 ${
          theme === 'dark' ? 'bg-indigo-900/30' : 'bg-blue-100/50'
        }`} style={{ animationDirection: 'reverse', animationDelay: '-5s' }} />
      </div>

      <div className="w-full max-w-lg relative z-10">
        
        {/* CARD UTAMA */}
        <div className="bg-transparent rounded-3xl p-8 transition-all duration-500">
          
          <div className="text-center mb-10 relative z-10">
            {/* PEMASANGAN LOGO - BINGKAI DIHAPUS */}
            <div className="w-24 h-24 mx-auto mb-2 flex items-center justify-center transition-all duration-300">
              <img 
                src="/pago-logo.png" 
                alt="PAGO POS Logo" 
                className="w-full h-full object-contain drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)] dark:drop-shadow-[0_4px_15px_rgba(255,255,255,0.1)]"
                onError={(e) => { e.currentTarget.style.display = 'none'; }} 
              />
            </div>
            
            {/* TEXT PAGO POS - FONT DIPERBAIKI & BAYANGAN DITAMBAHKAN */}
            <h2 className="text-sm font-extrabold tracking-[0.35em] text-slate-700 dark:text-slate-300 mb-8 uppercase drop-shadow-sm font-sans">
              PAGO POS
            </h2>
            
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-2 transition-colors duration-300">Portal Tracking</h1>
            <p className="text-slate-500 dark:text-[#a1a1aa] text-sm font-medium transition-colors duration-300">Pantau Status Perbaikan Anda Secara Mandiri</p>
          </div>

          <form onSubmit={cariResi} className="mb-10 relative z-10">
            {/* FORM INPUT PILL-SHAPED MINIMALIS */}
            <div className="flex items-center bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-full p-1.5 shadow-sm transition-all duration-300 focus-within:ring-2 focus-within:ring-orange-500/20">
              <input
                type="text"
                value={resi}
                onChange={(e) => setResi(e.target.value)}
                placeholder="ID SERVIS / NOMOR RESI..."
                className="w-full bg-transparent py-3.5 pl-6 pr-4 text-sm font-bold tracking-widest text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none uppercase"
              />
              <button 
                type="submit" 
                disabled={loading}
                className="bg-orange-500 hover:bg-orange-600 dark:bg-orange-600 dark:hover:bg-orange-500 text-white rounded-full h-12 w-12 flex items-center justify-center transition-all duration-300 disabled:opacity-50 shadow-lg shadow-orange-500/20 flex-shrink-0"
              >
                {loading ? (
                  // FULL SVG UNTUK LOADER
                  <svg className="w-5 h-5 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                  </svg>
                ) : (
                  // FULL SVG UNTUK IKON SEARCH
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                )}
              </button>
            </div>
          </form>

          {errorMsg && (
            <div className="flex flex-col items-center gap-4 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-500/30 text-red-600 dark:text-red-400 p-8 rounded-2xl text-center animate-fade-in mb-6 dark:shadow-[0_0_20px_rgba(248,113,113,0.15)] transition-all duration-300 relative z-10">
              <MapPinOff size={40} className="opacity-70 dark:drop-shadow-[0_0_10px_rgba(248,113,113,0.5)]" />
              <p className="text-base font-medium">{errorMsg}</p>
            </div>
          )}

          {data && (
            <div className="bg-slate-50 dark:bg-[#0a0a0a] rounded-xl p-6 border border-slate-200 dark:border-[#222222] animate-fade-in space-y-6 transition-all duration-300 relative overflow-hidden z-10">

              <div className="flex items-start justify-between gap-4 relative z-10">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <p className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-widest">ID Servis</p>
                  </div>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white tracking-wide uppercase font-mono dark:drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">{data.kode_service}</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center justify-end gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse dark:shadow-[0_0_8px_rgba(249,115,22,0.8)]"></div>
                    <p className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-widest">Status</p>
                  </div>
                  <div className={`inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border text-sm transition-all duration-300 ${getStatusColor(data.status)}`}>
                    <span className="font-bold tracking-tight">{data.status}</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4 relative z-10 transition-colors duration-300">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <DollarSign size={16} className="text-slate-500 dark:text-slate-500" />
                    <p className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-widest">Estimasi Biaya</p>
                  </div>
                  <p className="text-2xl font-bold text-slate-900 dark:text-emerald-400 dark:drop-shadow-[0_0_10px_rgba(52,211,153,0.3)]">
                    {data.biaya < 0 ? 'Sedang Dicek' : new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(data.biaya)}
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-200 dark:border-slate-800 text-center relative z-10 transition-colors duration-300">
                <div className="inline-flex items-center gap-2 text-slate-500 dark:text-slate-500 text-xs font-medium">
                  <CalendarClock size={14} />
                  <span>Update terakhir: {new Date(data.updated_at).toLocaleString('id-ID')}</span>
                </div>
              </div>

            </div>
          )}
        </div>

        <div className="text-center mt-10 relative z-10">
          <p className="text-slate-500 dark:text-slate-700 text-xs font-medium tracking-wide transition-colors duration-300">PAGO POS SYSTEM SECURE TRACKING</p>
        </div>

      </div>
    </div>
  );
}