export const COMPANY_INFO = {
  name: "NEXPRO",
  subtitle: {
    en: "IT & SOFTWARE SOLUTIONS",
    ar: "حلول تقنية المعلومات والبرمجيات",
  },
  fullName: {
    en: "NEXPRO IT & Software Solutions",
    ar: "نيكسبرو لحلول تقنية المعلومات والبرمجيات",
  },
  tagline: {
    en: "Your Complete IT Partner.",
    ar: "شريكك التقني المتكامل.",
  },
  phoneDisplay: "+966 535 800 158",
  phoneHref: "tel:+966535800158",
  secondaryPhoneDisplay: "+966 504 276 752",
  secondaryPhoneHref: "tel:+966504276752",
  whatsappDisplay: "+966 535 800 158",
  whatsappNumber: "966535800158",
  whatsappBaseUrl: "https://wa.me/966535800158",
  email: "info@nexproksa.com",
  emailHref: "mailto:info@nexproksa.com",
  website: "www.nexproksa.com",
  // Demo social links — replace with official URLs when ready
  social: {
    instagram: "https://instagram.com/nexproksa",
    facebook: "https://facebook.com/nexproksa",
  },
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://www.nexproksa.com",
  nationalAddress: {
    shortAddress: "MCCA3086",
    buildingNumber: "3086",
    street: {
      en: "Prince Fawaz Ibn Saud Ibn Farhan St",
      ar: "شارع الأمير فواز بن سعود بن فرحان",
    },
    additionalNumber: "7778",
    district: {
      en: "Ar Rusayfah",
      ar: "حي الرصيفة",
    },
    postalCode: "24232",
    city: {
      en: "Makkah",
      ar: "مكة المكرمة",
    },
    country: {
      en: "Saudi Arabia",
      ar: "المملكة العربية السعودية",
    },
    formatted: {
      en: "3086 Prince Fawaz Ibn Saud Ibn Farhan St, 7778 Ar Rusayfah, Makkah 24232, Saudi Arabia",
      ar: "3086 شارع الأمير فواز بن سعود بن فرحان، 7778 حي الرصيفة، مكة المكرمة 24232، المملكة العربية السعودية",
    },
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=MCCA3086+Ar+Rusayfah+Makkah+24232+Saudi+Arabia",
  },
} as const;
