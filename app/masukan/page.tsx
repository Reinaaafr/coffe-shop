'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';
import { ArrowRight, FlaskConical, MapPin, MessageSquare } from 'lucide-react';

export default function Masukan() {
  const submitHandler = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <div className="flex flex-col w-full">
      {/* HERO SECTION */}
      <section className="pt-32 pb-24 px-6 lg:px-12 max-w-screen-2xl mx-auto flex flex-col lg:flex-row gap-20 lg:gap-32 items-start">

        {/* LEFT: FORM SECTION */}
        <div className="flex-1 w-full max-w-3xl">
          <span className="bg-[#dbe796] px-4 py-1.5 rounded-full text-[10px] font-black text-primary tracking-widest uppercase mb-10 inline-block font-sans">ULASAN & PENGALAMAN</span>
          <h1 className="text-5xl md:text-7xl font-black tracking-[-0.04em] leading-[1] text-primary mb-12 text-balance font-serif">
            Bagikan <br /><span className="italic text-[#8b9b4a]">Cerita</span> <br />Anda.
          </h1>
          <p className="text-xl text-on-surface/40 max-w-md mb-20 leading-relaxed text-balance italic font-serif">
            "Tiap cangkir adalah sebuah eksperimen botani. Bantu kami menyempurnakan presisi rasa melalui sudut pandang Anda."
          </p>

          <form onSubmit={submitHandler} className="bg-white p-12 lg:p-20 rounded-[4rem] shadow-2xl border border-neutral-100 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32 blur-[80px]"></div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-16">
              <div className="flex flex-col gap-6">
                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-primary flex items-center gap-3">
                  <span className="w-2 h-2 bg-[#dbe796] rounded-full"></span>
                  NAMA LENGKAP
                </label>
                <input type="text" placeholder="Ari Setiawan" className="w-full bg-neutral-50/50 border-b border-neutral-200 p-5 focus:outline-none focus:border-primary transition-all text-lg font-medium placeholder:text-neutral-300 rounded-xl" />
              </div>
              <div className="flex flex-col gap-6">
                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-primary flex items-center gap-3">
                  <span className="w-2 h-2 bg-[#dbe796] rounded-full"></span>
                  ALAMAT EMAIL
                </label>
                <input type="email" placeholder="aris@emeraldroast.com" className="w-full bg-neutral-50/50 border-b border-neutral-200 p-5 focus:outline-none focus:border-primary transition-all text-lg font-medium placeholder:text-neutral-300 rounded-xl" />
              </div>
            </div>

            <div className="mb-16 flex flex-col gap-8">
              <label className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">KATEGORI OBSERVASI</label>
              <div className="flex flex-wrap gap-5">
                {['Produk & Rasa', 'Layanan Lab', 'Situs Web', 'Lainnya'].map((cat, i) => (
                  <button key={cat} type="button" className={`${i === 0 ? 'bg-primary text-white shadow-xl shadow-primary/20' : 'bg-neutral-50 text-on-surface/40 hover:bg-[#dbe796] hover:text-primary'} px-10 py-5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all transform active:scale-95 border border-transparent`}>
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-20 flex flex-col gap-8">
              <label className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">PESAN ATAU DIAGNOSA</label>
              <textarea rows={6} placeholder="Ceritakan pengalaman Anda atau berikan saran untuk kalibrasi layanan kami..." className="w-full bg-neutral-50/50 border border-neutral-100 p-8 rounded-[2.5rem] focus:outline-none focus:border-primary transition-all text-lg font-medium resize-none placeholder:text-neutral-300 italic font-serif"></textarea>
            </div>

            <Button type="button" variant="primary" size="lg" className="h-20 w-full md:w-auto px-16 rounded-full shadow-2xl hover:shadow-primary/40 transform hover:-translate-y-2 transition-all text-xs tracking-[0.2em] font-black uppercase">
              KIRIM LAPORAN <ArrowRight className="ml-4 w-6 h-6" />
            </Button>
          </form>
        </div>

        {/* RIGHT: CONTACT TILES & PHOTO */}
        <div className="w-full lg:w-4/12 flex flex-col gap-12 lg:sticky lg:top-32">
          <div className="w-full aspect-[4/5] bg-primary rounded-[4rem] overflow-hidden relative flex flex-col justify-end p-12 text-white shadow-2xl border border-neutral-800 group">
            <div className="absolute inset-0 bg-neutral-100 flex items-center justify-center text-on-surface/20 font-black text-[10px] tracking-[0.4em] uppercase italic font-serif">
              [ FOTO ]
            </div>
            <div className="absolute inset-0 bg-linear-to-t from-primary via-primary/20 to-transparent"></div>

            <div className="relative z-10 w-full bg-white/10 backdrop-blur-xl p-10 rounded-[3rem] border border-white/20 shadow-2xl">
              <div className="w-16 h-16 rounded-2xl bg-[#dbe796] flex items-center justify-center mb-8 shadow-xl">
                <MessageSquare className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-3xl font-black mb-4 tracking-tight leading-tight">Analisis Kepuasan</h3>
              <p className="text-lg text-white/50 leading-relaxed font-serif italic">
                "Ulasan Anda akan dianalisis oleh tim kurasi kami untuk menjaga stabilitas kualitas rasa."
              </p>
            </div>
          </div>

          <div className="bg-white border border-neutral-100 p-12 rounded-[3.5rem] flex items-start gap-10 shadow-sm hover:shadow-2xl transition-all duration-700 group">
            <div className="w-16 h-16 rounded-2xl bg-neutral-50 flex items-center justify-center shrink-0 shadow-sm group-hover:bg-primary group-hover:text-white transition-all">
              <FlaskConical className="w-8 h-8" />
            </div>
            <div className="flex-1">
              <h4 className="text-2xl font-black mb-4 tracking-tight text-primary">Lab Support</h4>
              <p className="text-base text-on-surface/40 mb-8 leading-relaxed italic font-serif">
                "Butuh bantuan teknis terkait pesanan? Artisan dukungan kami siap membantu Anda."
              </p>
              <a href="mailto:support@emeraldroast.com" className="text-[10px] font-black text-primary uppercase tracking-[0.4em] border-b-2 border-[#dbe796] hover:bg-[#dbe796] px-2 py-1 rounded transition-all">
                support@emeraldroast.com
              </a>
            </div>
          </div>

          <div className="bg-neutral-50 p-12 rounded-[3.5rem] flex items-start gap-10 shadow-sm hover:shadow-2xl transition-all duration-700 group border border-neutral-100">
            <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center shrink-0 shadow-xl group-hover:scale-110 transition-all">
              <MapPin className="w-8 h-8 text-primary" />
            </div>
            <div className="flex-1">
              <h4 className="text-2xl font-black mb-4 tracking-tight text-primary">Kunjungi Kami</h4>
              <p className="text-base text-on-surface/40 mb-8 leading-relaxed italic font-serif text-balance">
                "Temui tim barista kami secara langsung di pusat ekosistem botanical kami."
              </p>
              <a href="/lokasi" className="text-[10px] font-black text-primary uppercase tracking-[0.4em] border-b-2 border-[#dbe796] hover:bg-[#dbe796] px-2 py-1 rounded transition-all">
                LIHAT PETA LOKASI Lab
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
