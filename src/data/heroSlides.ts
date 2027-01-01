import type { HeroSlide } from "@/types/service";

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "slide-pos",
    serviceSlug: "pos-billing-software",
    serviceName: {
      en: "POS Billing Software",
      ar: "أنظمة نقاط البيع والفوترة",
    },
    label: {
      en: "POS BILLING SOFTWARE",
      ar: "أنظمة نقاط البيع والفوترة",
    },
    headlinePrefix: {
      en: "Your Entire Store,",
      ar: "متجرك بالكامل،",
    },
    headlineHighlight: {
      en: "Simplified.",
      ar: "بكل بساطة.",
    },
    description: {
      en: "Fast POS billing software, inventory tracking, and checkout hardware for wholesale, retail, restaurants, and hotels.",
      ar: "أنظمة نقاط بيع وفوترة سريعة مع إدارة المخزون وأجهزة الكاشير لتجارة الجملة والتجزئة والمطاعم والفنادق.",
    },
    primaryCta: {
      label: { en: "WhatsApp Us", ar: "تواصل عبر واتساب" },
      type: "whatsapp",
      whatsappMessage: {
        en: "Hello NEXPRO, I would like to enquire about your IT and software solutions in Saudi Arabia.",
        ar: "مرحباً نيكسبرو، أود الاستفسار عن حلول تقنية المعلومات والبرمجيات الخاصة بكم في المملكة العربية السعودية.",
      },
    },
    secondaryCta: {
      label: { en: "Explore Services", ar: "استكشف الخدمات" },
      href: "/#services",
    },
    image: "/images/hero/pos-cafe.webp",
    imageAlt: {
      en: "Modern black touchscreen POS billing terminal with thermal receipt printer on a contemporary commercial counter",
      ar: "جهاز نقاط بيع بشاشة لمس سوداء حديثة مع طابعة فواتير حرارية على طاولة متجر عصري",
    },
  },
  {
    id: "slide-cctv",
    serviceSlug: "cctv-security-systems",
    serviceName: {
      en: "CCTV & Security Systems",
      ar: "أنظمة كاميرات المراقبة والأمن",
    },
    label: {
      en: "CCTV & SECURITY SYSTEMS",
      ar: "أنظمة كاميرات المراقبة والأمن",
    },
    headlinePrefix: {
      en: "Protect What",
      ar: "احمِ أعمالك",
    },
    headlineHighlight: {
      en: "Matters Most.",
      ar: "بثقة وأمان.",
    },
    description: {
      en: "Professional CCTV installation, live remote monitoring, and ongoing support.",
      ar: "تركيب احترافي لكاميرات المراقبة مع المتابعة عن بُعد والصيانة المستمرة.",
    },
    primaryCta: {
      label: { en: "WhatsApp Us", ar: "تواصل عبر واتساب" },
      type: "whatsapp",
      whatsappMessage: {
        en: "Hello NEXPRO, I would like to request a consultation and quote for CCTV & Security Systems.",
        ar: "مرحباً نيكسبرو، أود طلب استشارة وعرض سعر لأنظمة كاميرات المراقبة والأمن.",
      },
    },
    secondaryCta: {
      label: { en: "Explore CCTV", ar: "استكشف المراقبة" },
      href: "/services/cctv-security-systems",
    },
    image: "/images/hero/cctv-warehouse.webp",
    imageAlt: {
      en: "Professional commercial IP CCTV security camera installed inside a modern building",
      ar: "كاميرا مراقبة احترافية عالية الدقة مثبتة داخل مبنى تجاري حديث",
    },
  },
  {
    id: "slide-networking",
    serviceSlug: "networking-solutions",
    serviceName: {
      en: "Networking Solutions",
      ar: "حلول شبكات المعلومات",
    },
    label: {
      en: "NETWORKING SOLUTIONS",
      ar: "حلول شبكات المعلومات",
    },
    headlinePrefix: {
      en: "Stay Connected.",
      ar: "ابقَ متصلاً.",
    },
    headlineHighlight: {
      en: "Work Smarter.",
      ar: "اعمل بذكاء.",
    },
    description: {
      en: "Structured LAN cabling, switches, routers, and Wi-Fi built for reliable operations.",
      ar: "تمديدات LAN المنظمة والمبدلات والموجهات والواي فاي لعمليات أعمال مستقرة.",
    },
    primaryCta: {
      label: { en: "WhatsApp Us", ar: "تواصل عبر واتساب" },
      type: "whatsapp",
      whatsappMessage: {
        en: "Hello NEXPRO, I would like to request a consultation and quote for Networking Solutions.",
        ar: "مرحباً نيكسبرو، أود طلب استشارة وعرض سعر لحلول شبكات المعلومات.",
      },
    },
    secondaryCta: {
      label: { en: "Explore Networking", ar: "استكشف حلول الشبكات" },
      href: "/services/networking-solutions",
    },
    image: "/images/hero/network-server.webp",
    imageAlt: {
      en: "Modern enterprise server rack with neatly organised ethernet cables and network switches",
      ar: "خزانة خوادم حديثة مع كابلات شبكة منظمة ومبدلات شبكة احترافية",
    },
  },
  {
    id: "slide-biometric",
    serviceSlug: "biometric-access-control",
    serviceName: {
      en: "Biometric & Access Control",
      ar: "أنظمة البصمة والتحكم بالدخول",
    },
    label: {
      en: "BIOMETRIC & ACCESS CONTROL",
      ar: "أنظمة البصمة والتحكم بالدخول",
    },
    headlinePrefix: {
      en: "Smarter Access.",
      ar: "تحكم أذكى.",
    },
    headlineHighlight: {
      en: "Safer Spaces.",
      ar: "مساحات أكثر أماناً.",
    },
    description: {
      en: "ZKTeco biometric attendance, face recognition, and smart door access solutions for businesses in Saudi Arabia.",
      ar: "حلول ZKTeco للحضور والانصراف بالبصمة والتعرف على الوجه والتحكم الذكي بالأبواب في السعودية.",
    },
    primaryCta: {
      label: { en: "WhatsApp Us", ar: "تواصل عبر واتساب" },
      type: "whatsapp",
      whatsappMessage: {
        en: "Hello NEXPRO, I would like to enquire about Biometric Time Attendance & Access Control Systems.",
        ar: "مرحباً نيكسبرو، أود الاستفسار عن أنظمة البصمة والحضور والانصراف والتحكم بالدخول.",
      },
    },
    secondaryCta: {
      label: { en: "Explore Biometrics", ar: "استكشف أنظمة البصمة" },
      href: "/services/biometric-access-control",
    },
    image: "/images/hero/biometric-access-control.webp",
    imageAlt: {
      en: "ZKTeco facial recognition and fingerprint biometric access control terminal at a modern corporate office entrance",
      ar: "جهاز ZKTeco للتعرف على الوجه والبصمة للتحكم بالدخول عند مدخل مكتب حديث",
    },
  },
];
