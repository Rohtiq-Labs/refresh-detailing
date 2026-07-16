export type Locale = "en" | "ur";

const en = {
  metadata: {
    title: "Refresh Detailing — Premium Mobile Car Detailing | Liverpool & Sydney",
    description:
      "Luxury mobile interior and exterior car detailing and paint protection across Liverpool and Sydney.",
  },
  brand: "refresh",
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
    eyebrow: "Mobile Detailing — Liverpool & Sydney",
    titleStart: "Premium Mobile Car Detailing,",
    titleAccent: "Delivered",
    titleEnd: "to You",
    description:
      "Luxury interior & exterior detailing, and paint protection — carried out by hand, at your home or office, across Liverpool and Sydney.",
    capabilities: ["Luxury Interior", "Exterior", "Paint Protection"],
    stats: [
      { value: "500+", label: "Vehicles Detailed" },
      { value: "4.9", label: "Average Rating" },
      { value: "02", label: "Cities Served" },
    ],
    imageAlt: "Detailed black luxury vehicle in a dark studio",
    scroll: "Scroll",
  },
  trust: {
    stars: "★★★★★",
    label: "Trusted by Vehicle Owners",
    locations: ["Liverpool", "Sydney"],
  },
  services: {
    title: "Featured Services",
    description:
      "Three disciplines, one standard. Every detail is carried out on-site, by hand, to a finish that holds.",
    explorePrefix: "Explore",
    items: [
      {
        number: "01",
        title: "Interior Detailing",
        description:
          "Deep-extraction cleaning, leather conditioning and odour elimination — a full interior restoration performed inside your garage or driveway, panel by panel.",
        image:
          "https://images.unsplash.com/photo-1760161339261-56487b766a17?w=1200&q=80&auto=format&fit=crop",
        imageAlt: "Quilted leather interior of a detailed luxury car",
      },
      {
        number: "02",
        title: "Exterior Detail",
        description:
          "Two-stage hand wash, iron decontamination, clay treatment and machine polish — restoring true paint depth and a mirror-grade finish.",
        image:
          "https://images.unsplash.com/photo-1714434087918-4b9abedef3c6?w=1200&q=80&auto=format&fit=crop",
        imageAlt: "Close-up of a black car exterior after detailing",
      },
      {
        number: "03",
        title: "Paint Protection",
        description:
          "Ceramic coatings and sealants engineered to shield your paintwork, deepen its gloss, and keep every wash easier for years to come.",
        image:
          "https://images.unsplash.com/photo-1714438064150-8f33340da669?w=1200&q=80&auto=format&fit=crop",
        imageAlt: "Ceramic coated black car reflecting light",
      },
    ],
  },
  showcase: {
    eyebrow: "The Gallery",
    title: "The Work Speaks in Reflections",
    images: [
      {
        src: "https://images.unsplash.com/photo-1611633235555-45e252fe48c8?w=700&q=80&auto=format&fit=crop",
        alt: "Black and silver detailed alloy wheel",
      },
      {
        src: "https://images.unsplash.com/photo-1728013215671-1d9126f9c49d?w=700&q=80&auto=format&fit=crop",
        alt: "Luxury cars parked at night after detailing",
      },
      {
        src: "https://images.unsplash.com/photo-1596923220081-3ed95f568a8f?w=700&q=80&auto=format&fit=crop",
        alt: "Silver and black wheel close-up",
      },
      {
        src: "https://images.unsplash.com/photo-1646527824309-b14b1cde6080?w=700&q=80&auto=format&fit=crop",
        alt: "White luxury car freshly detailed in a garage",
      },
      {
        src: "https://images.unsplash.com/photo-1708576180322-8839d3d9fd1d?w=700&q=80&auto=format&fit=crop",
        alt: "Close-up of a detailed tire",
      },
      {
        src: "https://images.unsplash.com/photo-1731741117701-3f4d978c8e91?w=700&q=80&auto=format&fit=crop",
        alt: "Car parked in a dark garage after detailing",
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
    eyebrow: "موبائل ڈیٹیلنگ — لیورپول اور سڈنی",
    titleStart: "پریمیم موبائل کار ڈیٹیلنگ،",
    titleAccent: "آپ تک",
    titleEnd: "پہنچائی گئی",
    description:
      "لگژری اندرونی و بیرونی ڈیٹیلنگ اور پینٹ پروٹیکشن — آپ کے گھر یا دفتر میں، لیورپول اور سڈنی بھر میں۔",
    capabilities: ["لگژری اندرونی حصہ", "بیرونی حصہ", "پینٹ پروٹیکشن"],
    scroll: "نیچے",
  },
  trust: {
    ...en.trust,
    label: "گاڑیوں کے مالکان کا بھروسا",
  },
  services: {
    ...en.services,
    title: "نمایاں خدمات",
    description:
      "تین مہارتیں، ایک معیار۔ ہر ڈیٹیل موقع پر، ہاتھ سے اور دیرپا تکمیل کے ساتھ کی جاتی ہے۔",
    explorePrefix: "مزید دیکھیں",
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
