export interface Product {
    id: number;
    title: string;
    description: string;
    icon: string;       // نام آیکون از Material Symbols
    tag?: string;       // اختیاری: مثل "پرفروش" یا "صنعتی"
}

export const PRODUCTS: Product[] = [
    {
        id: 1,
        title: "پنل مونوکریستال سری X",
        description: "راندمان فوق‌العاده بالا با تکنولوژی سلول‌های PERC، مناسب برای مناطق با تابش کم و فضای محدود پشت بام.",
        icon: "solar_power",
        tag: "پرفروش",
    },
    {
        id: 2,
        title: "اینورتر هوشمند هیبریدی",
        description: "مدیریت هوشمند مصرف انرژی با قابلیت اتصال به شبکه و باتری، دارای مانیتورینگ لحظه‌ای از طریق اپلیکیشن.",
        icon: "electric_meter",
    },
    {
        id: 3,
        title: "سیستم ذخیره‌سازی انرژی خانگی",
        description: "ذخیره انرژی مازاد روز برای مصرف شبانه، طراحی مدرن و کم‌جا با طول عمر بالای ۱۰ سال.",
        icon: "battery_charging_full",
    },
    {
        id: 4,
        title: "پکیج نیروگاهی صنعتی",
        description: "راهکارهای جامع برای کارخانجات و مزارع خورشیدی، شامل طراحی، تامین تجهیزات و نظارت بر اجرا.",
        icon: "factory",
        tag: "صنعتی",
    },
    {
        id: 5,
        title: "پمپ آب خورشیدی",
        description: "مناسب برای کشاورزی و مناطق دور از شبکه برق، بدون هزینه سوخت و نگهداری آسان.",
        icon: "water_pump",
    },
    {
        id: 6,
        title: "کیت خورشیدی پرتابل",
        description: "انرژی همراه برای کمپینگ و سفر، سبک و قابل حمل با قابلیت شارژ انواع لوازم الکترونیکی.",
        icon: "backpack",
    },
];

export const TOTAL_PAGES = 8;
