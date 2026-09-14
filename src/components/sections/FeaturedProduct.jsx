'use client';

import { useState, useEffect, useRef } from 'react';
import { 
    GraduationCap, Users, Database, Wallet, FileText, 
    CheckCircle2, Globe, ArrowRight, Sparkles, Zap, 
    Shield, BarChart3, Layers, Bell, LayoutDashboard, 
    FileBarChart, Headphones, Settings, Terminal,
    Activity, Lock
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import ScrollReveal from '../animations/ScrollReveal';

const iconMap = { Wallet, Users, GraduationCap, Database, FileText, Globe };

const fallbackFeatures = [
    {
        icon_name: 'Wallet', 
        title: 'Sistem Bendahara & SPP',
        subtitle: 'Otomasi Keuangan & Kas Lembaga',
        description: 'Pembayaran digital multi-channel terintegrasi Midtrans/Xendit, tagihan SPP berkala, pencatatan kas masuk/keluar, dan notifikasi invoice WhatsApp otomatis langsung ke nomor orang tua/wali santri.',
        color_gradient: 'from-blue-600 to-slate-900',
        badge: 'MODUL_KEUANGAN',
        image_url: 'https://aenvcxkxbvwrcwsffdbb.supabase.co/storage/v1/object/public/Velora/products/featured-sistem-bendahara.jpg',
        highlights: [
            'Payment Gateway QRIS & VA Bank (BCA, BRI, Mandiri)',
            'Notifikasi Tagihan WhatsApp Otomatis',
            'Rekonsiliasi Realtime Tanpa Cek Mutasi Manual',
            'Laporan Arus Kas & Tunggakan Sekali Klik'
        ]
    },
    {
        icon_name: 'Users', 
        title: 'Sistem Sekretariat & Santri',
        subtitle: 'Master Data & Administrasi Terpusat',
        description: 'Kelola seluruh biodata santri/siswa, rekam medis internal, kelas, asrama/jurusan, mutasi santri, surat menyurat resmi, hingga direktori alumni dalam satu basis data terenkripsi.',
        color_gradient: 'from-blue-600 to-slate-900',
        badge: 'MODUL_ADMINISTRASI',
        image_url: 'https://aenvcxkxbvwrcwsffdbb.supabase.co/storage/v1/object/public/Velora/products/featured-sistem-sekretaris.jpg',
        highlights: [
            'Master Data Santri & Riwayat Akademik Terpadu',
            'Manajemen Kamar, Asrama, & Kelas Dinamis',
            'Generator Surat Resmi & Kartu Pelajar Otomatis',
            'Pelacakan Mutasi & Arsip Dokumen Digital'
        ]
    },
    {
        icon_name: 'GraduationCap', 
        title: 'Sistem Akademik & E-Rapor',
        subtitle: 'Penilaian & Kurikulum Terstandar',
        description: 'Perhitungan nilai otomatis sesuai Kurikulum Merdeka dan standar kepesantrenan. Dilengkapi cetak rapor PDF legalitas, absensi harian per mapel, serta pencatatan hafalan/tahfidz.',
        color_gradient: 'from-blue-600 to-slate-900',
        badge: 'MODUL_AKADEMIK',
        image_url: 'https://aenvcxkxbvwrcwsffdbb.supabase.co/storage/v1/object/public/Velora/products/featured-sistem-pendidikan.jpg',
        highlights: [
            'E-Rapor Digital Kurikulum Merdeka & Kemenag',
            'Modul Setoran Hafalan / Tahfidz Realtime',
            'Input Nilai Guru Berbasis Bobot & KKM',
            'Akses Portal Nilai untuk Orang Tua'
        ]
    },
];

const fallbackBenefits = [
    { title: 'Terintegrasi dalam Satu Platform', desc: 'Seluruh sistem bendahara, tata usaha, dan akademik sinkron tanpa duplikasi data.', icon: Layers },
    { title: 'Notifikasi Realtime via WhatsApp', desc: 'Kirim pengumuman penting dan rincian SPP langsung ke chat orang tua/wali.', icon: Bell },
    { title: 'Panel Kontrol Intuitif', desc: 'Dirancang khusus agar staf TU dan bendahara dapat mengoperasikan tanpa keahlian IT.', icon: LayoutDashboard },
    { title: 'Laporan Keuangan Eksekutif', desc: 'Rekap harian, bulanan, dan tahunan siap cetak untuk pimpinan atau yayasan.', icon: FileBarChart },
    { title: 'Dukungan & Pemeliharaan 24/7', desc: 'Tim teknis Velora standby untuk pembaruan fitur, backup database, & konsultasi.', icon: Headphones },
    { title: 'Kustomisasi Alur Lembaga', desc: 'Fitur dan modul dapat disesuaikan dengan AD/ART atau SOP institusi Anda.', icon: Settings }
];

const INTERVAL = 7000;

const FeaturedProduct = () => {
    const [features, setFeatures] = useState(fallbackFeatures);
    const [activeTab, setActiveTab] = useState(0);
    const [paused, setPaused] = useState(false);
    const [transitioning, setTransitioning] = useState(false);
    const [progress, setProgress] = useState(0);
    const rafRef = useRef(null);
    const startRef = useRef(Date.now());

    useEffect(() => {
        const fetchData = async () => {
            try {
                const supabase = createClient();
                const { data, error } = await supabase
                    .from('featured_products')
                    .select('*')
                    .eq('published', true)
                    .order('sort_order', { ascending: true });

                if (!error && data?.length > 0) {
                    setFeatures(data.map((f, i) => ({
                        ...fallbackFeatures[i],
                        ...f,
                        highlights: f.highlights || fallbackFeatures[i]?.highlights || []
                    })));
                }
            } catch { }
        };
        fetchData();
    }, []);

    // Auto-rotate progress timer
    useEffect(() => {
        if (paused) return;
        startRef.current = Date.now();

        const tick = () => {
            const pct = Math.min(((Date.now() - startRef.current) / INTERVAL) * 100, 100);
            setProgress(pct);
            if (pct < 100) rafRef.current = requestAnimationFrame(tick);
        };
        rafRef.current = requestAnimationFrame(tick);

        const timer = setTimeout(() => {
            switchTab((activeTab + 1) % features.length);
        }, INTERVAL);

        return () => { clearTimeout(timer); cancelAnimationFrame(rafRef.current); };
    }, [activeTab, paused, features.length]);

    const switchTab = (idx) => {
        setTransitioning(true);
        setTimeout(() => {
            setActiveTab(idx);
            setProgress(0);
            startRef.current = Date.now();
            setTimeout(() => setTransitioning(false), 50);
        }, 150);
    };

    const handleTabClick = (idx) => {
        if (idx === activeTab) return;
        setPaused(false);
        switchTab(idx);
    };

    const active = features[activeTab] || features[0];
    const Icon = iconMap[active?.icon_name] || Database;

    return (
        <section
            id="featured"
            className="py-24 sm:py-32 bg-[#080E1A] text-white relative border-t border-slate-800/80 overflow-hidden"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => { setPaused(false); startRef.current = Date.now(); }}
        >
            {/* Ambient Background Structure */}
            <div className="absolute inset-0 studio-grid-pattern opacity-25 pointer-events-none"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-[600px] bg-[radial-gradient(ellipse_60%_40%_at_50%_50%,rgba(37,99,235,0.12),transparent)] pointer-events-none"></div>

            {/* Giant Ghost Typography Watermark */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex justify-center pointer-events-none select-none z-0 w-full overflow-hidden opacity-[0.03]">
                <span className="text-[18vw] font-black text-white tracking-tighter leading-none select-none whitespace-nowrap">
                    VELORA
                </span>
            </div>

            <div className="container mx-auto px-4 sm:px-6 relative z-10 max-w-6xl">
                {/* Section Header */}
                <ScrollReveal width="100%">
                    <div className="text-center mb-12 sm:mb-16">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-950/80 border border-blue-500/40 text-xs font-mono text-blue-300 uppercase tracking-widest mb-4 shadow-sm">
                            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                            [PRODUK_UNGGULAN]
                        </div>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-4">
                            Sistem Manajemen Terpadu <br className="hidden sm:block" />
                            <span className="text-blue-400">Pesantren & Sekolah Modern</span>
                        </h2>
                        <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
                            Ekosistem digital terpadu untuk menyederhanakan birokrasi, mengotomasi tagihan kas, dan mengamankan rekam akademik lembaga Anda.
                        </p>
                    </div>
                </ScrollReveal>

                <div className="max-w-6xl mx-auto">
                    {/* Top 3 Technical Tab Selectors */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-6">
                        {features.map((feat, idx) => {
                            const FIcon = iconMap[feat.icon_name] || Database;
                            const isActive = idx === activeTab;
                            return (
                                <button
                                    key={idx}
                                    onClick={() => handleTabClick(idx)}
                                    className={`relative text-left rounded-xl p-5 transition-all duration-200 overflow-hidden border ${
                                        isActive
                                            ? 'bg-slate-900 border-2 border-blue-500 shadow-[0_0_30px_rgba(37,99,235,0.25)] ring-1 ring-blue-500/30'
                                            : 'bg-slate-900/90 border-slate-800 hover:bg-slate-850 hover:border-slate-700 shadow-sm'
                                    }`}
                                >
                                    {/* Progress line for active card */}
                                    {isActive && (
                                        <div className="absolute top-0 left-0 h-[3px] w-full bg-slate-800">
                                            <div className="h-full bg-blue-500 rounded-full" style={{ width: `${progress}%` }}></div>
                                        </div>
                                    )}

                                    <div className="flex items-center justify-between mb-3">
                                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                                            isActive ? 'bg-blue-600 text-white' : 'bg-slate-800 text-blue-400 border border-slate-700/80'
                                        }`}>
                                            <FIcon className="w-5 h-5" />
                                        </div>
                                        <span className={`text-xs font-mono px-2.5 py-0.5 rounded font-semibold ${
                                            isActive 
                                                ? 'bg-blue-950 text-blue-300 border border-blue-600/60' 
                                                : 'bg-slate-800 text-slate-300 border border-slate-700/80'
                                        }`}>
                                            MODUL 0{idx + 1}
                                        </span>
                                    </div>

                                    <h4 className="font-bold text-base text-white mb-1 tracking-tight">
                                        {feat.title}
                                    </h4>
                                    <p className="text-xs text-slate-300 line-clamp-1">
                                        {feat.subtitle}
                                    </p>
                                </button>
                            );
                        })}
                    </div>

                    {/* Active Tab Main Detail Card (Bespoke Engineering Layout) */}
                    <div className={`transition-all duration-200 ${transitioning ? 'opacity-0 scale-[0.99]' : 'opacity-100 scale-100'}`}>
                        <div className="rounded-2xl bg-gradient-to-b from-slate-900 via-slate-900/95 to-slate-950 border border-slate-700/90 p-6 sm:p-10 shadow-2xl relative overflow-hidden">
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                                {/* Left (Span 7): Overview & Description */}
                                <div className="lg:col-span-7">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="w-12 h-12 rounded-xl bg-blue-600/20 border border-blue-500/50 flex items-center justify-center text-blue-400">
                                            <Icon className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <span className="text-xs font-mono font-bold text-orange-400 bg-orange-950/60 border border-orange-500/40 px-2.5 py-0.5 rounded uppercase tracking-wider inline-block mb-1">
                                                {active?.badge || 'ENTERPRISE'}
                                            </span>
                                            <span className="text-xs text-slate-300 font-mono block">Modul {activeTab + 1} dari {features.length}</span>
                                        </div>
                                    </div>

                                    <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3 tracking-tight">
                                        {active?.title}
                                    </h3>
                                    <p className="text-slate-200 text-sm sm:text-base leading-relaxed mb-6 sm:mb-8">
                                        {active?.description}
                                    </p>

                                    <div className="flex flex-wrap items-center gap-4">
                                        <button
                                            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                                            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-orange-500 text-white rounded-xl text-sm font-semibold shadow-lg shadow-blue-900/40 transition-all group active:scale-[0.98]"
                                        >
                                            <span>Minta Demo & Konsultasi</span>
                                            <ArrowRight className="w-4 h-4 text-blue-100 group-hover:translate-x-1 transition-transform" />
                                        </button>
                                        <div className="flex items-center gap-2 text-xs font-mono text-slate-200 bg-slate-800/80 px-3 py-2 rounded-lg border border-slate-700/70">
                                            <Activity className="w-4 h-4 text-emerald-400" />
                                            <span>Uji Coba Langsung di Lembaga Anda</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Right (Span 5): Key Capabilities Matrix */}
                                <div className="lg:col-span-5 space-y-3">
                                    <div className="text-xs font-mono text-blue-300 uppercase tracking-wider mb-2 flex items-center gap-2 font-semibold">
                                        <CheckCircle2 className="w-4 h-4 text-blue-400" /> Fitur Unggulan Modul:
                                    </div>
                                    {(active?.highlights || []).map((h, i) => (
                                        <div key={i} className="flex items-start gap-3.5 bg-slate-800/80 hover:bg-slate-800 rounded-xl p-3.5 border border-slate-700/90 hover:border-blue-400/60 shadow-sm transition-all group">
                                            <div className="w-5 h-5 rounded bg-blue-500/20 border border-blue-400/40 flex items-center justify-center flex-shrink-0 mt-0.5 text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                                <CheckCircle2 className="w-3.5 h-3.5" />
                                            </div>
                                            <span className="text-white text-xs sm:text-sm font-medium leading-snug group-hover:text-blue-100 transition-colors">{h}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Active Product Visual Mockup */}
                            {active?.image_url && (
                                <div className="mt-8 pt-6 border-t border-slate-700/80">
                                    <div className="relative rounded-xl overflow-hidden border border-slate-700/90 shadow-2xl bg-slate-950 group">
                                        <img 
                                            src={active.image_url} 
                                            alt={active.title} 
                                            className="w-full h-auto max-h-[460px] object-cover object-top transition-transform duration-500 group-hover:scale-[1.01]" 
                                            loading="lazy"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none"></div>
                                        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-mono text-slate-200">
                                            <span className="px-2.5 py-1 rounded bg-slate-900/95 border border-slate-700 text-blue-400 font-semibold shadow-md">
                                                Preview Antarmuka Sistem Live
                                            </span>
                                            <span className="text-slate-300">Arsitektur Velora Santrix Suite</span>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Integrated 3in1 Full Platform Hub */}
                    <div className="mt-6 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-blue-950/40 border border-slate-700/80 p-6 sm:p-8 shadow-xl">
                        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-blue-600/20 border border-blue-500/50 flex items-center justify-center text-blue-400 flex-shrink-0">
                                    <Database className="w-6 h-6" />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h4 className="text-lg sm:text-xl font-bold text-white tracking-tight">Full System Terintegrasi</h4>
                                        <span className="text-xs font-mono px-2 py-0.5 rounded bg-blue-600 text-white font-semibold">ALL-IN-ONE</span>
                                    </div>
                                    <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
                                        Hubungkan Bendahara, Sekretariat, dan Rapor Akademik dalam satu portal terpadu dengan Single Sign-On (SSO) dan audit log lengkap.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-6 text-center border-t lg:border-t-0 pt-4 lg:pt-0 border-slate-700/80 w-full lg:w-auto justify-between sm:justify-start">
                                <div>
                                    <div className="text-xl sm:text-2xl font-bold text-white font-mono">100%</div>
                                    <div className="text-xs text-slate-300 font-mono">Data Terisolasi</div>
                                </div>
                                <div className="border-l border-slate-700/80 pl-6">
                                    <div className="text-xl sm:text-2xl font-bold text-emerald-400 font-mono">99.9%</div>
                                    <div className="text-xs text-slate-300 font-mono">Uptime Server</div>
                                </div>
                                <div className="border-l border-slate-700/80 pl-6">
                                    <div className="text-xl sm:text-2xl font-bold text-blue-400 font-mono">24/7</div>
                                    <div className="text-xs text-slate-300 font-mono">Support WA</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Value Pillars Grid (Anti-AI Slop: Clean Slate Architecture) */}
                    <div className="mt-14 sm:mt-18">
                        <div className="text-center mb-8">
                            <span className="text-xs font-mono uppercase tracking-widest text-slate-300 bg-slate-900 border border-slate-700 px-3.5 py-1 rounded-full">
                                [KEUNGGULAN_REKAYASA_VELORA]
                            </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {fallbackBenefits.map((b, i) => {
                                const BIcon = b.icon;
                                return (
                                    <div
                                        key={i}
                                        className="group rounded-xl bg-slate-900/80 border border-slate-700/80 hover:border-blue-500/60 hover:bg-slate-850 p-5 shadow-sm transition-all duration-200"
                                    >
                                        <div className="w-10 h-10 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-blue-400 mb-3.5 group-hover:bg-blue-600 group-hover:text-white transition-all">
                                            <BIcon className="w-5 h-5" />
                                        </div>
                                        <h5 className="font-bold text-sm sm:text-base text-white mb-1.5 tracking-tight group-hover:text-blue-300 transition-colors">
                                            {b.title}
                                        </h5>
                                        <p className="text-xs text-slate-300 leading-relaxed">
                                            {b.desc}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FeaturedProduct;
