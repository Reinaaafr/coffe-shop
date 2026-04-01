export interface Product {
  id: string;
  name: string;
  price: string;
  description: string;
  imageAlt: string;
  image: string;
  badge?: string;
  newArrival?: boolean;
}

export interface SignatureProduct extends Product {
  stats: {
    temp: string;
    tds: string;
    grind: string;
  };
}

export const coffeeProducts: Product[] = [
  {
    id: "c1",
    name: "Iced Americano",
    price: "Rp 32rb",
    description: "Double shot espresso dari biji kopi Ethiopia Yirgacheffe pilihan, disaring khusus untuk rasa yang jernih dan segar.",
    imageAlt: "Gelas Iced Americano",
    image: "/images/menu/iced-americano.jfif"
  },
  {
    id: "c2",
    name: "Pandan Latte",
    price: "Rp 45rb",
    description: "Perpaduan pas esensi pandan alami, susu murni yang creamy, dan biji Arabika pilihan untuk rasa yang unik.",
    imageAlt: "Gelas Pandan Latte",
    image: "/images/menu/pandan-latte.jfif",
    badge: "SIGNATURE"
  },
  {
    id: "c3",
    name: "Oatmilk Latte",
    price: "Rp 42rb",
    description: "Susu gandum kualitas barista yang di-steam sampai suhu 65°C, menonjolkan rasa gurih dari biji kopi Brasil kami.",
    imageAlt: "Cangkir Oatmilk Latte",
    image: "/images/menu/oatmilk-latte.jfif",
    newArrival: true
  }
];

export const pastryProducts: Product[] = [
  {
    id: "p1",
    name: "Butter Croissant",
    price: "Rp 35rb",
    description: "Pastry berlapis dengan mentega Prancis berkualitas, dipanggang sampai garing dan berwarna emas sempurna.",
    imageAlt: "Butter Croissant",
    image: "/images/menu/butter-croissant.jfif"
  },
  {
    id: "p2",
    name: "Pain au Chocolat",
    price: "Rp 42rb",
    description: "Isian cokelat hitam 70% yang lumer di dalam balutan pastry lembut yang berlapis-lapis.",
    imageAlt: "Pain au Chocolat",
    image: "/images/menu/pain-au-chocolat.jfif"
  },
  {
    id: "p3",
    name: "Almond Danish",
    price: "Rp 48rb",
    description: "Krim almond panggang dengan taburan almond renyah di atas adonan danish manis yang lembut.",
    imageAlt: "Almond Danish",
    image: "/images/menu/almond-danish.jfif"
  }
];

export const nonCoffeeProducts: Product[] = [
  {
    id: "nc1",
    name: "Matcha Latte Uji",
    price: "Rp 48rb",
    description: "Bubuk matcha asli dari Uji, Kyoto, diaduk sampai berbusa dengan susu segar untuk rasa yang otentik.",
    imageAlt: "Gelas Matcha Latte",
    image: "/images/menu/matcha-latte.jfif"
  },
  {
    id: "nc2",
    name: "Teh Earl Grey",
    price: "Rp 38rb",
    description: "Teh hitam wangi bergamot yang disajikan dengan irisan lemon segar. Simpel dan menyegarkan.",
    imageAlt: "Cangkir Teh Earl Grey",
    image: "/images/menu/earl-grey-tea.jfif"
  },
  {
    id: "nc3",
    name: "Lemonade Hibiscus",
    price: "Rp 42rb",
    description: "Segarnya bunga kembang sepatu dipadu dengan perasan lemon murni dan soda yang bikin melek.",
    imageAlt: "Gelas Lemonade Hibiscus",
    image: "/images/menu/hibiscus-lemonade.jfif"
  }
];

export const signatureProducts: SignatureProduct[] = [
  {
    id: "s1",
    name: "Ethiopian Cold Distillation",
    price: "Rp 68rb",
    description: "Kopi ini diproses melalui distilasi dingin selama 18 jam menggunakan kepingan es mineral untuk kejernihan rasa floral yang murni.",
    imageAlt: "Alat Cold Distillation",
    image: "", // Placeholders for experimental items
    stats: {
      temp: "2°C",
      tds: "1.25%",
      grind: "Coarse / 900μ"
    }
  },
  {
    id: "s2",
    name: "Botanical Espresso Fusion",
    price: "Rp 55rb",
    description: "Ekstraksi ganda dari biji Brasil yang dicampur dengan minyak esensial bunga elder untuk pengalaman sensorik yang unik.",
    imageAlt: "Cangkir Espresso Fusion",
    image: "", // Placeholders for experimental items
    badge: "EXPERIMENTAL",
    stats: {
      temp: "93.5°C",
      tds: "9.80%",
      grind: "Fine / 200μ"
    }
  }
];
