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
      en: "SAUDI ARABIA",
      ar: "المملكة العربية السعودية",
    },
    headlinePrefix: {
      en: "Your Complete",
      ar: "شريكك التقني",
    },
    headlineHighlight: {
      en: "IT Partner.",
      ar: "المتكامل.",
    },
    description: {
      en: "POS billing, CCTV security, networking, biometric access, and IT support in Saudi Arabia.",
      ar: "أنظمة نقاط البيع، كاميرات المراقبة، الشبكات، أنظمة البصمة، والدعم الفني في المملكة العربية السعودية.",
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
];
