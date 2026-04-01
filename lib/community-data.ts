export interface CustomerMoment {
  id: string;
  imageAlt: string;
  image: string;
  tag: string;
  caption: string;
  aspect: string;
}

export const customerMoments: CustomerMoment[] = [
  {
    id: "m1",
    imageAlt: "Pothos Corner Cafe Moment",
    image: "/images/tentang_kami/coffee-corner.jfif",
    tag: "@user1",
    caption: "Coffee & Read",
    aspect: "aspect-4/5"
  },
  {
    id: "m2",
    imageAlt: "Group Discussion Moment",
    image: "/images/tentang_kami/group-discussion.jfif",
    tag: "@team_abc",
    caption: "Collaboration",
    aspect: "aspect-square"
  },
  {
    id: "m3",
    imageAlt: "Latte Art Closeup",
    image: "/images/tentang_kami/latte-art.jfif",
    tag: "@coffee_enthusiast",
    caption: "Minimalist Art",
    aspect: "aspect-3/4"
  },
  {
    id: "m4",
    imageAlt: "Barista Precision Pour",
    image: "/images/tentang_kami/barista-precision.jfif",
    tag: "@barista_life",
    caption: "Liquid Lab",
    aspect: "aspect-4/3"
  },
  {
    id: "m5",
    imageAlt: "Window Seat Reflection",
    image: "/images/tentang_kami/window-reflection.jfif",
    tag: "@jakarta_vibes",
    caption: "Afternoon Glow",
    aspect: "aspect-square"
  },
  {
    id: "m6",
    imageAlt: "Minimalist Exterior View",
    image: "/images/tentang_kami/minimalist-exterior.jfif",
    tag: "@arch_daily",
    caption: "Botanical Facade",
    aspect: "aspect-4/5"
  }
];
