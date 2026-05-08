export type ProductCategory =
  | "desk-lamp"
  | "ambient"
  | "floor-lamp"
  | "strip-light";

export type ProductFeature =
  | "rgb"
  | "wireless-charging"
  | "eye-caring"
  | "dimmable"
  | "voice"
  | "usb-c"
  | "scheduler";

export type ProductApplication =
  | "home-office"
  | "gaming"
  | "reading"
  | "workshop"
  | "bedroom";

export interface ProductSpecs {
  material: string;
  power: string;
  voltage: string;
  cct: string;
  cri: string;
  lifespan: string;
  moq: string;
  certificates: string[];
  dimensions: string;
  weight: string;
  beamAngle?: string;
  ipRating?: string;
  connectivity?: string;
  lumens?: string;
  warranty?: string;
}

export interface Product {
  slug: string;
  sku: string;
  category: ProductCategory;
  features: ProductFeature[];
  priceRangeUsd: string;
  moq: number;
  images: string[];
  applications: ProductApplication[];
  nameEn: string;
  nameZh: string;
  shortEn: string;
  shortZh: string;
  descriptionEn: string;
  descriptionZh: string;
  specs: ProductSpecs;
  highlightsEn: string[];
  highlightsZh: string[];
}

export const products: Product[] = [
  {
    slug: "aurora-rgb-desk-lamp-pro",
    sku: "EL-DL-RGB-01",
    category: "desk-lamp",
    features: ["rgb", "dimmable", "usb-c", "scheduler", "eye-caring"],
    priceRangeUsd: "$12.80 – $18.50",
    moq: 500,
    images: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=1200&q=80",
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=1200&q=80",
      "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=1200&q=80",
    ],
    applications: ["gaming", "home-office", "bedroom"],
    nameEn: "Aurora RGB Desk Lamp Pro",
    nameZh: "极光 RGB 桌面氛围灯 Pro",
    shortEn:
      "Full-spectrum RGBWW desk lamp with app scenes, metal body, factory-direct MOQ.",
    shortZh: "全光谱 RGBWW 桌面灯，App 场景，金属机身，工厂直供起订量友好。",
    descriptionEn:
      "Designed for gaming setups and creative studios, Aurora delivers smooth color gradients, high CRI whites for desk work, and flicker-free dimming. Ideal for distributors building smart lighting assortments.",
    descriptionZh:
      "面向电竞桌面与创意工作台，色彩过渡顺滑，白光高显指适合读写，无频闪调光。适合贸易商扩充智能照明产品线。",
    specs: {
      material: "Aluminum alloy + ABS base",
      power: "15W (LED module)",
      voltage: "100–240V AC / 5V 2A USB-C",
      cct: "2700K–6500K + RGB",
      cri: "Ra ≥ 90 (white channel)",
      lifespan: "50,000 hrs (L70)",
      moq: "500 pcs",
      certificates: ["CE", "RoHS", "FCC"],
      dimensions: "φ160 × H420 mm",
      weight: "1.1 kg",
      beamAngle: "120°",
      ipRating: "IP20",
      connectivity: "Bluetooth + optional Wi-Fi hub",
      lumens: "650 lm (6500K, 100%)",
      warranty: "2 years",
    },
    highlightsEn: [
      "Scene presets: Focus / Relax / Game / Night",
      "Metal heat sink for stable color",
      "Supports neutral OEM branding",
    ],
    highlightsZh: ["情景预设：专注 / 放松 / 游戏 / 夜灯", "金属散热，色温稳定", "支持中性 OEM 贴牌"],
  },
  {
    slug: "chargebeam-qi-wireless-desk-lamp",
    sku: "EL-DL-WC-02",
    category: "desk-lamp",
    features: ["wireless-charging", "eye-caring", "dimmable", "usb-c"],
    priceRangeUsd: "$14.20 – $21.00",
    moq: 300,
    images: [
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1200&q=80",
      "https://images.unsplash.com/photo-1494438639946-1ebd2d20bb85?w=1200&q=80",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&q=80",
    ],
    applications: ["home-office", "reading", "bedroom"],
    nameEn: "ChargeBeam Qi Wireless Charging Desk Lamp",
    nameZh: "ChargeBeam Qi 无线充电护眼台灯",
    shortEn:
      "15W Qi pad + adjustable arm, dual USB-C ports, export-ready certifications.",
    shortZh: "15W Qi 充电板 + 可调灯臂，双 USB-C，认证齐全适合出口。",
    descriptionEn:
      "A bestseller for office resellers: integrated wireless charging reduces cable clutter, while the asymmetrical optical design reduces glare for long reading sessions.",
    descriptionZh:
      "办公渠道热销款：无线充电减少线缆，非对称光学设计降低眩光，适合长时间阅读与伏案工作。",
    specs: {
      material: "ABS + steel arm",
      power: "12W lighting + 15W Qi",
      voltage: "100–240V AC",
      cct: "3000K / 4000K / 5000K step dimming",
      cri: "Ra ≥ 95",
      lifespan: "40,000 hrs",
      moq: "300 pcs",
      certificates: ["CE", "RoHS", "Qi 1.3"],
      dimensions: "Base 180×180 mm, arm reach 450 mm",
      weight: "1.45 kg",
      beamAngle: "90° asymmetric",
      ipRating: "IP20",
      connectivity: "Touch + memory dimmer",
      lumens: "520 lm (5000K)",
      warranty: "2 years",
    },
    highlightsEn: [
      "Dedicated charging coil alignment guides",
      "Memory brightness on power cycle",
      "Carton drop-test friendly packaging",
    ],
    highlightsZh: ["线圈对准导引，充电更稳", "断电记忆亮度", "外箱跌落测试友好包装"],
  },
  {
    slug: "clarity-full-spectrum-eye-lamp",
    sku: "EL-DL-EYE-03",
    category: "desk-lamp",
    features: ["eye-caring", "dimmable", "scheduler"],
    priceRangeUsd: "$9.90 – $13.40",
    moq: 800,
    images: [
      "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=1200&q=80",
      "https://images.unsplash.com/photo-1524758636644-b63681871d26?w=1200&q=80",
      "https://images.unsplash.com/photo-1616628188804-96f85f349c79?w=1200&q=80",
    ],
    applications: ["reading", "home-office"],
    nameEn: "Clarity Full Spectrum Eye-Care Lamp",
    nameZh: "Clarity 全光谱护眼读写灯",
    shortEn:
      "Medical-inspired optical stack: low blue-light peak, ultra-high CRI, uniform rectangle spot.",
    shortZh: "类医疗光学结构：低蓝光尖峰、超高显指、均匀矩形光斑。",
    descriptionEn:
      "Built for schools, libraries, and premium home channels. The rectangular illumination pattern covers textbooks evenly—perfect for B2B tenders requiring photobiological safety documentation.",
    descriptionZh:
      "面向校园、图书馆与高端家用渠道。矩形光斑均匀覆盖课本，适合需要光生物安全文件的 B2B 投标。",
    specs: {
      material: "PC diffuser + aluminum heat sink",
      power: "10W",
      voltage: "100–240V AC",
      cct: "4000K default (custom 3000–5000K)",
      cri: "Ra ≥ 98, R9 ≥ 90",
      lifespan: "50,000 hrs",
      moq: "800 pcs",
      certificates: ["CE", "RoHS", "IEC 62471 RG0"],
      dimensions: "Head 320 mm, height adjustable 380–520 mm",
      weight: "0.95 kg",
      beamAngle: "Rectangle 300×200 mm @ 400 mm",
      ipRating: "IP20",
      lumens: "480 lm",
      warranty: "3 years",
    },
    highlightsEn: [
      "RG0 blue-light risk group",
      "Flicker-free driver (< 1% at all levels)",
      "ODM colorways available",
    ],
    highlightsZh: ["RG0 蓝光危害组别", "全程无可视频闪驱动", "支持 ODM 配色"],
  },
  {
    slug: "hexagon-modular-wall-lights",
    sku: "EL-AM-HEX-04",
    category: "ambient",
    features: ["rgb", "dimmable", "scheduler", "voice"],
    priceRangeUsd: "$6.50 – $9.20 / panel",
    moq: 1000,
    images: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80",
      "https://images.unsplash.com/photo-1618220179428-22790b461013?w=1200&q=80",
      "https://images.unsplash.com/photo-1565814329452-e1efa71cdbc8?w=1200&q=80",
    ],
    applications: ["gaming", "bedroom", "home-office"],
    nameEn: "Hexagon Modular RGB Wall Panels",
    nameZh: "蜂窝模块化 RGB 背景墙灯",
    shortEn:
      "Snap-connect panels, music sync optional, popular bundle SKU for gaming retailers.",
    shortZh: "卡扣拼接，可选音乐律动，电竞零售商常用组合装。",
    descriptionEn:
      "Expandable hexagonal ambient system with diffuser lens for soft glow. Supports corner adapters and extension cables—ideal for showroom displays and influencer bundles.",
    descriptionZh:
      "可扩展蜂窝氛围系统，柔光透镜。支持转角配件与延长线，适合展厅陈列与达人组合装。",
    specs: {
      material: "PMMA diffuser + PC housing",
      power: "4.5W per panel",
      voltage: "24V DC (included adapter 100–240V)",
      cct: "RGB + 2500K warm backup",
      cri: "Ra ≥ 85 (warm white)",
      lifespan: "30,000 hrs",
      moq: "1000 panels",
      certificates: ["CE", "RoHS", "UKCA"],
      dimensions: "Single panel 116×100×9 mm",
      weight: "0.12 kg / panel",
      beamAngle: "160°",
      ipRating: "IP20",
      connectivity: "Bluetooth App / Alexa skill (ODM)",
      warranty: "1 year",
    },
    highlightsEn: [
      "Packaging optimized for small-parcel freight",
      "Scene packs: Aurora, Fire, Ocean",
      "Logo silk-print MOQ negotiable",
    ],
    highlightsZh: ["包装为小包裹运费优化", "场景包：极光 / 火焰 / 海洋", "丝印 Logo MOQ 可议"],
  },
  {
    slug: "skyline-gradient-floor-lamp",
    sku: "EL-FL-SKY-05",
    category: "floor-lamp",
    features: ["rgb", "dimmable", "scheduler"],
    priceRangeUsd: "$28.00 – $36.50",
    moq: 200,
    images: [
      "https://images.unsplash.com/photo-1618219740975-d409774bb443?w=1200&q=80",
      "https://images.unsplash.com/photo-1540932239986-30128078f3c5?w=1200&q=80",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1200&q=80",
    ],
    applications: ["bedroom", "home-office"],
    nameEn: "Skyline Gradient Corner Floor Lamp",
    nameZh: "Skyline 渐变墙角落地氛围灯",
    shortEn:
      "Tall slim profile for corners; dual-zone RGB gradient with remote & app.",
    shortZh: "墙角纤细立式造型；双区 RGB 渐变，遥控 + App。",
    descriptionEn:
      "Designed for premium living-room displays. Minimal footprint, maximum vertical luminance—perfect for interior boutiques and Amazon FBA bundles.",
    descriptionZh:
      "面向高端客厅陈列。占地小、纵向光感强，适合家居买手店与亚马逊 FBA 组合。",
    specs: {
      material: "Aluminum pole + steel base",
      power: "22W",
      voltage: "100–240V AC",
      cct: "RGB + 2700–6500K tunable white",
      cri: "Ra ≥ 90",
      lifespan: "35,000 hrs",
      moq: "200 pcs",
      certificates: ["CE", "RoHS", "ETL (optional run)"],
      dimensions: "Base φ260 mm × H1550 mm",
      weight: "3.8 kg",
      beamAngle: "110° upward wash",
      ipRating: "IP20",
      connectivity: "RF remote + Bluetooth",
      warranty: "2 years",
    },
    highlightsEn: [
      "Knock-down pole saves 40% carton volume",
      "Weighted anti-tip base",
      "ODM finishes: matte black / silver",
    ],
    highlightsZh: ["分段灯杆节省约 40% 外箱体积", "加重防倾倒底座", "ODM 表面处理：磨砂黑 / 银色"],
  },
  {
    slug: "forge-industrial-task-light",
    sku: "EL-DL-FORGE-06",
    category: "desk-lamp",
    features: ["dimmable", "usb-c", "eye-caring"],
    priceRangeUsd: "$11.50 – $15.80",
    moq: 400,
    images: [
      "https://images.unsplash.com/photo-1585386959987-a4155224a1ad?w=1200&q=80",
      "https://images.unsplash.com/photo-1615876230778-edc864278d58?w=1200&q=80",
      "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=1200&q=80",
    ],
    applications: ["workshop", "home-office"],
    nameEn: "Forge Industrial LED Task Light",
    nameZh: "Forge 工业风 LED 作业台灯",
    shortEn:
      "Articulating arm, magnetic base option, high-CRI neutral white for precision work.",
    shortZh: "关节臂结构，可选磁吸底座，高显指中性光适合精细作业。",
    descriptionEn:
      "Built for makerspaces and workshop retailers. Stable mechanical hinges, wide voltage driver, and optional ETL batch for North America distribution.",
    descriptionZh:
      "面向创客空间与工具渠道零售商。铰链稳固，宽电压电源，可选北美 ETL 批次。",
    specs: {
      material: "Powder-coated steel + ABS joints",
      power: "14W",
      voltage: "100–240V AC",
      cct: "5000K / 5700K",
      cri: "Ra ≥ 92",
      lifespan: "45,000 hrs",
      moq: "400 pcs",
      certificates: ["CE", "RoHS", "ETL (optional)"],
      dimensions: "Reach 650 mm vertical range",
      weight: "1.8 kg",
      beamAngle: "60° spot",
      ipRating: "IP20",
      connectivity: "Stepless dimmer knob",
      lumens: "720 lm",
      warranty: "2 years",
    },
    highlightsEn: [
      "Clamp / weighted base SKUs share arm assembly",
      "Replaceable LED module for repairs",
      "Bulk carton for wholesale pallets",
    ],
    highlightsZh: ["夹式 / 配重底座共用灯臂", "可更换光源模组便于售后", "散装外箱适合托盘批发"],
  },
  {
    slug: "lumenarc-curved-monitor-bar",
    sku: "EL-DL-BAR-07",
    category: "desk-lamp",
    features: ["eye-caring", "dimmable", "usb-c"],
    priceRangeUsd: "$18.60 – $24.90",
    moq: 300,
    images: [
      "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=1200&q=80",
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=1200&q=80",
      "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=1200&q=80",
    ],
    applications: ["home-office", "gaming"],
    nameEn: "LumenArc Curved ScreenBar",
    nameZh: "LumenArc 曲面屏幕挂灯",
    shortEn:
      "Curved asymmetric optics for ultrawide monitors; USB-powered with touch controls.",
    shortZh: "曲面非对称光学适配超宽屏；USB 供电，触控操作。",
    descriptionEn:
      "Targets remote-work and esports channels. Front-mounted counterweight prevents monitor scratches; supports OEM dial colors for brand exclusivity.",
    descriptionZh:
      "面向远程办公与电竞渠道。前置配重避免划伤屏幕；旋钮配色可 OEM 独家。",
    specs: {
      material: "Aluminum extrusion",
      power: "6W",
      voltage: "5V 1.5A USB-A/C input",
      cct: "2700–6500K",
      cri: "Ra ≥ 95",
      lifespan: "40,000 hrs",
      moq: "300 pcs",
      certificates: ["CE", "RoHS", "FCC"],
      dimensions: "780 mm curved span",
      weight: "0.52 kg",
      beamAngle: "Asymmetric 45°",
      ipRating: "IP20",
      connectivity: "Inline USB controller",
      lumens: "280 lm",
      warranty: "2 years",
    },
    highlightsEn: [
      "Anti-blue hotspot diffuser stack",
      "Works with 1000R–1800R monitors",
      "Retail color boxes MOQ 500",
    ],
    highlightsZh: ["抑蓝光热点透镜组", "适配 1000R–1800R 曲面屏", "彩盒零售 MOQ 500"],
  },
  {
    slug: "nightorbit-bedside-ambient-sphere",
    sku: "EL-AM-ORB-08",
    category: "ambient",
    features: ["rgb", "dimmable", "scheduler"],
    priceRangeUsd: "$7.80 – $11.20",
    moq: 600,
    images: [
      "https://images.unsplash.com/photo-1615873968403-89e068629265?w=1200&q=80",
      "https://images.unsplash.com/photo-1615875473489-07e9e42faf35?w=1200&q=80",
      "https://images.unsplash.com/photo-1565814636199-ae8133055c1c?w=1200&q=80",
    ],
    applications: ["bedroom", "reading"],
    nameEn: "NightOrbit Ambient Sphere Lamp",
    nameZh: "NightOrbit 床头氛围球灯",
    shortEn:
      "360° frosted glow sphere, sunrise alarm simulation, gentle wake-up scenes.",
    shortZh: "360° 磨砂发光球体，模拟日出唤醒，轻柔起床场景。",
    descriptionEn:
      "Perfect for wellness and hospitality gifting programs. Soft-form factor suits bedroom merchandising; supports silk-print logo at competitive MOQ.",
    descriptionZh:
      "适合 wellness 与酒店礼品渠道。柔和造型利于卧室陈列；丝印 Logo MOQ 友好。",
    specs: {
      material: "PE frosted shell + ABS bottom",
      power: "8W",
      voltage: "100–240V AC",
      cct: "1700–6500K + RGB",
      cri: "Ra ≥ 90",
      lifespan: "30,000 hrs",
      moq: "600 pcs",
      certificates: ["CE", "RoHS"],
      dimensions: "φ180 mm",
      weight: "0.62 kg",
      beamAngle: "Omni-directional",
      ipRating: "IP20",
      connectivity: "App + touch top",
      warranty: "1 year",
    },
    highlightsEn: [
      "Sunrise + sunset scheduling",
      "Child-safe low surface temperature",
      "Gift box insert tooling available",
    ],
    highlightsZh: ["日出 / 日落定时", "表面低温儿童友好", "可提供礼盒内衬刀模"],
  },
  {
    slug: "stripflow-pro-tunable-strip-kit",
    sku: "EL-ST-SF-09",
    category: "strip-light",
    features: ["rgb", "dimmable", "scheduler", "voice"],
    priceRangeUsd: "$4.20 – $6.80 / meter (MOQ by reel)",
    moq: 2000,
    images: [
      "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?w=1200&q=80",
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80",
      "https://images.unsplash.com/photo-1615875473489-07e9e42faf35?w=1200&q=80",
    ],
    applications: ["gaming", "home-office", "workshop"],
    nameEn: "StripFlow Pro Tunable LED Strip Kit",
    nameZh: "StripFlow Pro 可调色灯带套装",
    shortEn:
      "24V COB-style strip, dot-free line, includes aluminum channel option for clean installs.",
    shortZh: "24V 类 COB 灯带，无颗粒感线条，可选铝槽配件整洁安装。",
    descriptionEn:
      "Engineered for cabinet makers and PC case mod retailers. High adhesive backing rated for 85°C; supports custom reel length for assembly houses.",
    descriptionZh:
      "面向柜类工厂与机箱改装渠道。背胶耐温 85°C；支持按卷长定制给组装厂。",
    specs: {
      material: "Flexible PCB + silicone jacket",
      power: "14W/m",
      voltage: "24V DC",
      cct: "RGB + tunable white 2700–6500K",
      cri: "Ra ≥ 90",
      lifespan: "30,000 hrs",
      moq: "2000 m per shipment",
      certificates: ["CE", "RoHS"],
      dimensions: "10 mm width, 5 m / reel default",
      weight: "0.35 kg / m",
      beamAngle: "120°",
      ipRating: "IP65 (optional IP67 run)",
      connectivity: "Wi-Fi / Bluetooth controller bundle",
      warranty: "2 years",
    },
    highlightsEn: [
      "Dot-free continuous line",
      "UL recognized PSU available",
      "Cut marks every 25 mm",
    ],
    highlightsZh: ["连续线条无颗粒感", "可选 UL 认证电源", "每 25 mm 可剪标记"],
  },
  {
    slug: "pulse-mini-voice-rgb-puck-lights",
    sku: "EL-AM-PULSE-10",
    category: "ambient",
    features: ["rgb", "voice", "dimmable", "scheduler"],
    priceRangeUsd: "$5.40 – $7.60",
    moq: 800,
    images: [
      "https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?w=1200&q=80",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80",
      "https://images.unsplash.com/photo-1616628188804-96f85f349c79?w=1200&q=80",
    ],
    applications: ["gaming", "bedroom", "home-office"],
    nameEn: "Pulse Mini Voice RGB Puck Lights (4-Pack)",
    nameZh: "Pulse Mini 语音 RGB 冰球灯（4 件套）",
    shortEn:
      "Adhesive-mount pucks, hub-free Bluetooth mesh, hands-free scenes for streamers.",
    shortZh: "胶贴安装冰球灯，无主机蓝牙 Mesh，主播场景语音唤醒。",
    descriptionEn:
      "Tailored for crossover retail (gaming × smart home). Compact driver design passes EU standby power requirements—documentation package included for customs clearance.",
    descriptionZh:
      "面向电竞 × 智能家居跨界零售。小巧待机功耗满足欧盟要求，配套文件便于清关。",
    specs: {
      material: "ABS housing + PC lens",
      power: "3W per puck",
      voltage: "5V 2A USB supply (shared)",
      cct: "RGB + 2700K",
      cri: "Ra ≥ 85",
      lifespan: "25,000 hrs",
      moq: "800 sets (4-pack)",
      certificates: ["CE", "RoHS", "FCC"],
      dimensions: "φ65 × H22 mm each",
      weight: "0.45 kg / set",
      beamAngle: "120°",
      ipRating: "IP44",
      connectivity: "Bluetooth mesh, Alexa/Google ODM",
      warranty: "1 year",
    },
    highlightsEn: [
      "TV backlight presets included",
      "Retail-ready 4-pack hang tab box",
      "Fast samples from Shenzhen warehouse",
    ],
    highlightsZh: ["内置电视背光预设", "四件套挂孔零售盒", "深圳仓快速样品"],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getRelatedProducts(slug: string, limit = 4): Product[] {
  const current = getProductBySlug(slug);
  if (!current) return products.slice(0, limit);
  const scored = products
    .filter((p) => p.slug !== slug)
    .map((p) => {
      let score = 0;
      if (p.category === current.category) score += 2;
      score += p.applications.filter((a) => current.applications.includes(a)).length;
      return { p, score };
    })
    .sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.p);
}
