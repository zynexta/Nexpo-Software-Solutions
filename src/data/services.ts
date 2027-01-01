import type { DraftServiceProposal, ServiceItem } from "@/types/service";

/**
 * Centralised Service Configuration
 *
 * Adding a new service object to `SERVICES` automatically:
 * 1. Generates its static detail page at /[locale]/services/[slug]
 * 2. Displays it on the Services listing page
 * 3. Adds it to the Header Services dropdown
 * 4. Adds it to the Footer service links
 * 5. Adds it to the Contact Form service dropdown
 * 6. Includes it in sitemap.xml
 * 7. Generates its localised SEO metadata & JSON-LD
 * 8. Displays it on the Homepage if `featured: true`
 */
export const SERVICES: ServiceItem[] = [
  {
    id: "pos-billing-software",
    slug: "pos-billing-software",
    title: {
      en: "POS Billing Software",
      ar: "أنظمة نقاط البيع والفوترة",
    },
    shortDescription: {
      en: "Complete retail & wholesale billing solution with fast checkout, inventory management, sales analytics, and multi-user support.",
      ar: "حلول متكاملة لفوترة التجزئة والجملة مع سرعة في البيع، إدارة المخزون، تقارير المبيعات، ودعم تعدد المستخدمين.",
    },
    detailedDescription: {
      en: "Streamline your business operations with our advanced POS Billing Software for retail stores, supermarkets, wholesale outlets, restaurants, and cafés in Saudi Arabia. Paired with compatible touchscreen terminals, thermal receipt printers, cash drawers, and barcode scanners.",
      ar: "نظّم عمليات منشأتك التجارية مع برمجيات نقاط البيع المتطورة لمتاجر التجزئة والسوبرماركت والجملة والمطاعم والمقاهي في المملكة العربية السعودية، مع توافق كامل مع شاشات اللمس وطابعات الفواتير وأدراج النقد وقارئات الباركود.",
    },
    overviewPoints: [
      {
        en: "Complete Retail & Wholesale Billing Solution",
        ar: "حلول فوترة متكاملة لقطاعي التجزئة والجملة",
      },
      {
        en: "Compatible with Touch Screen POS Terminals, Thermal Printers, Cash Drawers & Barcode Scanners",
        ar: "متوافق مع شاشات نقاط البيع اللمسية، الطابعات الحرارية، أدراج النقد، وقارئات الباركود",
      },
      {
        en: "Multi-user access with real-time sales reports and inventory tracking",
        ar: "دعم تعدد المستخدمين مع تقارير مبيعات فورية ومتابعة دقيقة للمخزون",
      },
    ],
    thumbnailImage: "/images/services/pos-billing.webp",
    heroBannerImage: "/images/hero/pos-cafe.webp",
    galleryImages: [],
    icon: "MonitorSmartphone",
    highlights: [
      {
        en: "Fast & Easy Billing",
        ar: "فوترة سريعة وسهلة",
      },
      {
        en: "Inventory Management & Reports",
        ar: "إدارة المخزون وتقارير المبيعات",
      },
      {
        en: "Multi-User & POS Hardware Ready",
        ar: "دعم تعدد المستخدمين وأجهزة نقاط البيع",
      },
    ],
    keyFeatures: [
      {
        icon: "Receipt",
        title: { en: "Fast & Easy Billing", ar: "فوترة سريعة وسهلة" },
        description: {
          en: "Speed up daily retail and wholesale checkout with intuitive touchscreen billing screens.",
          ar: "تسريع عمليات البيع اليومية للتجزئة والجملة عبر واجهات لمس سهلة ومباشرة.",
        },
      },
      {
        icon: "Boxes",
        title: { en: "Inventory Management", ar: "إدارة المخزون" },
        description: {
          en: "Track stock quantities, purchases, and product movement across your store.",
          ar: "متابعة كميات المخزون والمشتريات وحركة الأصناف في متجرك بدقة.",
        },
      },
      {
        icon: "BarChart3",
        title: { en: "Sales Reports & Analytics", ar: "تقارير المبيعات والتحليلات" },
        description: {
          en: "Clear daily, purchase, and sales summaries to monitor business performance.",
          ar: "ملخصات وتقارير واضحة للمبيعات والمشتريات لمتابعة أداء العمل.",
        },
      },
      {
        icon: "Smartphone",
        title: { en: "Multi-User Support", ar: "دعم تعدد المستخدمين" },
        description: {
          en: "Separate cashier and manager accounts for organised shift and counter control.",
          ar: "حسابات متعددة للكاشير والإدارة لتنظيم الورديات والصلاحيات.",
        },
      },
      {
        icon: "MonitorSmartphone",
        title: { en: "Touch Screen POS Terminal", ar: "شاشة نقاط البيع اللمسية" },
        description: {
          en: "Modern responsive touchscreen terminals suited for wholesale, retail, restaurants, and hotels.",
          ar: "أجهزة نقاط بيع حديثة بشاشة لمس مناسبة لتجارة الجملة والتجزئة والمطاعم والفنادق.",
        },
      },
      {
        icon: "Printer",
        title: { en: "Thermal Receipt Printer", ar: "طابعة إيصالات حرارية" },
        description: {
          en: "Fast, reliable thermal receipt printing integrated directly with every invoice.",
          ar: "طباعة حرارية سريعة وموثوقة للفواتير متصلة مباشرة بالنظام.",
        },
      },
      {
        icon: "HardDrive",
        title: { en: "Cash Drawer", ar: "درج النقد" },
        description: {
          en: "Secure lockable cash drawers that open automatically upon completed cash sales.",
          ar: "أدراج نقد آمنة ومزودة بقفل تفتح تلقائياً عند إتمام عمليات الدفع النقدي.",
        },
      },
      {
        icon: "ScanBarcode",
        title: { en: "New Type Barcode Scanner", ar: "قارئ باركود حديث" },
        description: {
          en: "High-speed barcode scanning for rapid item lookup and error-free billing.",
          ar: "مسح ضوئي سريع للباركود لتسريع إدخال الأصناف وتقليل الأخطاء.",
        },
      },
    ],
    benefits: [],
    suitableIndustries: [
      { en: "Retail Stores", ar: "متاجر التجزئة" },
      { en: "Supermarkets", ar: "السوبرماركت" },
      { en: "Wholesale Outlets", ar: "محلات الجملة" },
      { en: "Restaurants & Hotels", ar: "المطاعم والفنادق" },
    ],
    faqs: [],
    whatsappMessage: {
      en: "Hello NEXPRO, I would like to enquire about POS Billing Software and POS hardware for my business.",
      ar: "مرحباً نيكسبرو، أود الاستفسار عن أنظمة نقاط البيع والفوترة والأجهزة الخاصة بها.",
    },
    seoTitle: {
      en: "POS Billing Software in Saudi Arabia | NEXPRO IT & Software Solutions",
      ar: "أنظمة نقاط البيع والفوترة في المملكة العربية السعودية | نيكسبرو لحلول تقنية المعلومات",
    },
    seoDescription: {
      en: "Complete retail & wholesale POS billing software with touchscreen terminals, thermal receipt printers, cash drawers, and barcode scanners in Saudi Arabia.",
      ar: "حلول متكاملة لأنظمة نقاط البيع والفوترة للتجزئة والجملة مع الشاشات والطابعات وأدراج النقد وقارئات الباركود في المملكة العربية السعودية.",
    },
    featured: true,
    displayOrder: 2,
  },
  {
    id: "cctv-security-systems",
    slug: "cctv-security-systems",
    title: {
      en: "CCTV & Security Systems",
      ar: "تركيب ودعم كاميرات المراقبة CCTV",
    },
    shortDescription: {
      en: "Secure your business with professional CCTV installation, live remote monitoring, maintenance, and system upgrade solutions.",
      ar: "احمِ منشأتك مع خدمات تركيب كاميرات المراقبة الاحترافية، المشاهدة عن بُعد، الصيانة، وحلول الترقية.",
    },
    detailedDescription: {
      en: "NEXPRO provides professional CCTV installation and support for commercial premises, offices, warehouses, and retail stores in Saudi Arabia. From indoor and outdoor cameras with NVR/DVR recording to mobile live-view remote monitoring and ongoing maintenance or upgrades, we keep your business protected.",
      ar: "تقدم نيكسبرو خدمات تركيب ودعم كاميرات المراقبة الاحترافية للمحلات التجارية والمكاتب والمستودعات في المملكة العربية السعودية. بدءاً من الكاميرات الداخلية والخارجية وأجهزة التسجيل وحتى تفعيل البث المباشر على الجوال والصيانة والترقية.",
    },
    overviewPoints: [
      {
        en: "Professional indoor & outdoor CCTV camera installation and NVR/DVR setup",
        ar: "تركيب احترافي للكاميرات الداخلية والخارجية وأجهزة التسجيل NVR/DVR",
      },
      {
        en: "Live remote monitoring on mobile and desktop from anywhere",
        ar: "متابعة البث المباشر عن بُعد عبر الجوال أو الحاسب في أي وقت",
      },
      {
        en: "Dedicated maintenance, support, and upgrade solutions for existing systems",
        ar: "خدمات صيانة ودعم فني وترقية للأنظمة القائمة",
      },
    ],
    thumbnailImage: "/images/services/cctv-security.webp",
    heroBannerImage: "/images/hero/cctv-hero.webp",
    galleryImages: [],
    icon: "Cctv",
    highlights: [
      {
        en: "CCTV Installation",
        ar: "تركيب كاميرات المراقبة",
      },
      {
        en: "Remote Monitoring (Live View)",
        ar: "المراقبة عن بُعد (بث مباشر)",
      },
      {
        en: "Maintenance, Support & Upgrades",
        ar: "الصيانة والدعم وحلول الترقية",
      },
    ],
    keyFeatures: [
      {
        icon: "Camera",
        title: { en: "CCTV Installation", ar: "تركيب كاميرات المراقبة" },
        description: {
          en: "Complete installation of indoor dome and outdoor cameras with neat cabling and NVR/DVR recording.",
          ar: "تركيب متكامل للكاميرات الداخلية والخارجية مع تمديدات منظمة وأجهزة تسجيل.",
        },
      },
      {
        icon: "Smartphone",
        title: { en: "Remote Monitoring", ar: "المراقبة عن بُعد" },
        description: {
          en: "View multi-camera live feeds and recorded playback securely from your smartphone or computer.",
          ar: "مشاهدة البث المباشر والتسجيلات لجميع الكاميرات بأمان عبر الهاتف أو الكمبيوتر.",
        },
      },
      {
        icon: "Wrench",
        title: { en: "Maintenance & Support", ar: "الصيانة والدعم الفني" },
        description: {
          en: "Periodic inspection, troubleshooting, camera alignment, and storage health checks.",
          ar: "فحص دوري ومعالجة الأعطال وضبط الزوايا والتأكد من سلامة التسجيل والتخزين.",
        },
      },
      {
        icon: "Video",
        title: { en: "Upgrade Solutions", ar: "حلول الترقية والتطوير" },
        description: {
          en: "Upgrade older cameras, expand storage retention, or add new coverage zones to your existing setup.",
          ar: "ترقية الكاميرات القديمة أو زيادة سعة التخزين أو إضافة نقاط تغطية جديدة.",
        },
      },
    ],
    benefits: [],
    suitableIndustries: [
      { en: "Retail Stores", ar: "متاجر التجزئة" },
      { en: "Corporate Offices", ar: "المكاتب والشركات" },
      { en: "Warehouses", ar: "المستودعات" },
      { en: "Commercial Buildings", ar: "المباني التجارية" },
    ],
    faqs: [],
    whatsappMessage: {
      en: "Hello NEXPRO, I would like to enquire about CCTV Installation & Support for my business.",
      ar: "مرحباً نيكسبرو، أود الاستفسار عن خدمات تركيب ودعم كاميرات المراقبة CCTV.",
    },
    seoTitle: {
      en: "CCTV Installation & Support in Saudi Arabia | NEXPRO IT & Software Solutions",
      ar: "تركيب ودعم كاميرات المراقبة في المملكة العربية السعودية | نيكسبرو",
    },
    seoDescription: {
      en: "Professional CCTV installation, live remote monitoring, maintenance, support, and upgrade solutions for businesses in Saudi Arabia.",
      ar: "تركيب كاميرات المراقبة، المشاهدة عن بُعد، الصيانة، والدعم الفني وترقية الأنظمة في المملكة العربية السعودية.",
    },
    featured: true,
    displayOrder: 3,
  },
  {
    id: "networking-solutions",
    slug: "networking-solutions",
    title: {
      en: "Office Networking & IT Infrastructure",
      ar: "تجهيز شبكات المكاتب LAN والاتصال",
    },
    shortDescription: {
      en: "Professional installation and configuration of reliable, secure, and high-performance office networks, switches, routers, and Wi-Fi.",
      ar: "تركيب وإعداد احترافي لشبكات المكاتب الموثوقة والآمنة وعالية الأداء مع المبدلات والموجهات والواي فاي.",
    },
    detailedDescription: {
      en: "NEXPRO delivers complete office LAN and security networking setup for offices, branches, and commercial premises in Saudi Arabia. From switch installation, router configuration, and structured network cabling to enterprise Wi-Fi, CCTV integration, and ongoing support, we keep your business connected.",
      ar: "تقدم نيكسبرو حلول تجهيز شبكات المكاتب LAN والشبكات الآمنة للفروع والشركات في المملكة العربية السعودية. يشمل ذلك تركيب المبدلات، إعداد الموجهات، التمديدات الشبكية المنظمة، حلول الواي فاي، ربط كاميرات المراقبة، والدعم المستمر.",
    },
    overviewPoints: [
      {
        en: "Complete LAN Setup with Switch Installation, Router Configuration & Structured Cabling",
        ar: "تجهيز كامل للشبكة المحلية LAN مع تركيب المبدلات وإعداد الموجهات والتمديدات المنظمة",
      },
      {
        en: "Secure & Scalable Network for Office & Branch Connectivity",
        ar: "شبكة آمنة وقابلة للتوسع لربط المكاتب والفروع",
      },
      {
        en: "Integrated Surveillance (CCTV) & Wi-Fi Wireless Solutions with Ongoing Support",
        ar: "حلول متكاملة للواي فاي اللاسلكي وكاميرات المراقبة مع التركيب والدعم المستمر",
      },
    ],
    thumbnailImage: "/images/services/networking.webp",
    heroBannerImage: "/images/hero/network-hero.webp",
    galleryImages: [],
    icon: "Network",
    highlights: [
      {
        en: "Switch, Router & LAN Cabling",
        ar: "المبدلات والموجهات وتمديدات LAN",
      },
      {
        en: "Wi-Fi & Wireless Solutions",
        ar: "حلول الواي فاي والشبكات اللاسلكية",
      },
      {
        en: "Office Connectivity & CCTV Integration",
        ar: "ربط المكاتب وتكامل الكاميرات",
      },
    ],
    keyFeatures: [
      {
        icon: "Server",
        title: { en: "Switch Installation", ar: "تركيب مبدلات الشبكة (Switches)" },
        description: {
          en: "Clean rackmount and desktop network switch installation with organised port patching.",
          ar: "تركيب احترافي لمبدلات الشبكة داخل الخزائن مع تنظيم دقيق لمنافذ التوصيل.",
        },
      },
      {
        icon: "Router",
        title: { en: "Router Configuration", ar: "إعداد الموجهات (Routers)" },
        description: {
          en: "Proper router setup and network segmentation for stable, secure office connectivity.",
          ar: "تهيئة الموجهات وتقسيم الشبكة لضمان اتصال مستقر وآمن في بيئة العمل.",
        },
      },
      {
        icon: "Cable",
        title: { en: "Network Cabling (LAN)", ar: "تمديدات الشبكات (LAN)" },
        description: {
          en: "Structured Cat6 LAN cabling, wall outlets, and tidy server cabinet cable management.",
          ar: "تمديدات كابلات الشبكة المنظمة ونقاط التوصيل وترتيب الكابلات داخل الخزائن.",
        },
      },
      {
        icon: "Wifi",
        title: { en: "Wi-Fi & Wireless", ar: "حلول الواي فاي والشبكات اللاسلكية" },
        description: {
          en: "Ceiling-mounted access points and wireless coverage tailored for offices and branches.",
          ar: "نقاط وصول لاسلكية وتغطية واي فاي متوازنة للمكاتب والفروع.",
        },
      },
      {
        icon: "Camera",
        title: { en: "CCTV Cameras Integration", ar: "ربط كاميرات المراقبة بالشبكة" },
        description: {
          en: "Seamless network integration for IP CCTV cameras and NVR recording units.",
          ar: "ربط متكامل لكاميرات المراقبة الشبكية وأجهزة التسجيل ضمن شبكة المنشأة.",
        },
      },
      {
        icon: "Building2",
        title: { en: "Office & Branch Connectivity", ar: "ربط المكاتب والفروع والدعم المستمر" },
        description: {
          en: "Secure, scalable LAN setups backed by installation, configuration, and ongoing support.",
          ar: "تجهيز شبكات آمنة وقابلة للتوسع مع خدمات التركيب والتهيئة والدعم المستمر.",
        },
      },
    ],
    benefits: [],
    suitableIndustries: [
      { en: "Corporate Offices", ar: "المكاتب والشركات" },
      { en: "Retail Outlets & Branches", ar: "المتاجر والفروع" },
      { en: "Commercial Buildings", ar: "المباني التجارية" },
      { en: "Restaurants & Warehouses", ar: "المطاعم والمستودعات" },
    ],
    faqs: [],
    whatsappMessage: {
      en: "Hello NEXPRO, I would like to enquire about Complete Office LAN & Networking Setup.",
      ar: "مرحباً نيكسبرو، أود الاستفسار عن تجهيز شبكات المكاتب LAN والواي فاي.",
    },
    seoTitle: {
      en: "Complete Office LAN & Networking Solutions in Saudi Arabia | NEXPRO",
      ar: "تجهيز شبكات المكاتب LAN والواي فاي في المملكة العربية السعودية | نيكسبرو",
    },
    seoDescription: {
      en: "Switch installation, router configuration, structured LAN cabling, Wi-Fi wireless solutions, and CCTV network integration in Saudi Arabia.",
      ar: "تركيب المبدلات وإعداد الموجهات وتمديدات LAN وحلول الواي فاي وربط كاميرات المراقبة في المملكة العربية السعودية.",
    },
    featured: true,
    displayOrder: 4,
  },
  {
    id: "it-support-maintenance",
    slug: "it-support-maintenance",
    title: {
      en: "IT Support & Maintenance",
      ar: "الدعم الفني وصيانة الأنظمة",
    },
    shortDescription: {
      en: "Reliable installation, configuration, troubleshooting, and ongoing technical support for your business IT systems.",
      ar: "خدمات التركيب والتهيئة وحل الأعطال والدعم الفني المستمر لأنظمة تقنية المعلومات في منشأتك.",
    },
    detailedDescription: {
      en: "Keep your daily business operations running smoothly with NEXPRO's dedicated IT support and maintenance services in Saudi Arabia. We assist with system setup, hardware-software troubleshooting, network diagnostics, CCTV checkups, and ongoing technical support.",
      ar: "حافظ على استمرارية عمل أنظمتك اليومية بكفاءة مع خدمات الدعم الفني والصيانة من نيكسبرو في المملكة العربية السعودية. نساعدك في التثبيت والتهيئة، معالجة أعطال الأجهزة والبرمجيات، فحص الشبكات وكاميرات المراقبة، وتقديم الدعم المستمر.",
    },
    overviewPoints: [
      {
        en: "System installation, configuration, and periodic health checkups",
        ar: "تركيب الأنظمة وتهيئتها وإجراء الفحوصات الدورية لسلامة التشغيل",
      },
      {
        en: "Troubleshooting for POS counters, CCTV recorders, and office networks",
        ar: "معالجة أعطال أجهزة نقاط البيع ومسجلات الكاميرات وشبكات المكاتب",
      },
      {
        en: "System upgrades and ongoing local support in Makkah",
        ar: "ترقية الأنظمة وتوفير دعم فني محلي مستمر في المملكة العربية السعودية",
      },
    ],
    thumbnailImage: "/images/services/it-support.webp",
    heroBannerImage: "/images/industries/office.webp",
    galleryImages: [],
    icon: "Wrench",
    highlights: [
      {
        en: "Installation & Configuration",
        ar: "التركيب والتهيئة الاحترافية",
      },
      {
        en: "Troubleshooting & Upgrades",
        ar: "حل الأعطال وترقية الأنظمة",
      },
      {
        en: "Ongoing Business Support",
        ar: "دعم فني مستمر للأعمال",
      },
    ],
    keyFeatures: [
      {
        icon: "Wrench",
        title: { en: "System Installation & Setup", ar: "التركيب والتهيئة" },
        description: {
          en: "Clean deployment and configuration of POS, CCTV, and office networking equipment.",
          ar: "تجهيز وتشغيل أنظمة نقاط البيع وكاميرات المراقبة وشبكات المكاتب بكفاءة.",
        },
      },
      {
        icon: "Activity",
        title: { en: "Diagnostics & Troubleshooting", ar: "التشخيص وحل الأعطال" },
        description: {
          en: "Fast identification and resolution of connectivity, hardware, or software issues.",
          ar: "تحديد ومعالجة مشاكل الاتصال والأجهزة والبرمجيات بسرعة وموثوقية.",
        },
      },
      {
        icon: "Server",
        title: { en: "Hardware & System Upgrades", ar: "ترقية الأنظمة والأجهزة" },
        description: {
          en: "Expand storage, replace ageing components, and scale your infrastructure as you grow.",
          ar: "توسيع سعة التخزين وتحديث المكونات وتطوير البنية التقنية مع نمو عملك.",
        },
      },
      {
        icon: "Smartphone",
        title: { en: "Ongoing Local Support", ar: "دعم فني محلي مستمر" },
        description: {
          en: "Direct communication and accessible technical assistance from our team.",
          ar: "تواصل مباشر ودعم فني سريع عبر فريقنا المحلي في المملكة العربية السعودية.",
        },
      },
    ],
    benefits: [],
    suitableIndustries: [
      { en: "Retail Stores", ar: "متاجر التجزئة" },
      { en: "Restaurants & Hotels", ar: "المطاعم والفنادق" },
      { en: "Corporate Offices", ar: "المكاتب والشركات" },
      { en: "Commercial Buildings", ar: "المباني التجارية" },
    ],
    faqs: [],
    whatsappMessage: {
      en: "Hello NEXPRO, I would like to enquire about IT Support & Maintenance services for my business.",
      ar: "مرحباً نيكسبرو، أود الاستفسار عن خدمات الدعم الفني وصيانة الأنظمة لمنشأتي.",
    },
    seoTitle: {
      en: "IT Support & Maintenance in Saudi Arabia | NEXPRO IT & Software Solutions",
      ar: "الدعم الفني وصيانة الأنظمة في المملكة العربية السعودية | نيكسبرو",
    },
    seoDescription: {
      en: "Installation, configuration, troubleshooting, upgrades, and ongoing IT support for POS, CCTV, and office networks in Saudi Arabia.",
      ar: "خدمات التركيب والتهيئة وحل الأعطال والترقية والدعم الفني المستمر لأنظمة نقاط البيع والمراقبة والشبكات في المملكة العربية السعودية.",
    },
    featured: true,
    displayOrder: 5,
  },
  {
    id: "biometric-access-control",
    slug: "biometric-access-control",
    title: {
      en: "Biometric & Access Control",
      ar: "أنظمة البصمة والتحكم بالدخول",
    },
    shortDescription: {
      en: "Smart time attendance, face recognition, RFID, and biometric door access control solutions for offices and commercial facilities.",
      ar: "حلول ذكية للحضور والانصراف بالبصمة والتعرف على الوجه وبطاقات RFID وأنظمة التحكم بالدخول للمكاتب والمنشآت.",
    },
    detailedDescription: {
      en: "NEXPRO delivers ZKTeco biometric time attendance and smart access control systems for offices, companies, factories, schools, and hospitals in Saudi Arabia. From fingerprint and face recognition terminals to RFID readers, magnetic locks, and exit switches, we help you manage staff attendance and secure entry points reliably.",
      ar: "تقدم نيكسبرو أنظمة ZKTeco للحضور والانصراف والتحكم الذكي بالدخول للمكاتب والشركات والمصانع والمدارس والمستشفيات في المملكة العربية السعودية. من أجهزة البصمة والتعرف على الوجه إلى قارئات RFID والأقفال المغناطيسية وأزرار الخروج لتأمين المداخل وإدارة الدوام بكفاءة.",
    },
    overviewPoints: [
      {
        en: "ZKTeco Time Attendance & Biometric Fingerprint Terminals",
        ar: "أجهزة ZKTeco للحضور والانصراف بالبصمة",
      },
      {
        en: "Touchless Face Recognition & RFID Card Access Control",
        ar: "التحكم بالدخول عبر التعرف على الوجه وبطاقات RFID",
      },
      {
        en: "Magnetic Door Locks, Exit Buttons & Entry Security Integration",
        ar: "الأقفال المغناطيسية وأزرار الخروج وتأمين المداخل",
      },
    ],
    thumbnailImage: "/images/services/biometric-access.webp",
    heroBannerImage: "/images/industries/office.webp",
    galleryImages: [],
    icon: "Smartphone",
    highlights: [
      {
        en: "Time Attendance & Biometrics",
        ar: "الحضور والانصراف بالبصمة",
      },
      {
        en: "Face Recognition & RFID",
        ar: "التعرف على الوجه وبطاقات RFID",
      },
      {
        en: "Door Access Control Locks",
        ar: "أقفال وأنظمة التحكم بالأبواب",
      },
    ],
    keyFeatures: [
      {
        icon: "Activity",
        title: { en: "Time Attendance", ar: "إدارة الحضور والانصراف" },
        description: {
          en: "Accurate employee attendance tracking with ZKTeco fingerprint and PIN terminals.",
          ar: "تسجيل دقيق لحضور وانصراف الموظفين عبر أجهزة البصمة والرقم السري من ZKTeco.",
        },
      },
      {
        icon: "Building2",
        title: { en: "Access Control", ar: "التحكم بالدخول والأبواب" },
        description: {
          en: "Secure doors with electromagnetic locks, door controllers, and push-to-exit switches.",
          ar: "تأمين المداخل باستخدام الأقفال المغناطيسية ووحدات التحكم وأزرار الخروج.",
        },
      },
      {
        icon: "Camera",
        title: { en: "Face Recognition", ar: "التعرف على الوجه" },
        description: {
          en: "Fast, touchless facial recognition verification for modern workplaces and high-traffic entrances.",
          ar: "تحقق سريع وبدون تلامس عبر بصمة الوجه للمكاتب الحديثة والمداخل المزدحمة.",
        },
      },
      {
        icon: "Tags",
        title: { en: "RFID Solution", ar: "حلول بطاقات RFID" },
        description: {
          en: "Proximity card and keyfob access readers for streamlined staff and visitor entry.",
          ar: "قارئات بطاقات RFID الذكية لتنظيم دخول الموظفين والزوار بسهولة.",
        },
      },
    ],
    benefits: [],
    suitableIndustries: [
      { en: "Offices & Companies", ar: "المكاتب والشركات" },
      { en: "Factories", ar: "المصانع" },
      { en: "Schools", ar: "المدارس" },
      { en: "Hospitals", ar: "المستشفيات" },
    ],
    faqs: [],
    whatsappMessage: {
      en: "Hello NEXPRO, I would like to enquire about Biometric Time Attendance & Access Control Systems.",
      ar: "مرحباً نيكسبرو، أود الاستفسار عن أنظمة البصمة والحضور والانصراف والتحكم بالدخول.",
    },
    seoTitle: {
      en: "Biometric Time Attendance & Access Control in Saudi Arabia | NEXPRO",
      ar: "أنظمة البصمة والحضور والانصراف والتحكم بالدخول في المملكة العربية السعودية | نيكسبرو",
    },
    seoDescription: {
      en: "ZKTeco biometric time attendance, face recognition, RFID, and door access control solutions for offices, companies, factories, schools, and hospitals in Saudi Arabia.",
      ar: "أنظمة ZKTeco للبصمة والحضور والانصراف والتعرف على الوجه وRFID والتحكم بالأبواب للمكاتب والشركات والمصانع والمدارس والمستشفيات في المملكة العربية السعودية.",
    },
    featured: true,
    displayOrder: 1,
  },
];

/**
 * Draft structure for future services/sub-services pending client confirmation.
 * Not rendered in public navigation or sitemap until promoted to `SERVICES`.
 */
export const DRAFT_PROPOSED_SERVICES: DraftServiceProposal[] = [];

export function getSortedServices(): ServiceItem[] {
  return [...SERVICES].sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getFeaturedServices(): ServiceItem[] {
  return getSortedServices().filter((s) => s.featured);
}

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getRelatedServices(currentSlug: string): ServiceItem[] {
  return getSortedServices().filter((s) => s.slug !== currentSlug);
}
