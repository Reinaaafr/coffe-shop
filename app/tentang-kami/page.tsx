import React from 'react';
import Link from 'next/link';
import { Leaf, FlaskConical, Thermometer, Droplet, Beaker, ArrowRight } from 'lucide-react';
import { shopActivities } from '@/lib/activity-data';
import { customerMoments } from '@/lib/community-data';

export default function TentangKami() {
  return (
    <div className="flex flex-col w-full">
      {/* MANIFESTO SECTION (BALANCED & WIDE) */}
      <section className="pt-32 pb-24 px-6 lg:px-12 max-w-screen-2xl mx-auto w-full flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-24">
        <div className="flex-1 max-w-2xl flex flex-col gap-10 items-start">
          <span className="bg-[#dbe796] px-5 py-2 rounded-full text-[10px] font-black text-primary tracking-[0.3em] uppercase inline-block font-sans">SEJAK 2024 — LABORATORIUM BOTANI</span>
          <h1 className="text-5xl md:text-7xl font-black tracking-[-0.04em] leading-[0.85] text-primary text-balance font-serif">
            Masa Depan <br />
            <span className="italic text-[#8b9b4a]">Kopi</span> di Tiap Tetesan.
          </h1>
          <p className="text-xl text-on-surface/40 max-w-xl leading-relaxed text-balance italic font-serif">
            "Teknik presisi berpadu dengan pertumbuhan organik. Tiap biji kopi kami perlakukan layaknya karya ilmiah dan tiap cangkirnya adalah seni botani."
          </p>
          <div className="flex flex-wrap gap-6 mt-4">
            <Link
              href="/menu"
              className="bg-primary text-white px-10 py-5 rounded-full text-[10px] font-black uppercase tracking-[0.3em] flex items-center gap-4 hover:bg-[#002d1e] transition-all transform hover:-translate-y-1 shadow-2xl shadow-primary/20"
            >
              JELAJAHI MENU <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="#pillars"
              className="bg-white text-primary border border-neutral-100 px-10 py-5 rounded-full text-[10px] font-black uppercase tracking-[0.3em] hover:bg-neutral-50 transition-all transform hover:-translate-y-1 shadow-sm"
            >
              METODE KAMI
            </Link>
          </div>
        </div>

        <div className="flex-1 w-full aspect-square relative rounded-[4rem] overflow-hidden bg-neutral-100 group shadow-2xl border border-neutral-100">
          <div className="absolute inset-0 bg-neutral-100 flex items-center justify-center text-on-surface/20 font-black text-[10px] tracking-[0.4em] uppercase italic font-serif">
            [ FOTO ]
          </div>
          <div className="absolute inset-0 bg-linear-to-t from-primary/30 via-transparent to-transparent"></div>

          {/* Testimonial Overlay Card */}
          <div className="absolute bottom-10 left-10 right-10 md:left-auto md:max-w-md bg-white/95 backdrop-blur-md p-10 rounded-[3rem] shadow-2xl border border-white/20 transform group-hover:-translate-y-2 transition-transform duration-700">
            <div className="mb-6 opacity-20">
              <svg width="40" height="30" viewBox="0 0 40 30" fill="currentColor" className="text-primary">
                <path d="M11.4286 0L14.2857 5.71429C14.2857 5.71429 17.1429 11.4286 17.1429 17.1429C17.1429 24.2857 11.4286 30 4.28571 30C2.14286 30 0 27.8571 0 25.7143C0 23.5714 2.14286 21.4286 4.28571 21.4286C6.42857 21.4286 8.57143 23.5714 8.57143 23.5714C8.57143 23.5714 11.4286 21.4286 11.4286 17.1429C11.4286 12.8571 8.57143 8.57143 8.57143 8.57143L5.71429 5.71429L11.4286 0ZM34.2857 0L37.1429 5.71429C37.1429 5.71429 40 11.4286 40 17.1429C40 24.2857 34.2857 30 27.1429 30C25 30 22.8571 27.8571 22.8571 25.7143C22.8571 23.5714 25 21.4286 27.1429 21.4286C29.2857 21.4286 31.4286 23.5714 31.4286 23.5714C31.4286 23.5714 34.2857 21.4286 34.2857 17.1429C34.2857 12.8571 31.4286 8.57143 31.4286 8.57143L28.5714 5.71429L34.2857 0Z" />
              </svg>
            </div>
            <p className="text-xl font-black italic text-primary leading-snug mb-6 font-serif">
              "Ekstraksi paling presisi yang pernah saya temukan di Jakarta."
            </p>
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-on-surface/30">
              — JAKARTA COFFEE GUIDE
            </p>
          </div>
        </div>
      </section>

      {/* THREE PILLARS */}
      <section id="pillars" className="py-32 px-6 lg:px-12 bg-[#f5f3f0] w-full">
        <div className="max-w-screen-2xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col gap-10 p-12 bg-white rounded-[3.5rem] shadow-sm border border-neutral-100 hover:shadow-2xl transition-all duration-700 group">
              <div className="w-16 h-16 bg-primary text-white rounded-2xl flex items-center justify-center shadow-xl group-hover:rotate-12 transition-transform">
                <Leaf className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-3xl font-black tracking-tight mb-4 text-primary leading-tight">Bahan Baku Berkelanjutan</h3>
                <p className="text-on-surface/40 text-base leading-relaxed italic font-serif">"Kami kerja sama langsung sama petani yang peduli lingkungan. Tiap biji kopi adalah hasil upaya menjaga alam."</p>
              </div>
            </div>
            <div className="flex flex-col gap-10 p-12 bg-white rounded-[3.5rem] shadow-sm border border-neutral-100 hover:shadow-2xl transition-all duration-700 group">
              <div className="w-16 h-16 bg-[#dbe796] text-primary rounded-2xl flex items-center justify-center shadow-xl group-hover:-rotate-12 transition-transform">
                <FlaskConical className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-3xl font-black tracking-tight mb-4 text-primary leading-tight">Metode Eksperimental</h3>
                <p className="text-on-surface/40 text-base leading-relaxed italic font-serif">"Tiap hari kami bereksperimen di lab, nyari cara-cara baru buat ciptain profil rasa unik yang belum pernah kamu temuin."</p>
              </div>
            </div>
            <div className="flex flex-col gap-10 p-12 bg-white rounded-[3.5rem] shadow-sm border border-neutral-100 hover:shadow-2xl transition-all duration-700 group">
              <div className="w-16 h-16 bg-primary text-white rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                <Thermometer className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-3xl font-black tracking-tight mb-4 text-primary leading-tight">Ketelitian Teknis</h3>
                <p className="text-on-surface/40 text-base leading-relaxed italic font-serif">"Dari suhu air sampai kehalusan gilingan, semua kami ukur dengan teliti supaya kopi selalu konsisten enaknya."</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SCIENCE SECTION */}
      <section className="py-40 px-6 lg:px-12 max-w-screen-2xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-12">
          <div className="max-w-2xl">
            <span className="text-[#8b9b4a] text-[10px] font-black uppercase tracking-[0.4em] mb-4 block">SAINS EKSTRAKSI</span>
            <h2 className="text-5xl md:text-7xl font-black tracking-tight mb-8 text-primary font-serif italic">Sains di Balik Ekstraksi Sempurna</h2>
            <p className="text-xl text-on-surface/40 text-balance leading-relaxed italic font-serif">"Bagaimana kami mendefinisikan ulang standar kualitas melalui pendekatan laboratorium yang metodis."</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="bg-primary rounded-[4rem] p-16 flex flex-col justify-end relative overflow-hidden min-h-[600px] group border border-neutral-800 shadow-2xl">
            <div className="absolute inset-0 bg-neutral-100 flex items-center justify-center text-on-surface/20 font-black text-[10px] tracking-[0.4em] uppercase italic font-serif">
              [ FOTO ]
            </div>
            <div className="absolute inset-0 bg-linear-to-t from-primary via-primary/20 to-transparent"></div>
            <div className="relative z-10 p-4">
              <h3 className="text-4xl font-black mb-6 tracking-tight text-white leading-tight font-serif italic">Profil <br />Molekuler</h3>
              <p className="text-xl text-white/50 max-w-sm leading-relaxed text-balance">Analisis kimiawi untuk memahami senyawa volatil yang memberikan aroma khas pada setiap varietas.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-10">
            <div className="bg-[#f5f3f0] rounded-[3.5rem] p-12 flex flex-col justify-center border border-neutral-100 hover:bg-white hover:shadow-2xl transition-all duration-700 group/card">
              <div className="w-20 h-20 rounded-3xl bg-white flex items-center justify-center shadow-xl mb-8 group-hover/card:bg-primary group-hover/card:text-white transition-all">
                <Beaker className="w-10 h-10" />
              </div>
              <h3 className="text-3xl font-black mb-4 tracking-tight text-primary">Dinamika Hidrasi</h3>
              <p className="text-lg text-on-surface/40 leading-relaxed text-balance italic font-serif">"Kami menggunakan air terfiltrasi dengan rasio mineral spesifik untuk rasa paling optimal."</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="bg-[#dbe796] rounded-[3rem] p-10 flex flex-col justify-between hover:scale-[1.03] transition-all duration-500 border border-primary/5">
                <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center shadow-lg mb-8">
                  <Thermometer className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h4 className="font-black text-2xl mb-2 tracking-tight text-primary">Stabilitas Termal</h4>
                  <p className="text-[10px] text-primary/40 font-black uppercase tracking-[0.2em]">Kontrol ±0.1°C Real-time</p>
                </div>
              </div>

              <div className="bg-primary rounded-[3rem] p-10 flex flex-col justify-between hover:scale-[1.03] transition-all duration-500 text-white border border-neutral-800 shadow-xl">
                <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center shadow-lg mb-8">
                  <Droplet className="w-8 h-8 text-[#dbe796]" />
                </div>
                <div>
                  <h4 className="font-black text-2xl mb-2 tracking-tight">Kalibrasi TDS</h4>
                  <p className="text-[10px] text-white/40 font-black uppercase tracking-[0.2em]">Total Dissolved Solids</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ACTIVITIES SECTION */}
      <section className="py-40 px-6 lg:px-12 bg-[#f5f3f0]">
        <div className="max-w-screen-2xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-12">
            <div className="max-w-2xl">
              <span className="text-[#8b9b4a] text-[10px] font-black uppercase tracking-[0.4em] mb-4 block">CERITA PERJALANAN</span>
              <h2 className="text-5xl md:text-7xl font-black tracking-tight text-primary font-serif italic">Kabar & Cerita Lab</h2>
            </div>
            <p className="text-on-surface/40 max-w-sm text-xl leading-relaxed text-balance italic font-serif">
              "Inilah momen kami saat menjelajahi dunia kopi dan berbagi ilmu baru bareng komunitas."
            </p>
          </div>

          <div className="flex overflow-x-auto pb-16 gap-12 no-scrollbar snap-x snap-mandatory">
            {shopActivities.map((activity) => (
              <div
                key={activity.id}
                className="min-w-[320px] md:min-w-[450px] bg-white rounded-[3.5rem] overflow-hidden border border-neutral-100 shadow-sm hover:shadow-2xl transition-all duration-700 snap-start flex flex-col group"
              >
                <div className="aspect-[4/3] bg-neutral-100 relative overflow-hidden">
                  <div className="absolute inset-0 bg-neutral-100 flex items-center justify-center text-on-surface/20 font-black text-[10px] tracking-[0.4em] uppercase italic font-serif">
                    [ FOTO ]
                  </div>
                  <div className="absolute top-8 left-8 bg-white/95 backdrop-blur-md px-6 py-2 rounded-full shadow-xl text-[10px] font-black text-primary tracking-[0.2em] uppercase border border-neutral-100">
                    {activity.date}
                  </div>
                </div>

                <div className="p-12 flex flex-col flex-1">
                  <h3 className="text-3xl font-black mb-6 group-hover:text-primary transition-colors tracking-tight leading-tight">{activity.title}</h3>
                  <p className="text-lg text-on-surface/40 leading-relaxed mb-10 flex-1 italic font-serif">
                    "{activity.description}"
                  </p>
                  <div className="pt-8 border-t border-neutral-50 flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary/20">LOG.{activity.id}</span>
                    <ArrowRight className="w-6 h-6 text-primary/20 group-hover:text-primary transition-all group-hover:translate-x-2" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOUNDER'S VISION */}
      <section className="py-40 px-6 lg:px-12 max-w-screen-2xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-24 items-center">
          <div className="flex-1 order-2 lg:order-1">
            <span className="bg-[#dbe796] px-5 py-2 rounded-full text-[10px] font-black text-primary tracking-[0.3em] uppercase mb-10 inline-block">PESAN PENDIRI</span>
            <h2 className="text-6xl md:text-8xl font-black tracking-[-0.04em] mb-12 leading-[0.85] text-primary font-serif italic text-balance">
              Membangun <br />Masa Depan <br /> Kopi.
            </h2>
            <div className="space-y-10 text-on-surface/40 leading-relaxed text-xl italic font-serif">
              <p className="text-3xl text-primary leading-snug">
                "Bagi kami, secangkir kopi itu berharga. Kami memperlakukannya dengan penuh rasa hormat, seperti sebuah karya seni botani."
              </p>
              <p className="font-medium not-italic text-on-surface/50">
                Visi kami simpel: jadi jembatan antara petani lokal dan teknologi modern supaya semua bisa ngerasain manfaatnya secara adil.
              </p>
            </div>
            <div className="mt-16 flex items-center gap-8">
              <div className="w-20 h-[4px] bg-primary rounded-full"></div>
              <span className="font-black text-primary uppercase tracking-[0.3em] text-[10px]">Aristhone Vance — Founder</span>
            </div>
          </div>
          <div className="flex-1 w-full aspect-[4/5] bg-neutral-50 rounded-[4rem] relative overflow-hidden order-1 lg:order-2 group border border-neutral-100 shadow-2xl">
            <div className="absolute inset-0 bg-neutral-100 flex items-center justify-center text-on-surface/20 font-black text-[10px] tracking-[0.4em] uppercase italic font-serif">
              [ FOTO ]
            </div>
            <div className="absolute bottom-12 right-12 bg-white/95 backdrop-blur-xl p-12 rounded-[3.5rem] shadow-2xl max-w-xs border border-white/20">
              <p className="text-[10px] font-black text-primary uppercase mb-4 tracking-[0.4em]">FILOSOFI</p>
              <p className="text-xl font-black italic text-primary leading-snug font-serif">"Ketelitian adalah bentuk penghormatan tertinggi pada alam."</p>
            </div>
          </div>
        </div>
      </section>

      {/* COMMUNITY GALLERY */}
      <section className="py-40 px-6 lg:px-12 max-w-screen-2xl mx-auto border-t border-neutral-100 bg-neutral-50 rounded-[5rem]">
        <div className="text-center mb-28">
          <span className="text-[#8b9b4a] text-[10px] font-black uppercase tracking-[0.4em] mb-8 block">LINGKARAN SOSIAL</span>
          <h2 className="text-6xl md:text-7xl font-black tracking-tight mb-8 text-primary font-serif italic text-balance">Keseruan Teman Emerald</h2>
          <p className="text-2xl text-on-surface/40 max-w-3xl mx-auto leading-relaxed text-balance italic font-serif">
            "Lihat keriuhan momen seru di tiap sudut lab kami. Yuk, berbagi momen kamu pakai hashtag <span className="text-primary font-black not-italic px-2 bg-[#dbe796] rounded-md">#EmeraldRoast</span>."
          </p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-10 space-y-10">
          {customerMoments.map((moment) => (
            <div
              key={moment.id}
              className={`break-inside-avoid relative group overflow-hidden rounded-[3.5rem] bg-white ${moment.aspect} border border-neutral-100 shadow-sm transition-all duration-700 hover:shadow-2xl hover:-translate-y-2`}
            >
              <div className="absolute inset-0 bg-neutral-100 flex items-center justify-center text-on-surface/20 font-black text-[10px] tracking-[0.4em] uppercase italic font-serif">
                [ FOTO ]
              </div>
              <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-all duration-700 flex items-end p-12 backdrop-blur-sm">
                <div className="transform translate-y-8 group-hover:translate-y-0 transition-transform duration-700">
                  <p className="text-white text-[10px] font-black uppercase tracking-[0.3em] mb-4 opacity-50">{moment.tag}</p>
                  <p className="text-white text-xl font-black leading-tight italic font-serif">
                    {moment.caption}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="px-6 lg:px-12 py-40 max-w-screen-2xl mx-auto">
        <div className="bg-primary rounded-[5rem] p-24 lg:p-32 text-center text-white relative overflow-hidden shadow-2xl border border-neutral-800 group">
          <div className="absolute -left-32 -bottom-32 w-96 h-96 bg-white/5 rounded-full blur-[120px]"></div>
          <div className="absolute right-0 top-0 w-80 h-80 bg-[#dbe796]/10 rounded-full blur-[100px]"></div>

          <h2 className="text-5xl md:text-8xl font-black mb-16 relative z-10 leading-[0.85] tracking-[-0.04em] font-serif italic text-balance">Siap Merasakan <br />Masa Depan <span className="text-[#dbe796]">Kopi?</span></h2>
          <div className="flex flex-col sm:flex-row justify-center gap-8 relative z-10">
            <Link
              href="/lokasi"
              className="bg-[#dbe796] text-primary font-black uppercase text-xs tracking-[0.2em] px-16 py-8 rounded-full hover:bg-white transition-all transform hover:-translate-y-2 shadow-2xl"
            >
              Kunjungi Lab Kami
            </Link>
            <Link
              href="/menu"
              className="bg-white/10 backdrop-blur-xl border border-white/20 hover:border-white/50 font-black uppercase text-xs tracking-[0.2em] px-16 py-8 rounded-full transition-all transform hover:-translate-y-2 shadow-2xl"
            >
              Lihat Menu Kami
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
