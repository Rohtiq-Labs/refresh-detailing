export type Locale = "en" | "ur";

const en = {
  metadata: {
    title: "Refresh Detailing — Premium Mobile Car Detailing | Liverpool & Sydney",
    description:
      "Luxury mobile interior and exterior car detailing and paint protection across Liverpool and Sydney.",
  },
  brand: "Refresh Detailing",
  brandMark: "refresh",
  navigation: {
    services: "Services",
    showcase: "Showcase",
    process: "Process",
    contact: "Contact",
    book: "Book Your Detail",
    menu: "Menu",
    closeMenu: "Close menu",
  },
  hero: {
    ariaLabel: "Refresh Detailing showcase",
    images: [
      {
        src: "/assets/img-01.jpg",
        alt: "Premium detailed vehicle showcase one",
      },
      {
        src: "/assets/img-02.jpg",
        alt: "Premium detailed vehicle showcase two",
      },
      {
        src: "/assets/img-03.jpg",
        alt: "Premium detailed vehicle showcase three",
      },
    ],
  },
  services: {
    eyebrow: "What We Offer",
    title: "Featured Services",
    description:
      "Three disciplines. One standard. Finished by hand, on site.",
    explorePrefix: "Explore",
    items: [
      {
        number: "01",
        title: "Interior Detailing",
        description:
          "Deep extraction, leather care, and odour elimination — restored panel by panel.",
      },
      {
        number: "02",
        title: "Exterior Detail",
        description:
          "Hand wash, decontamination, and machine polish for true paint depth.",
      },
      {
        number: "03",
        title: "Paint Protection",
        description:
          "Ceramic coatings that deepen gloss and keep every wash effortless.",
      },
    ],
  },
  showcase: {
    eyebrow: "The Gallery",
    title: "The Work Speaks in Reflections",
    images: [
      {
        src: "/assets/img-04.jpg",
        alt: "Detailed vehicle finish showcase four",
      },
      {
        src: "/assets/img-05.jpg",
        alt: "Detailed vehicle finish showcase five",
      },
      {
        src: "/assets/img-06.jpg",
        alt: "Detailed vehicle finish showcase six",
      },
      {
        src: "/assets/img-07.jpg",
        alt: "Detailed vehicle finish showcase seven",
      },
      {
        src: "/assets/img-08.jpg",
        alt: "Detailed vehicle finish showcase eight",
      },
      {
        src: "/assets/img-09.jpg",
        alt: "Detailed vehicle finish showcase nine",
      },
      {
        src: "/assets/img-10.jpg",
        alt: "Detailed vehicle finish showcase ten",
      },
      {
        src: "/assets/img-11.jpg",
        alt: "Detailed vehicle finish showcase eleven",
      },
      {
        src: "/assets/img-12.jpg",
        alt: "Detailed vehicle finish showcase twelve",
      },
    ],
  },
  testimonials: {
    previous: "Previous testimonial",
    next: "Next testimonial",
    items: [
      {
        quote:
          "They came to my office in the city and gave the car a finish better than the dealership ever did. Effortless, and genuinely luxury.",
        name: "Olivia Bennett",
        location: "Liverpool",
      },
      {
        quote:
          "The paint protection package has completely changed how I maintain the car. Water just lifts the dirt straight off.",
        name: "Marcus Webb",
        location: "Sydney",
      },
      {
        quote:
          "Booked on a Tuesday, detailed by the weekend, at my apartment carpark. Quiet, precise, and the interior smells brand new.",
        name: "Priya Anand",
        location: "Sydney",
      },
    ],
  },
  area: {
    titleStart: "We Come",
    titleAccent: "To You",
    imageAlt: "Detailed vehicle ready for collection",
    tags: ["Liverpool", "Sydney", "Home", "Office", "Apartment", "Workplace"],
    steps: ["Book", "Arrival", "Detail", "Drive Away"],
  },
  contact: {
    titleStart: "Let's Refresh",
    titleAccent: "Your Vehicle",
    labels: {
      phone: "Phone",
      email: "Email",
      hours: "Business Hours",
      area: "Service Area",
      booking: "Booking",
    },
    values: {
      phone: "+44 151 234 5678",
      phoneHref: "tel:+441512345678",
      email: "hello@refreshdetailing.com",
      hours: "Mon – Sat, 8am – 6pm",
      area: "Liverpool & Sydney",
      booking: "Appointment Only",
    },
    mapLocations: ["Liverpool", "Sydney"],
  },
  booking: {
    titleStart: "Your Vehicle",
    titleAccent: "Deserves Better.",
    titleEnd: "Book Your Premium Mobile Detail Today.",
    imageAlt: "Black luxury car with soft blue lighting",
    foot: "Fast Response • Professional Service • Mobile Convenience",
  },
  footer: {
    contact: "Contact",
    serviceArea: "Service Area",
    serviceAreaValue: "Liverpool & Sydney — Appointment Only",
    socialLabels: {
      instagram: "Instagram",
      facebook: "Facebook",
      tiktok: "TikTok",
    },
    copyright: "© 2026 Refresh Detailing. All rights reserved.",
    tagline: "Crafted for vehicles that deserve better.",
  },
} as const;

const ur = {
  ...en,
  metadata: {
    title: "ریفریش ڈیٹیلنگ — پریمیم موبائل کار ڈیٹیلنگ | لیورپول اور سڈنی",
    description:
      "لیورپول اور سڈنی میں لگژری موبائل اندرونی و بیرونی کار ڈیٹیلنگ اور پینٹ پروٹیکشن۔",
  },
  navigation: {
    services: "خدمات",
    showcase: "نمائش",
    process: "طریقۂ کار",
    contact: "رابطہ",
    book: "اپنی ڈیٹیل بک کریں",
    menu: "مینو",
    closeMenu: "مینو بند کریں",
  },
  hero: {
    ...en.hero,
    ariaLabel: "ریفریش ڈیٹیلنگ شوکیس",
    images: [
      {
        src: "/assets/img-01.jpg",
        alt: "پریمیم ڈیٹیل شدہ گاڑی شوکیس ایک",
      },
      {
        src: "/assets/img-02.jpg",
        alt: "پریمیم ڈیٹیل شدہ گاڑی شوکیس دو",
      },
      {
        src: "/assets/img-03.jpg",
        alt: "پریمیم ڈیٹیل شدہ گاڑی شوکیس تین",
      },
    ],
  },
  services: {
    ...en.services,
    eyebrow: "ہماری خدمات",
    title: "نمایاں خدمات",
    description: "تین مہارتیں۔ ایک معیار۔ موقع پر، ہاتھ سے مکمل۔",
    explorePrefix: "مزید دیکھیں",
    items: [
      {
        number: "01",
        title: "اندرونی ڈیٹیلنگ",
        description:
          "گہری صفائی، چمڑے کی دیکھ بھال، اور بدبو ختم کرنا — پینل بہ پینل بحالی۔",
      },
      {
        number: "02",
        title: "بیرونی ڈیٹیل",
        description:
          "ہاتھ سے واش، ڈی کنٹیمینیشن، اور مشین پالش سے حقیقی پینٹ کی گہرائی۔",
      },
      {
        number: "03",
        title: "پینٹ پروٹیکشن",
        description:
          "سیرامک کوٹنگز جو چمک بڑھائیں اور ہر واش آسان بنائیں۔",
      },
    ],
  },
  showcase: {
    ...en.showcase,
    eyebrow: "گیلری",
    title: "کام اپنی چمک میں خود بولتا ہے",
  },
  testimonials: {
    ...en.testimonials,
    previous: "پچھلی رائے",
    next: "اگلی رائے",
  },
  area: {
    ...en.area,
    titleStart: "ہم آتے ہیں",
    titleAccent: "آپ کے پاس",
  },
  contact: {
    ...en.contact,
    titleStart: "آئیے تازہ کریں",
    titleAccent: "آپ کی گاڑی",
  },
  booking: {
    ...en.booking,
    titleStart: "آپ کی گاڑی",
    titleAccent: "بہتر کی حقدار ہے۔",
    titleEnd: "آج ہی اپنی پریمیم موبائل ڈیٹیل بک کریں۔",
  },
  footer: {
    ...en.footer,
    contact: "رابطہ",
    serviceArea: "سروس ایریا",
    copyright: "© 2026 ریفریش ڈیٹیلنگ۔ جملہ حقوق محفوظ ہیں۔",
    tagline: "ان گاڑیوں کے لیے تیار کردہ جو بہتر کی حقدار ہیں۔",
  },
};

export const dictionaries = { en, ur } as const;

export type Dictionary = typeof en;
