export interface Activity {
  id: string;
  title: string;
  date: string;
  description: string;
  imageAlt: string;
  image: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
}

export interface LocationData {
  id: string;
  name: string;
  address: string;
  hours: string;
  typeBadge: string;
  image: string;
}

export const shopActivities: Activity[] = [
  {
    id: "a1",
    title: "Ekspedisi Biji Kopi Gayo",
    date: "Februari 2024",
    description: "Perjalanan tim lab kami ke dataran tinggi Gayo untuk mengkurasi biji kopi dengan proses fermentasi anaerobik terbaru.",
    imageAlt: "Gayo Coffee Expedition",
    image: "/images/tentang_kami/gayo-coffee-expedition.jfif"
  },
  {
    id: "a2",
    title: "Workshop Barista Komunitas",
    date: "Januari 2024",
    description: "Berbagi teknik ekstraksi presisi dengan komunitas kopi lokal di Jakarta Pusat.",
    imageAlt: "Barista Workshop",
    image: "/images/tentang_kami/barista-workshop.jfif"
  },
  {
    id: "a3",
    title: "Peresmian Menteng Lab",
    date: "Desember 2023",
    description: "Momen bersejarah pembukaan pusat riset botani dan kopi pertama kami di Menteng.",
    imageAlt: "Menteng Branch Opening",
    image: "/images/tentang_kami/menteng-branch-opening.jfif"
  }
];

export const coreFeatures: Feature[] = [
  {
    id: "f1",
    title: "Zero Waste Lab",
    description: "Our shops utilize circular water systems and 100% compostable botanical packaging."
  },
  {
    id: "f2",
    title: "Micro-Batch Roasting Control",
    description: "We bypass traditional distributors to work directly with estates in Ethiopia and Brazil, ensuring farmers receive 40% above fair-trade prices."
  },
  {
    id: "f3",
    title: "Analytical Brewing",
    description: "Precision temperature control within 0.1 degree increments to extract the peak floral profile."
  }
];

export const labLocations: LocationData[] = [
  {
    id: "l1",
    name: "Menteng",
    address: "Jl. Teuku Umar No. 12, Menteng, Jakarta Pusat",
    hours: "07:00 — 22:00 (Setiap Hari)",
    typeBadge: "FLAGSHIP",
    image: "/images/lokasi/store-menteng.jfif"
  },
  {
    id: "l2",
    name: "SCBD",
    address: "Pacific Place Mall, Ground Floor, Jakarta Selatan",
    hours: "08:00 — 21:00 (Senin - Jumat)",
    typeBadge: "BUSINESS DISTRICT",
    image: "/images/lokasi/store-scbd.jfif"
  },
  {
    id: "l3",
    name: "Kemang",
    address: "Jl. Kemang Raya No. 45, Bangka, Jakarta Selatan",
    hours: "09:00 — 23:00 (Setiap Hari)",
    typeBadge: "COMMUNITY LAB",
    image: "/images/lokasi/store-kemang.jfif"
  }
];
