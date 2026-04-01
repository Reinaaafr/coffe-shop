import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ArrowRight, Leaf, Thermometer, FlaskConical, Quote } from 'lucide-react';
import { SiInstagram, SiX, SiYoutube } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa6';
import { FiPhone, FiMapPin, FiMail } from 'react-icons/fi';
import { coffeeProducts } from '@/lib/menu-data';

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* HERO SECTION */}
      <section className="pt-32 pb-24 px-6 lg:px-12 w-full flex flex-col lg:flex-row gap-16 lg:gap-20 items-center justify-between max-w-screen-2xl mx-auto">
        <div className="flex-1 max-w-2xl flex flex-col gap-8 items-start">
          <span className="bg-[#dbe796] px-4 py-1.5 rounded-full text-[10px] font-bold text-primary tracking-widest uppercase inline-block">SEJAK 2024 — LABORATORIUM BOTANI</span>
          <h1 className="text-5xl md:text-7xl font-black tracking-[-0.04em] leading-[1] text-primary text-balance font-serif">
            Masa Depan <br />
            <span className="italic text-[#8b9b4a]">Kopi</span> di Tiap <br /> Tetesan.
          </h1>
          <p className="text-lg md:text-xl text-on-surface/60 max-w-md leading-relaxed text-balance">
            Teknik presisi berpadu dengan pertumbuhan organik. Tiap biji kopi kami perlakukan layaknya karya ilmiah dan tiap cangkirnya adalah seni botani.
          </p>
          <div className="flex flex-wrap items-center gap-6 mt-4">
            <Link href="/menu">
              <Button variant="primary" size="lg" className="rounded-full px-10 py-6 text-xs tracking-widest uppercase font-black">
                JELAJAHI MENU <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/tentang-kami">
              <Button variant="secondary" size="lg" className="rounded-full px-10 py-6 text-xs tracking-widest uppercase font-black">
                METODE KAMI
              </Button>
            </Link>
          </div>
        </div>

        <div className="flex-1 relative w-full aspect-[4/5] lg:aspect-square rounded-[3.5rem] overflow-hidden bg-neutral-100 group border border-neutral-100 shadow-2xl">
          <div className="absolute inset-0 bg-neutral-100 flex items-center justify-center text-on-surface/20 font-black text-[10px] tracking-[0.4em] uppercase italic font-serif">
            [ FOTO ]
          </div>
          <div className="absolute inset-0 bg-linear-to-t from-primary/30 via-transparent to-transparent"></div>

          {/* Subtle Testimonial Overlay instead of floating card */}
          <div className="absolute bottom-10 left-10 right-10 bg-white/95 backdrop-blur-md p-8 rounded-[2rem] shadow-xl border border-white/20">
            <Quote className="w-8 h-8 text-primary/10 mb-4" />
            <p className="text-base font-black italic text-primary leading-tight font-serif mb-4">
              "Ekstraksi paling presisi yang pernah saya temukan di Jakarta."
            </p>
            <p className="text-[10px] font-black uppercase tracking-widest text-[#8b9b4a]">
              — JAKARTA COFFEE GUIDE
            </p>
          </div>
        </div>
      </section>

      {/* SEASONAL SELECTIONS */}
      <section className="py-32 px-6 lg:px-12 bg-[#f5f3f0]">
        <div className="max-w-screen-2xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-20">
            <div className="max-w-xl">
              <span className="text-[#8b9b4a] text-xs font-bold uppercase tracking-[0.3em] mb-4 block">KURASI PEMESANAN</span>
              <h2 className="text-5xl md:text-6xl font-black tracking-tight mb-6 text-primary">Pilihan Musiman Lab</h2>
              <p className="text-xl text-on-surface/50 text-balance leading-relaxed">
                Menu kurasi tiap tiga bulan yang menonjolkan perpaduan botani langka dan biji kopi pilihan.
              </p>
            </div>
            <Link href="/menu">
              <Button variant="tertiary" className="font-black text-xs tracking-widest flex items-center shrink-0 text-primary">
                LIHAT SEMUA MENU <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {coffeeProducts.slice(0, 3).map((product) => (
              <Card key={product.id} className="p-0 flex flex-col h-full bg-white group cursor-pointer border-neutral-100 shadow-sm hover:shadow-2xl transition-all duration-700 rounded-[2.5rem] overflow-hidden">
                <div className="w-full aspect-square bg-neutral-100 relative overflow-hidden">
                  <div className="absolute inset-0 bg-neutral-100 flex items-center justify-center text-on-surface/20 font-black text-[10px] tracking-[0.4em] uppercase italic font-serif">
                    [ FOTO ]
                  </div>
                  <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-md px-5 py-2 rounded-full text-[10px] font-black tracking-widest text-primary uppercase border border-neutral-100">
                    FEATURED
                  </div>
                </div>
                <div className="p-10 flex-1 flex flex-col">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-3xl font-black tracking-tight group-hover:text-primary transition-colors leading-tight">{product.name}</h3>
                    <span className="font-serif italic text-primary text-xl font-medium">{product.price}</span>
                  </div>
                  <p className="text-base text-on-surface/40 leading-relaxed mb-auto text-balance font-medium italic">
                    "{product.description}"
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* COLLECTIVE HIGHLIGHTS */}
      <section className="py-32 px-6 lg:px-12 bg-white">
        <div className="max-w-screen-2xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-primary text-white p-16 rounded-[3.5rem] flex flex-col justify-end relative overflow-hidden min-h-[600px] border border-neutral-800 shadow-2xl group">
              <div className="absolute inset-0 bg-neutral-100 flex items-center justify-center text-on-surface/20 font-black text-[10px] tracking-[0.4em] uppercase italic font-serif">
                [ FOTO ]
              </div>
              <div className="absolute inset-0 bg-linear-to-t from-primary via-primary/40 to-transparent"></div>
              <div className="relative z-10">
                <h2 className="text-5xl md:text-7xl font-black mb-8 z-10 tracking-tight leading-[0.85] font-serif italic">Langsung dari <br />Petani.</h2>
                <p className="text-xl text-white/60 max-w-md z-10 leading-relaxed text-balance">
                  Kami kerja sama langsung sama petani di Gayo dan Brazil, mastiin mereka dapet harga 40% di atas harga pasar demi keberlanjutan ekosistem.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="bg-neutral-50 p-12 rounded-[3.5rem] flex flex-col justify-between items-start border border-neutral-100 group/f hover:bg-white hover:shadow-2xl transition-all duration-700">
                <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center shadow-xl group-hover/f:bg-primary group-hover/f:text-white transition-all">
                  <Leaf className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-2xl font-black mb-4 tracking-tight text-primary">Zero Waste Lab</h3>
                  <p className="text-base text-on-surface/40 leading-relaxed italic font-serif">"Shop kami pakai sistem air sirkulasi dan kemasan botani 100% kompos."</p>
                </div>
              </div>

              <div className="flex flex-col gap-10">
                <div className="bg-[#dbe796] flex-1 p-10 rounded-[3rem] flex flex-col justify-between group/f hover:scale-[1.03] transition-all border border-primary/5">
                  <div className="w-12 h-12 rounded-xl bg-white/40 flex items-center justify-center group-hover/f:rotate-12 transition-all">
                    <Thermometer className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-black tracking-tight text-primary uppercase text-[10px] tracking-[0.2em]">Micro-Batch Roasting Control</h3>
                </div>
                <div className="bg-primary flex-1 p-10 rounded-[3rem] flex flex-col justify-between text-white group/f hover:scale-[1.03] transition-all border border-neutral-800">
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center group-hover/f:-rotate-12 transition-all">
                    <FlaskConical className="w-6 h-6 text-[#dbe796]" />
                  </div>
                  <h3 className="text-xl font-black tracking-tight uppercase text-[10px] tracking-[0.2em]">Analytical Brewing Precision</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BOTANICAL REVIEWS */}
      <section className="py-32 px-6 lg:px-12 bg-[#f5f3f0]">
        <div className="max-w-screen-2xl mx-auto">
          <div className="flex flex-col items-center text-center mb-24">
            <span className="text-[#8b9b4a] text-[10px] font-black uppercase tracking-[0.4em] mb-8 block">ULASAN EKSPERTIS</span>
            <h2 className="text-6xl md:text-8xl font-black tracking-[-0.04em] text-primary font-serif italic">Cerita Komunitas</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-12 lg:p-20 rounded-[4rem] relative shadow-2xl border border-white group overflow-hidden">
              <Quote className="absolute -top-10 -right-10 w-40 h-40 text-primary/5 transition-transform group-hover:scale-110" />
              <p className="text-2xl md:text-3xl font-medium mb-16 leading-relaxed italic text-primary font-serif relative z-10">
                "Emerald Roast telah mengubah cara kita memandang ekstraksi kopi. Pendekatan laboratorium mereka menghasilkan kejernihan rasa yang luar biasa."
              </p>
              <div className="flex items-center gap-6 relative z-10">
                <div className="w-16 h-16 rounded-full bg-primary/10 overflow-hidden relative border-2 border-primary/20 shadow-sm flex items-center justify-center text-primary font-black italic font-serif">MT</div>
                <div>
                  <h4 className="font-black text-2xl tracking-tight text-primary">Marcus Thorne</h4>
                  <p className="text-[10px] text-primary/40 uppercase font-black tracking-widest">Ketua Asosiasi Barista Internasional</p>
                </div>
              </div>
            </div>

            <div className="bg-primary p-12 lg:p-20 rounded-[4rem] relative text-white shadow-2xl group overflow-hidden border border-neutral-800">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20 blur-3xl"></div>
              <Quote className="absolute -top-10 -right-10 w-40 h-40 text-white/5 transition-transform group-hover:scale-110" />
              <p className="text-2xl md:text-3xl font-medium mb-16 leading-relaxed italic font-serif relative z-10">
                "Kombinasi antara botani dan teknik mesin yang mereka terapkan adalah masa depan industri kopi spesialti di Asia."
              </p>
              <div className="flex items-center gap-6 relative z-10">
                <div className="w-16 h-16 rounded-full bg-white/10 overflow-hidden relative border-2 border-white/20 shadow-sm flex items-center justify-center text-white font-black italic font-serif">EV</div>
                <div>
                  <h4 className="font-black text-2xl tracking-tight">Dr. Elena Vance</h4>
                  <p className="text-[10px] text-white/40 uppercase font-black tracking-widest">Ilmuwan Botani & Kurator Kopi</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="kontak" className="py-40 px-6 lg:px-12 bg-white">
        <div className="max-w-screen-2xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="flex flex-col gap-10 items-start">
              <span className="bg-[#dbe796] px-5 py-2 rounded-full text-[10px] font-black text-primary tracking-[0.3em] uppercase">PENGALAMAN BOTANI</span>
              <h2 className="text-6xl md:text-8xl font-black tracking-[-0.04em] text-primary leading-[0.85] font-serif italic text-balance">
                Hubungi <br /> Kami.
              </h2>
              <p className="text-xl text-on-surface/50 max-w-md leading-relaxed text-balance italic font-serif">
                "Mau tanya soal teknik seduh kami atau pengen pesen biji kopi khusus? Tim artisan kami siap bantu kamu."
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full mt-10">
                <div className="flex flex-col gap-6 group hover:translate-x-2 transition-transform">
                  <div className="w-16 h-16 rounded-2xl bg-neutral-50 flex items-center justify-center shadow-sm group-hover:bg-primary transition-colors">
                    <FiMapPin className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h4 className="font-black text-2xl mb-2 tracking-tight text-primary">Lab Utama</h4>
                    <p className="text-base text-on-surface/40 leading-relaxed font-medium">Jl. Teuku Umar No. 12, <br />Menteng, Jakarta Pusat</p>
                  </div>
                </div>

                <div className="flex flex-col gap-6 group hover:translate-x-2 transition-transform">
                  <div className="w-16 h-16 rounded-2xl bg-neutral-50 flex items-center justify-center shadow-sm group-hover:bg-[#dbe796] transition-colors">
                    <FiPhone className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-black text-2xl mb-2 tracking-tight text-primary">WhatsApp Lab</h4>
                    <p className="text-base text-on-surface/40 leading-relaxed font-medium">+62 811 2233 4455</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-primary rounded-[4rem] p-20 text-white relative overflow-hidden flex flex-col items-center justify-center text-center shadow-2xl border border-neutral-800 group">
              <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full -mr-32 -mt-32 blur-[100px] group-hover:bg-white/10 transition-all duration-1000"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#dbe796]/10 rounded-full -ml-32 -mb-32 blur-[80px]"></div>

              <div className="relative z-10 flex flex-col items-center gap-10">
                <h3 className="text-4xl font-black tracking-tight leading-tight font-serif italic">Ikuti Cerita Riset Kami</h3>
                <p className="text-white/40 mb-4 max-w-xs text-lg font-medium leading-relaxed italic font-serif">
                  "Lihat keseruan di balik layar riset botani dan rilisan kopi terbaru kami."
                </p>

                <div className="flex flex-wrap justify-center gap-6">
                  <a href="#" className="w-16 h-16 rounded-[1.5rem] bg-white/5 hover:bg-[#dbe796] hover:text-primary flex items-center justify-center transition-all duration-500 shadow-xl border border-white/10 hover:scale-110">
                    <SiInstagram className="w-8 h-8" />
                  </a>
                  <a href="#" className="w-16 h-16 rounded-[1.5rem] bg-white/5 hover:bg-[#dbe796] hover:text-primary flex items-center justify-center transition-all duration-500 shadow-xl border border-white/10 hover:scale-110">
                    <SiX className="w-8 h-8" />
                  </a>
                  <a href="#" className="w-16 h-16 rounded-[1.5rem] bg-white/5 hover:bg-[#dbe796] hover:text-primary flex items-center justify-center transition-all duration-500 shadow-xl border border-white/10 hover:scale-110">
                    <SiYoutube className="w-8 h-8" />
                  </a>
                  <a href="#" className="w-16 h-16 rounded-[1.5rem] bg-white/5 hover:bg-[#dbe796] hover:text-primary flex items-center justify-center transition-all duration-500 shadow-xl border border-white/10 hover:scale-110">
                    <FaLinkedin className="w-8 h-8" />
                  </a>
                </div>

                <button className="bg-[#dbe796] text-primary font-black uppercase text-xs tracking-[0.3em] px-16 py-8 rounded-full hover:bg-white transition-all transform hover:-translate-y-2 shadow-2xl w-full sm:w-auto mt-6">
                  Ngobrol di WhatsApp
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
