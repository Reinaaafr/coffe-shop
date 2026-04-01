import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { coffeeProducts, pastryProducts, nonCoffeeProducts, signatureProducts } from '@/lib/menu-data';
import { Thermometer, Zap, Clock, Droplets, FlaskConical, Beaker } from 'lucide-react';

export default function Menu() {
  return (
    <div className="flex flex-col w-full">
      {/* HERO SECTION */}
      <section className="pt-32 pb-24 px-6 lg:px-12 max-w-screen-2xl mx-auto w-full flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-24">
        <div className="flex-1 max-w-2xl flex flex-col gap-8 items-start">
          <span className="bg-[#dbe796] px-4 py-1.5 rounded-full text-[10px] font-black text-primary tracking-widest uppercase inline-block font-sans">CERITA RASA KAMI</span>
          <h1 className="text-5xl md:text-7xl font-black tracking-[-0.04em] leading-[1] text-primary text-balance font-serif">
            Seni Seduhan <br />
            <span className="italic text-[#8b9b4a]">Botani.</span>
          </h1>
          <p className="text-lg md:text-xl text-on-surface/40 max-w-sm leading-relaxed text-balance italic font-serif">
            "Bagi kami, tiap cangkir adalah perpaduan unik antara bahan alami dan teknik seduhan yang pas, bikin setiap sesapan terasa spesial."
          </p>
        </div>

        <div className="flex-1 relative w-full aspect-[4/5] lg:aspect-square rounded-[3.5rem] overflow-hidden bg-neutral-100 group border border-neutral-100 shadow-2xl">
          <div className="absolute inset-0 bg-neutral-100 flex items-center justify-center text-on-surface/20 font-black text-[10px] tracking-[0.4em] uppercase italic font-serif">
            [ FOTO ]
          </div>
          <div className="absolute inset-0 bg-linear-to-t from-primary/30 via-transparent to-transparent"></div>
          <div className="absolute top-10 right-10 bg-white/95 backdrop-blur-md px-6 py-2 rounded-full text-[10px] font-black tracking-widest text-[#8b9b4a] uppercase shadow-xl border border-neutral-100">
            PRECISION LAB UNIT
          </div>
        </div>
      </section>

      {/* CATEGORIZED MENU SECTIONS */}
      <div className="space-y-40 pb-40">
        {/* COFFEE SERIES */}
        <section className="px-6 lg:px-12 max-w-screen-2xl mx-auto">
          <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-12 border-t border-neutral-100 pt-20">
            <div className="max-w-2xl">
              <span className="text-[#8b9b4a] text-[10px] font-black uppercase tracking-[0.4em] mb-4 block">SERI EKSTRAKSI</span>
              <h2 className="text-5xl lg:text-6xl font-black tracking-tight mb-6 text-primary font-serif italic text-balance">Koleksi Kopi Lab</h2>
              <p className="text-xl text-on-surface/40 text-balance leading-relaxed italic font-serif">"Pilihan biji kopi terbaik yang dikurasi dari seluruh pelosok negeri."</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {coffeeProducts.map((product) => (
              <Card key={product.id} className="p-0 flex flex-col h-full bg-white group cursor-pointer border-neutral-100 shadow-sm hover:shadow-2xl transition-all duration-700 rounded-[3.5rem] overflow-hidden">
                <div className="w-full aspect-square bg-neutral-100 relative overflow-hidden">
                  {product.badge && (
                    <span className="absolute top-8 left-8 z-10 bg-primary text-white px-6 py-2 rounded-full text-[10px] font-black tracking-widest uppercase shadow-2xl">
                      {product.badge}
                    </span>
                  )}
                  <div className="absolute inset-0 bg-neutral-100 flex items-center justify-center text-on-surface/20 font-black text-[10px] tracking-[0.4em] uppercase italic font-serif">
                    [ FOTO ]
                  </div>
                </div>
                <div className="p-12 flex-1 flex flex-col">
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-3xl font-black tracking-tight group-hover:text-primary transition-colors leading-tight">{product.name}</h3>
                    <span className="font-serif italic text-primary text-xl font-medium">{product.price}</span>
                  </div>
                  <p className="text-lg text-on-surface/40 leading-relaxed mb-12 flex-1 italic font-serif">
                    "{product.description}"
                  </p>
                  <Button variant="secondary" className="w-full rounded-full h-16 transform group-hover:-translate-y-1 transition-all duration-500 font-black tracking-widest uppercase text-[10px] bg-neutral-50 hover:bg-primary hover:text-white border-neutral-200 shadow-sm">
                    DETAIL PRODUK
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* PASTRY AND BAKERY */}
        <section className="px-6 lg:px-12 max-w-screen-2xl mx-auto">
          <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-12 border-t border-neutral-100 pt-20">
            <div className="max-w-2xl">
              <span className="text-[#8b9b4a] text-[10px] font-black uppercase tracking-[0.4em] mb-4 block">DAMPINGAN SEMPURNA</span>
              <h2 className="text-5xl lg:text-6xl font-black tracking-tight mb-6 text-primary font-serif italic text-balance">Pelengkap Rasa</h2>
              <p className="text-xl text-on-surface/40 text-balance leading-relaxed italic font-serif">"Camilan artisan yang dipanggang segar setiap pagi untuk menemani seduhan favorit Anda."</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {pastryProducts.map((product) => (
              <Card key={product.id} className="p-0 flex flex-col h-full bg-white group cursor-pointer border-neutral-100 shadow-sm hover:shadow-2xl transition-all duration-700 rounded-[3.5rem] overflow-hidden">
                <div className="w-full aspect-square bg-neutral-100 relative overflow-hidden">
                  <div className="absolute inset-0 bg-neutral-100 flex items-center justify-center text-on-surface/20 font-black text-[10px] tracking-[0.4em] uppercase italic font-serif">
                    [ FOTO ]
                  </div>
                </div>
                <div className="p-12 flex-1 flex flex-col">
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-3xl font-black tracking-tight group-hover:text-primary transition-colors leading-tight">{product.name}</h3>
                    <span className="font-serif italic text-primary text-xl font-medium">{product.price}</span>
                  </div>
                  <p className="text-lg text-on-surface/40 leading-relaxed mb-12 flex-1 italic font-serif">
                    "{product.description}"
                  </p>
                  <Button variant="secondary" className="w-full rounded-full h-16 transform group-hover:-translate-y-1 transition-all duration-500 font-black tracking-widest uppercase text-[10px] bg-neutral-50 hover:bg-primary hover:text-white border-neutral-200 shadow-sm">
                    DETAIL PRODUK
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* NON COFFEE */}
        <section className="px-6 lg:px-12 max-w-screen-2xl mx-auto">
          <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-12 border-t border-neutral-100 pt-20">
            <div className="max-w-2xl">
              <span className="text-[#8b9b4a] text-[10px] font-black uppercase tracking-[0.4em] mb-4 block">KESEGARAN BOTANI</span>
              <h2 className="text-5xl lg:text-6xl font-black tracking-tight mb-6 text-primary font-serif italic text-balance">Segar & Elegan</h2>
              <p className="text-xl text-on-surface/40 text-balance leading-relaxed italic font-serif">"Eksplorasi rasa non-kafein yang tetap menonjolkan sisi ilmiah kami."</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {nonCoffeeProducts.map((product) => (
              <Card key={product.id} className="p-0 flex flex-col h-full bg-white group cursor-pointer border-neutral-100 shadow-sm hover:shadow-2xl transition-all duration-700 rounded-[3.5rem] overflow-hidden">
                <div className="w-full aspect-square bg-neutral-100 relative overflow-hidden">
                  <div className="absolute inset-0 bg-neutral-100 flex items-center justify-center text-on-surface/20 font-black text-[10px] tracking-[0.4em] uppercase italic font-serif">
                    [ FOTO ]
                  </div>
                </div>
                <div className="p-12 flex-1 flex flex-col">
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-3xl font-black tracking-tight group-hover:text-primary transition-colors leading-tight">{product.name}</h3>
                    <span className="font-serif italic text-primary text-xl font-medium">{product.price}</span>
                  </div>
                  <p className="text-lg text-on-surface/40 leading-relaxed mb-12 flex-1 italic font-serif">
                    "{product.description}"
                  </p>
                  <Button variant="secondary" className="w-full rounded-full h-16 transform group-hover:-translate-y-1 transition-all duration-500 font-black tracking-widest uppercase text-[10px] bg-neutral-50 hover:bg-primary hover:text-white border-neutral-200 shadow-sm">
                    DETAIL PRODUK
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </div>

      {/* BREWING METHOD GUIDE */}
      <section className="py-40 bg-[#f5f3f0]">
        <div className="px-6 lg:px-12 max-w-screen-2xl mx-auto flex flex-col lg:flex-row gap-24 items-center">
          <div className="flex-1">
            <span className="text-[#8b9b4a] text-[10px] font-black uppercase tracking-[0.4em] mb-8 block">METODE LAB</span>
            <h2 className="text-6xl md:text-8xl font-black tracking-[-0.04em] mb-12 leading-[0.85] text-primary font-serif italic text-balance">
              Gaya Seduh <br /> Kami.
            </h2>
            <div className="space-y-12">
              <div className="flex gap-10 group">
                <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center text-white shrink-0 shadow-2xl group-hover:rotate-12 transition-transform">
                  <FlaskConical className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="font-black text-2xl mb-3 tracking-tight text-primary">Gilingan Pas</h4>
                  <p className="text-base text-on-surface/40 leading-relaxed max-w-xs italic font-serif">"Ukuran partikel hasil gilingan diukur untuk memastikan ekstraksi lipid yang optimal."</p>
                </div>
              </div>
              <div className="flex gap-10 group">
                <div className="w-16 h-16 rounded-2xl bg-[#dbe796] flex items-center justify-center text-primary shrink-0 shadow-xl group-hover:-rotate-12 transition-transform">
                  <Clock className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="font-black text-2xl mb-3 tracking-tight text-primary">Presisi Waktu</h4>
                  <p className="text-base text-on-surface/40 leading-relaxed max-w-xs italic font-serif">"Durasi kontak antara air dan kopi dikontrol ketat untuk presisi detik demi detik."</p>
                </div>
              </div>
              <div className="flex gap-10 group">
                <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center text-primary shrink-0 shadow-xl border border-neutral-100 group-hover:scale-110 transition-transform">
                  <Thermometer className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="font-black text-2xl mb-3 tracking-tight text-primary">Stabilitas Suhu</h4>
                  <p className="text-base text-on-surface/40 leading-relaxed max-w-xs italic font-serif">"Suhu air dijaga tetap konstan pada batas toleransi ±0.5° Celsius sepanjang proses."</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 w-full bg-white rounded-[4rem] p-12 aspect-[4/5] lg:aspect-square flex flex-col items-center justify-center relative overflow-hidden group shadow-2xl border border-white">
            <div className="absolute inset-0 bg-neutral-100 flex items-center justify-center text-on-surface/20 font-black text-[10px] tracking-[0.4em] uppercase italic font-serif">
              [ FOTO ]
            </div>
            <div className="absolute inset-0 bg-linear-to-t from-primary/10 via-transparent to-transparent"></div>
            <div className="relative z-10 text-center flex flex-col items-center p-12">
              <div className="w-24 h-24 rounded-[2rem] bg-primary shadow-2xl flex items-center justify-center mb-12 border-4 border-[#dbe796]/20">
                <Beaker className="text-[#dbe796] w-12 h-12" />
              </div>
              <p className="text-2xl md:text-3xl font-black max-w-sm leading-snug text-primary italic font-serif">
                "Kami memperlakukan setiap cangkir kopi layaknya karya seni ilmiah yang harus sempurna luar dan dalam."
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
