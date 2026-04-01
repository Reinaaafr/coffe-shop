import React from 'react';
import { Card } from '@/components/ui/Card';
import { labLocations } from '@/lib/activity-data';
import { MapPin, Clock, Navigation, Wifi, Coffee, Leaf } from 'lucide-react';

export default function Lokasi() {
  return (
    <div className="flex flex-col w-full">
      {/* HERO SECTION */}
      <section className="pt-32 pb-24 px-6 lg:px-12 max-w-screen-2xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-20 items-start mb-24">
          <div className="flex-1 max-w-2xl flex flex-col gap-8 items-start">
            <span className="bg-[#dbe796] px-4 py-1.5 rounded-full text-[10px] font-black text-primary tracking-widest uppercase inline-block">LOKASI KAMI</span>
            <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[1] text-primary text-balance font-serif">
              Mampir ke <br />
              <span className="italic text-[#8b9b4a]">Lab Kopi</span> Kami.
            </h1>
            <p className="text-lg md:text-xl text-on-surface/40 max-w-md leading-relaxed text-balance italic font-serif">
              "Tempat di mana teknik seduhan pas bertemu dengan suasana alam yang tenang. Yuk, mampir ke salah satu dari tiga lokasi kami di Jakarta."
            </p>
          </div>

          <div className="flex-1 w-full aspect-video rounded-[4rem] overflow-hidden bg-[#1b1c1a] relative shadow-2xl border border-neutral-800 group">
            <div className="absolute inset-0 bg-neutral-100 flex items-center justify-center text-on-surface/20 font-black text-[10px] tracking-[0.4em] uppercase italic font-serif">
              [ FOTO ]
            </div>
            <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent opacity-60"></div>

            {/* Precision Lab Markers */}
            <div className="absolute top-1/3 left-1/4 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center ring-1 ring-primary/40 animate-pulse">
              <div className="w-3 h-3 rounded-full bg-primary shadow-[0_0_20px_rgba(0,70,46,1)]"></div>
            </div>
            <div className="absolute top-1/2 left-1/2 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center ring-1 ring-primary/40 animate-pulse delay-700">
              <div className="w-3 h-3 rounded-full bg-primary shadow-[0_0_20px_rgba(0,70,46,1)]"></div>
            </div>
            <div className="absolute bottom-1/3 right-1/4 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center ring-1 ring-primary/40 animate-pulse delay-1000">
              <div className="w-3 h-3 rounded-full bg-primary shadow-[0_0_20px_rgba(0,70,46,1)]"></div>
            </div>

            <div className="absolute bottom-10 left-10 right-10 bg-white/10 backdrop-blur-md p-8 rounded-[2.5rem] flex flex-col md:flex-row justify-between items-center gap-8 shadow-2xl border border-white/10">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-[#dbe796] rounded-2xl flex items-center justify-center text-primary shrink-0 shadow-xl">
                  <Navigation className="w-7 h-7" />
                </div>
                <div className="text-white">
                  <h4 className="font-black text-xl tracking-tight">Cari Lab Terdekat?</h4>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-black font-serif italic">KALIBRASI GPS AKTIF</p>
                </div>
              </div>
              <button className="bg-white text-primary px-10 py-4 rounded-full text-[10px] font-black uppercase tracking-[0.2em] hover:bg-[#dbe796] transition-all transform hover:-translate-y-1 shadow-2xl w-full md:w-auto">
                Buka Peta
              </button>
            </div>
          </div>
        </div>

        {/* BRANCH CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {labLocations.map((loc) => (
            <Card key={loc.id} className="p-0 border border-neutral-100 shadow-sm hover:shadow-2xl cursor-pointer transition-all duration-700 overflow-hidden group bg-white rounded-[3.5rem]">
              <div className="aspect-[4/3] bg-neutral-100 relative overflow-hidden">
                <div className="absolute inset-0 bg-neutral-100 flex items-center justify-center text-on-surface/20 font-black text-[10px] tracking-[0.4em] uppercase italic font-serif">
                  [ FOTO ]
                </div>
                <div className="absolute top-8 left-8 bg-white/95 backdrop-blur-md text-primary text-[10px] uppercase font-black tracking-widest px-6 py-2 rounded-full shadow-xl z-10 border border-neutral-100">
                  {loc.typeBadge}
                </div>
              </div>

              <div className="p-12">
                <h3 className="text-3xl font-black mb-8 group-hover:text-primary transition-colors tracking-tight leading-tight">{loc.name}</h3>
                <div className="flex flex-col gap-6 text-base text-on-surface/40 mb-12">
                  <div className="flex items-center gap-6 group/item">
                    <div className="w-12 h-12 rounded-2xl bg-neutral-50 flex items-center justify-center shrink-0 group-hover/item:bg-primary group-hover/item:text-white transition-colors">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <span className="leading-relaxed font-medium italic font-serif">"{loc.address}"</span>
                  </div>
                  <div className="flex items-center gap-6 group/item">
                    <div className="w-12 h-12 rounded-2xl bg-neutral-50 flex items-center justify-center shrink-0 group-hover/item:bg-[#dbe796] transition-colors">
                      <Clock className="w-6 h-6 text-primary" />
                    </div>
                    <span className="leading-relaxed font-medium">{loc.hours}</span>
                  </div>
                </div>

                <div className="pt-10 border-t border-neutral-50 flex justify-between items-center group/btn">
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary/20 group-hover/btn:text-primary transition-colors italic font-serif">Lihat Rute Lab</span>
                  <div className="w-14 h-14 rounded-full bg-neutral-50 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all shadow-sm border border-neutral-100">
                    <Navigation className="w-6 h-6 transition-transform group-hover:-rotate-12" />
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* AMENITIES BANNER */}
      <section className="px-6 lg:px-12 pb-40 max-w-screen-2xl mx-auto">
        <div className="bg-[#f5f3f0] rounded-[4rem] p-0 flex flex-col lg:flex-row overflow-hidden relative shadow-sm border border-neutral-100 group">
          <div className="p-16 lg:p-32 flex-1 flex flex-col justify-center items-start gap-12">
            <div className="flex flex-col gap-6">
              <span className="bg-primary text-white text-[10px] font-black uppercase tracking-[0.4em] px-6 py-2 rounded-full self-start">PENGALAMAN</span>
              <h2 className="text-6xl lg:text-8xl font-black tracking-[-0.04em] text-primary leading-[0.85] text-balance font-serif italic text-balance">Rasakan Suasana <br /><span className="text-[#8b9b4a]">Alam</span> Maksimal.</h2>
            </div>
            <p className="text-on-surface/40 leading-relaxed max-w-xl text-xl font-medium italic font-serif">
              "Setiap sudut lab kami dirancang khusus dengan koleksi tanaman asli dan area seduh terbuka, agar Anda dapat mengapresiasi keindahan botani sembari menikmati kopi."
            </p>
            <div className="flex flex-wrap gap-6 mt-4">
              <span className="bg-white text-primary px-10 py-5 rounded-full font-black text-[10px] uppercase tracking-[0.3em] flex items-center gap-4 shadow-xl border border-neutral-50 hover:scale-105 transition-transform">
                <Leaf className="w-6 h-6 text-[#8b9b4a]" /> Indoor Garden
              </span>
              <span className="bg-white text-primary px-10 py-5 rounded-full font-black text-[10px] uppercase tracking-[0.3em] flex items-center gap-4 shadow-xl border border-neutral-50 hover:scale-105 transition-transform">
                <Coffee className="w-6 h-6 text-primary" /> Brewing Lab
              </span>
              <span className="bg-white text-primary px-10 py-5 rounded-full font-black text-[10px] uppercase tracking-[0.3em] flex items-center gap-4 shadow-xl border border-neutral-50 hover:scale-105 transition-transform">
                <Wifi className="w-6 h-6 text-primary/20" /> Gigabit Fiber
              </span>
            </div>
          </div>
          <div className="w-full lg:w-5/12 min-h-[600px] bg-primary relative flex items-center justify-center overflow-hidden border-l border-neutral-800">
            <div className="absolute inset-0 bg-neutral-100 flex items-center justify-center text-on-surface/20 font-black text-[10px] tracking-[0.4em] uppercase italic font-serif">
              [ FOTO ]
            </div>
            <div className="absolute inset-0 bg-linear-to-br from-primary/80 to-transparent"></div>
            <div className="relative z-10 p-24 text-center flex flex-col items-center">
              <div className="w-32 h-32 rounded-full bg-white/10 backdrop-blur-3xl flex items-center justify-center mb-10 border border-white/20 shadow-2xl transition-transform duration-700 group-hover:rotate-12">
                <Leaf className="w-14 h-14 text-white" />
              </div>
              <p className="text-white/40 font-black text-[10px] uppercase tracking-[0.5em] leading-relaxed font-serif italic">
                ECO-SYSTEM <br /> BOTANICAL <br /> LABORATORY
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
