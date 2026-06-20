import { useState, useEffect, FormEvent } from 'react';
import { 
  Tv, 
  CheckCircle2, 
  HelpCircle, 
  Phone, 
  Globe, 
  Calendar, 
  ShieldCheck, 
  Clock, 
  ChevronRight, 
  CreditCard, 
  ArrowRight, 
  AlertTriangle, 
  User, 
  Plus, 
  Check, 
  X,
  Search,
  Sliders,
  Send,
  Zap,
  Tag,
  Monitor,
  Printer,
  ChevronDown,
  MessageSquare,
  Sparkles,
  Bot
} from 'lucide-react';

// Language translation mapping
const textTranslations = {
  en: {
    title: "beIN SPORTS",
    subAgency: "Authorized Jeddah Distribution & Renewal Portal",
    agentName: "Mohammed Ameen Kadiyarakam",
    contactUs: "Direct Agent WhatsApp",
    instantCall: "Call Now",
    toggleLanguage: "العربية",
    heroHeading: "Unleash Pure Sports Action In Jeddah",
    heroSubheading: "Get same-day secure receiver setup or instant smartcard activation. Authorized agent for European Leagues, Champions League, World Tennis, NBA and Hollywood channels.",
    explorePackages: "Explore Packages",
    renewSub: "Renew Existing Card",
    newSub: "Order New Receiver",
    billingMonthly: "3-Month Term",
    billingHalfYear: "6-Month Term",
    billingAnnual: "1-Year Term",
    activeCampaign: "🎉 Special Promo: Save on all Premium & Ultimate plans + Free Express Setup in Jeddah!",
    customConfig: "Interactive Subscription Configuration & WhatsApp Quote",
    packagesTitle: "Subscription Packages",
    packagesSub: "Choose the perfect entertainment and premier sports experience suited for your home.",
    manageMembership: "Manage Membership",
    tvGuide: "Live Match & TV Guide",
    faqsTab: "FAQs & Jeddah Support",
    recommended: "Highly Recommended",
    channels: "Channels Included",
    connectOnly: "Streaming Only",
    connectDesc: "Perfect for mobiles, tablets, and smart TVs on-the-go with flawless HD.",
    togetherDesc: "Ideal family bundle featuring selective global sports, dynamic movies, and premium cartoons.",
    premiumDesc: "Elite option showcasing all global football leagues, custom film channels, and 1080p entertainment.",
    ultimateDesc: "The premium 4K dream. All major sport leagues, the dedicated beIN 4K channel, and monthly store credit.",
    sar: "$",
    perMonth: " / 3 mos",
    perHalf: " / 6 mos",
    perYear: " / yr",
    allLeagues: "All Premier Sports Events",
    championsFootball: "UEFA Champions League & Europa League",
    localLeagues: "La Liga, Premier League, Serie A",
    entertainmentBonus: "Premium Entertainment & Movie Channels",
    f4kAccess: "4K UHD Channel Access",
    connectIncluded: "beIN CONNECT Mobile App Access",
    togetherPlan: "beIN TOGETHER",
    premiumPlan: "beIN PREMIUM",
    ultimatePlan: "beIN ULTIMATE",
    orderNow: "Subscribe / Renew Now",
    quickRenewBtn: "Direct Card Renewal",
    backBtn: "Go Back",
    
    // Order Wizard / Form
    wizardHeader: "Build Your beIN Sports Plan",
    orderType: "Select Service Type",
    boxOption: "Setup New Box & Subscription",
    renewOption: "Renew Active / Expired SmartCard",
    enterCard: "Enter 10-Digit SmartCard ID",
    cardPlaceholder: "e.g. 1024859631",
    fullName: "Full Name",
    namePlaceholder: "e.g. Abdullah Al-Ghamdi",
    phoneNum: "WhatsApp Number (KSA)",
    phonePlaceholder: "e.g. 0532763761",
    jeddahDistrict: "Jeddah Delivery District",
    selectDistrict: "Select Neighborhood in Jeddah...",
    selectDistrictBtn: "Select District",
    subtotal: "Subscription Package Code",
    receiverBox: "Select Hardware Receiver",
    vatText: "KSA VAT (15%) Included",
    totalPrice: "Total Due",
    sendWhatsApp: "Send Direct WhatsApp Order",
    generateInvoice: "Print / View Invoice",
    hardwareVipTitle: "beIN TV VIP (4K Elite Receiver) - Top Box",
    hardwareVipDesc: "Full HDR, Dolby Atmos surround, live recording, 4K resolution.",
    hardwareStdTitle: "beIN HD Receiver (1080p Standard Case)",
    hardwareStdDesc: "Crisp High-Definition, compact styling, interactive EPG menu.",
    hardwareNoneTitle: "No Receiver (Smart Card Only / Streaming Account)",
    hardwareNoneDesc: "Perfect if you already own a beIN receiver or want mobile stream access.",
    freeDelivery: "Free Express Delivery",
    estimatedDelivery: "Estimated Dispatch Timing",
    standardDelivery: "Standard Courier (24 Hours)",
    expressDelivery: "Express Technician Setup (Within 2 Hours)",

    // Dashboard
    dashHeader: "beIN WBO SmartCard Checker (https://www.bein.pro/wbo/)",
    dashSub: "Simulate or verify card payment statuses, expiration dates, active packages, or securely check billing details directly matching beIN's Web Billing Operator utility.",
    inputExCard: "Enter Card to Query Database",
    queryBtn: "Query CARD.DB",
    cardStatusActive: "ACTIVE - Fully Verified",
    cardStatusExpired: "EXPIRED - Renewal Required",
    remainingDays: "Days Remaining",
    nextBilling: "Expiry Date",
    quickActionRenew: "Extend Subscription Now",
    currentPackage: "Logged Bundle",
    reSignal: "Re-Send Satellite Signal",
    signalSent: "Signal command broadcasted to satellite. Keep receiver turned on screen 1 HD for 5 minutes.",
    noCardFound: "No custom subscription registered yet. Load a template or build an order to access real-time status tracker.",
    loadSample: "Preload Active Demo Card (Jeddah User)",

    // Live Simulator Box
    simTitle: "Live Virtual beIN Receiver Model",
    simSub: "Interact with the virtual box to check signals, status codes, or lock onto live match audio outputs.",
    channelShort: "CH",
    currentShow: "Now Broadcasting",
    signalStrength: "LNB Signal strength",
    powerOn: "POWER ON",
    standby: "STANDBY",
    activeMatch: "Match Tracked",
    liveIndicator: "LIVE",

    // Guide
    guideTitle: "Today's Live Sports Schedule & Channels Match Tracker",
    guideSub: "Quick guide for subscribers in KSA. Never miss a game.",
    kickoff: "Saudi Time (GMT+3)",
    setAlarm: "Set WhatsApp Alert",
    alarmSet: "Agent notified. We will message you major stream links 10 minutes prior to kickoff!",

    // FAQs
    faqTitle: "Frequently Asked Questions",
    faqSub: "Find fast answers about prices, smartcard lookups, and authorized technical support in Jeddah.",
    faqQ1: "Where can I find my beIN Smartcard number?",
    faqA1: "You can find it by pressing the 'beIN' button on your remote control, going to 'Settings' then 'System Information'. It is also printed directly on the physical smartcard inserted in the receiver slot, or listed in your beIN CONNECT profile.",
    faqQ2: "How fast is my subscription reactivated after renewing?",
    faqA2: "Renewals are automated. Once payment is processed via our agent, the satellite signal reactivation command is broadcast within 3 to 10 minutes. Please keep your decoder turned on to Channel 1 (beIN Sports News HD) for immediate signal capture.",
    faqQ3: "Do you offer technician home visits in Jeddah?",
    faqA3: "Yes! Authorized technician on-site visits are available across Jeddah neighborhoods (Al-Safa, Al-Zahra, Al-Samer, Obhur, etc.) for new installations, satellite dish alignment, or smartcard replacements.",
    faqQ4: "Can I upgrade my package mid-duration?",
    faqA4: "Absolutely! Talk to our direct agent Mohammed Ameen on WhatsApp. We will calculate the remaining days pro-rata and guide you through upgrading to beIN Premium or Ultimate.",
    
    // Notifications
    alertDemoCard: "Demo subscription successfully logged from localStorage!",
    alertSignal: "Satellite pairing refresh sequence initiated successfully.",
    alertCopied: "WhatsApp launch configuration generated!",

    invoiceTitle: "beIN Authorized Agent Invoice",
    invoiceNo: "Invoice No",
    authorizedBy: "Authorized Agent Sign-off",
    dateStamp: "Date / Time",
    paymentInstruct: "To complete activation, tap the 'Send WhatsApp Order' button to send this invoice to the authorized agent's dashboard."
  },
  ar: {
    title: "beIN SPORTS",
    subAgency: "بوابة الاشتراكات وتجديد البطاقات المعتمدة بجدة",
    agentName: "محمد أمين كاديرام",
    contactUs: "خدمة العملاء المباشرة واتساب",
    instantCall: "اتصل الآن",
    toggleLanguage: "English",
    heroHeading: "عالم الرياضة العالمية بين يديك في جدة",
    heroSubheading: "احصل على تركيب للريسيفر في نفس اليوم أو تفعيل فوري سريع لبطاقات الاشتراك. الوكيل الرسمي للدوريات الأوروبية ودوري أبطال أوروبا، وبطولات التنس العالمية والسينما العائلية.",
    explorePackages: "تصفح الباقات المتوفرة",
    renewSub: "تجديد بطاقة حالية",
    newSub: "طلب جهاز ريسيفر جديد",
    billingMonthly: "اشتراك ٣ أشهر",
    billingHalfYear: "اشتراك ٦ أشهر",
    billingAnnual: "اشتراك سنة كاملة (١٢ شهر)",
    activeCampaign: "🎉 عروض خاصة: خصم على الباقات الرياضية بجدة مع تفصيل فوري وتفعيل آلي في دقائق معدودة!",
    customConfig: "تخصيص قيمة الاشتراك والتواصل المباشر مع الوكيل",
    packagesTitle: "باقات اشتراك بي إن سبورتس",
    packagesSub: "اختر الباقة المناسبة والترفيه الرياضي المميز الملائم لبيتك وعائلتك.",
    manageMembership: "إدارة وتدقيق الاشتراكات",
    tvGuide: "جدول المباريات والترددات المباشرة",
    faqsTab: "الأسئلة الشائعة والدعم الفني بجدة",
    recommended: "الباقة الأكثر طلباً ⭐️",
    channels: "القنوات المشمولة",
    connectOnly: "باقة المشاهدة جوال (CONNECT)",
    connectDesc: "مثالية للأجهزة اللوحية والمحمولة والتلفزيونات الذكية في غضون التنقل بدقة فائقة الوضوح.",
    togetherDesc: "باقة عائلية ممتازة تشمل فعاليات رياضية منوعة وقنوات الأفلام والدراما والأطفال المتميزة.",
    premiumDesc: "الباقة الرياضية الفاخرة! تشمل جميع البطولات الدولية، دوري أبطال أوروبا والسينما الحصرية بدقة 1080p.",
    ultimateDesc: "باقة النخبة ومحبي دقة 4K. تشمل جميع البطولات الرياضية والقنوات الحصرية والترفيهية ورصيد شهري لمتجر الأفلام.",
    sar: "$",
    perMonth: " / ٣ أشهر",
    perHalf: " / ٦ أشهر",
    perYear: " / سنوي",
    allLeagues: "كامل حزم المباريات الرياضية الحية",
    championsFootball: "دوري أبطال أوروبا والدوري الأوروبي",
    localLeagues: "الدوري الإنجليزي، الإسباني والإيطالي",
    entertainmentBonus: "باقات إضافية لسينما الأطفال والأفلام العائلية",
    f4kAccess: "قناة beIN 4K فائقة الوضوح",
    connectIncluded: "اشتراك تطبيق beIN CONNECT مجاناً",
    togetherPlan: "بي إن Together (سوا)",
    premiumPlan: "بي إن Premium (التميز)",
    ultimatePlan: "بي إن Ultimate (القمة)",
    orderNow: "اشترك / جدد الآن",
    quickRenewBtn: "تجديد اشتراكي",
    backBtn: "الرجوع للباقات",
    
    // Order Wizard / Form
    wizardHeader: "تصميم وإرسال طلب بي إن سبورتس",
    orderType: "تحديد نوع الخدمة المطلوبة",
    boxOption: "طلب جهاز ريسيفر جديد مع باقة اشتراك",
    renewOption: "تجديد اشتراك بطاقة ذكية منتهية أو سارية",
    enterCard: "أدخل رقم البطاقة الذكية المكون من 10 أرقام",
    cardPlaceholder: "مثال: 1024859631",
    fullName: "الاسم الكريم",
    namePlaceholder: "الاسم بالكامل (مثال: عبدالله الغامدي)",
    phoneNum: "رقم الجوال الفعال (واتس اب)",
    phonePlaceholder: "مثال: 0532763761",
    jeddahDistrict: "حي السكن لتسهيل التركيب في جدة",
    selectDistrict: "اختر الحي السكني داخل جدة...",
    selectDistrictBtn: "اختر الحي للتوصيل",
    subtotal: "الرمز البرمجي للباقة",
    receiverBox: "اختر جهاز الريسيفر المفضل",
    vatText: "شامل ضريبة القيمة المضافة بالمملكة (15٪)",
    totalPrice: "المبلغ الإجمالي التقريبي للطلب",
    sendWhatsApp: "إرسال وتفعيل فوري عبر الواتساب",
    generateInvoice: "عرض/طباعة الفاتورة المعتمدة",
    hardwareVipTitle: "جهاز beIN TV VIP 4K (ريسيفر القمة فائق الدقة)",
    hardwareVipDesc: "دعم دقة 4K فائقة الوضوح، صوت محيطي دولبي، تسجيل البث المباشر.",
    hardwareStdTitle: "جهاز beIN HD Standard (الريسيفر القياسي)",
    hardwareStdDesc: "بث عالي الجودة بدقة 1080p، قائمة قنوات تفاعلية كاملة، حجم مدمج.",
    hardwareNoneTitle: "بطاقة ذكية فقط / اشتراك بدون جهاز (الـتجديد أو كونكت)",
    hardwareNoneDesc: "اختر هذا الخيار إذا كنت تملك ريسيفر بي إن مسبق وتود تجديد الإشارة فقط.",
    freeDelivery: "توصيل وتركيب فوري ومضمون",
    estimatedDelivery: "الوقت المقدر لوصول الفني والتركيب بجدة",
    standardDelivery: "توصيل عادي (خلال 24 ساعة)",
    expressDelivery: "توصيل وتركيب فوري طارئ (خلال ساعتين فقط)",

    // Dashboard
    dashHeader: "نظام التحقق الذكي beIN WBO (https://www.bein.pro/wbo/)",
    dashSub: "مستعرض وفاحص البطاقات الذكية المتكامل مع نظام فوترة بي إن سبورتس المعتمد. استعلم فوراً عن تاريخ انتهاء الصلاحية والباقة لتجديدها بجدة.",
    inputExCard: "أدخل رقم بطاقتك الذكية للاستعلام",
    queryBtn: "فحص صلاحية البطاقة",
    cardStatusActive: "نشط وصالح للاستخدام ✔️",
    cardStatusExpired: "منتهي - يتطلب تجديد الاشتراك ⚠️",
    remainingDays: "الأيام المتبقية للاشتراك",
    nextBilling: "تاريخ انتهاء الصلاحية المحدد",
    quickActionRenew: "تجديد ممدد وسريع للبطاقة",
    currentPackage: "الباقة المفعلة على البطاقة",
    reSignal: "إعادة إرسال النبضات وإشارة التنشيط",
    signalSent: "تم إرسال إشارة التنشيط بنجاح عبر القمر الاصطناعي! يرجى ترك الريسيفر بوضع التشغيل على قناة المفتوحة الأولى HD لمدة 5 دقائق.",
    noCardFound: "لا توجد تفاصيل اشتراك مسجلة محلياً، اكتب رقم بطاقتك بالأعلى للاستعلام أو تفعيل تجريبي سريع.",
    loadSample: "تنزيل بطاقة اشتراك تجريبية (مستخدم من جدة)",

    // Live Simulator Box
    simTitle: "محاكاة جهاز ريسيفر beIN المطور",
    simSub: "شاهد لوحة تحكم الريسيفر لتأكيد جودة الإشارة وإرسال النبضات يدوياً عند تعثر البث.",
    channelShort: "رقم القناة",
    currentShow: "البرنامج المعروض الآن",
    signalStrength: "قوة إشارة وحدة الـ LNB",
    powerOn: "تشغيل الريسيفر",
    standby: "وضع الاستعداد",
    activeMatch: "المباراة على الشاشة",
    liveIndicator: "مباشر ⚽",

    // Guide
    guideTitle: "جدول المباريات الحية اليوم والترددات",
    guideSub: "مواعيد المباريات الحصرية من إنتاج استوديوهات بي إن سبورتس في المملكة (توقيت مكة المكرمة GMT+3).",
    kickoff: "توقيت مكة المكرمة",
    setAlarm: "ذكّرني عبر الواتساب",
    alarmSet: "تم تسجيل رغبتك بالتذكير! سيقوم قسم الدعم بإرسال روابط البث الحصرية لك قبل المباراة بـ 10 دقائق.",

    // FAQs
    faqTitle: "الأسئلة الشائعة لخدمات بي إن بجدة",
    faqSub: "تفاصيل شاملة بخصوص الأسعار، الدعم الفني، وخطوات تجديد الاشتراك في مدينة جدة وضواحيها.",
    faqQ1: "أين يمكنني العثور على رقم بطاقة بي إن سبورتس الخاصة بي؟",
    faqA1: "اضغط على زر 'beIN' على جهاز التحكم عن بعد (الريموت)، ثم اذهب إلى 'الإعدادات' ثم 'معلومات النظام'. كما تجد الرقم مطبوعاً على الجهة الخلفية للبطاقة الذكية البنفسجية المدرجة بفتحة الريسيفر.",
    faqQ2: "كم يستغرق تنشيط القنوات بعد تسديد قيمة الاشتراك؟",
    faqA2: "يتم التنشيط بشكل آلي وفوري. عند السداد وتنشيط الاشتراك من قبل وكيلنا المعتمد بجدة، تستغرق إشارة القمر الاصطناعي من ٣ إلى ١٠ دقائق فقط للعمل مجدداً. تأكد فقط من بقاء الريسيفر قيد التشغيل على قناة beIN الإخبارية الأولى.",
    faqQ3: "هل يتوفر لديكم زيارة الفني المنزلي وإصلاح العطل بجدة؟",
    faqA3: "نعم بالطبع، نوفر فنيين مؤهلين للتنقل لمختلف أحياء جدة (حي الصفاء، النعيم، الحمراء، أبحر، الزهراء، السامر) لتركيب الستلايت، تحديث أجهزة الريسيفر، وفحص مستويات التردد والقمر نايل سات وسهيل سات بأسعار معقولة.",
    faqQ4: "هل يمكنني ترقية باقتي الحالية قبل انتهاء مدتها؟",
    faqA4: "نعم، يسعد وكيلنا محمد أمين لخدمتكم وإجراء حساب تسوية الفروقات التناسبية بالريال لتحديث باقتك فوراً، تواصل معنا عبر خدمة العملاء لتزويدك بتكلفة الترقية العادلة.",
    
    // Notifications
    alertDemoCard: "تم تحميل بيانات الاشتراك التجريبية بنجاح!",
    alertSignal: "تم تحفيز إشارة التحديث اللاسلكي للريسيفر.",
    alertCopied: "تم تحضير تفاصيل طلبك للإرسال الفوري لخدمة العملاء!",

    invoiceTitle: "الفاتورة الضريبية المعتمدة - وكيل بي إن سبورتس بجدة",
    invoiceNo: "رقم الفاتورة",
    authorizedBy: "توقيع وختم الوكيل المعتمد",
    dateStamp: "تاريخ / وقت الإصدار",
    paymentInstruct: "لتنفيذ الاشتراك وتسديد الفاتورة، يُرجى النقر على زر 'إرسال وتفعيل فوري عبر الواتساب' لإرسال طلبك للوكيل مباشرة."
  }
};

// Jeddah districts filter list
const jeddahDistrictsList = [
  { en: "Al-Hamra (Jeddah Beachfront Area)", ar: "حي الحمراء (منطقة الكورنيش)", estMinutes: 45, isExpress: true },
  { en: "Al-Safa (Central District)", ar: "حي الصفا (وسط جدة)", estMinutes: 60, isExpress: true },
  { en: "Al-Zahra (Premium Zone)", ar: "حي الزهراء (المنطقة الممتازة)", estMinutes: 50, isExpress: true },
  { en: "Al-Naeem & Al-Basateen", ar: "حي النعيم والبساتين", estMinutes: 75, isExpress: false },
  { en: "Obhur (North Jeddah Elite)", ar: "حي أبحر الشمالية والجنوبية", estMinutes: 90, isExpress: false },
  { en: "Al-Rawdah & Al-Faysaliyah", ar: "حي الروضة والفيصلية", estMinutes: 40, isExpress: true },
  { en: "Al-Samer & Al-Waha (East Gate)", ar: "حي السامر والواحة (بوابة الشرق)", estMinutes: 80, isExpress: false },
  { en: "Al-Marwah & King Abdelaziz Airport Vicinity", ar: "حي المروة ومحيط المطار", estMinutes: 70, isExpress: true }
];

// Seed matches schedule
const seedMatchesList = [
  {
    id: 1,
    homeTeam: "Real Madrid",
    awayTeam: "Barcelona",
    homeFlag: "🇪🇸",
    awayFlag: "🇪🇸",
    league: "La Liga - El Clásico ⚽",
    time: "20:00 KSA",
    channel: "beIN SPORTS 1 HD Premium",
    commentator: "Essam El-Shawali (عصام الشوالي)",
    isLive: true,
    progress: "64'"
  },
  {
    id: 2,
    homeTeam: "Manchester City",
    awayTeam: "Liverpool",
    homeFlag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    awayFlag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    league: "English Premier League 🔥",
    time: "18:00 KSA",
    channel: "beIN SPORTS 2 HD",
    commentator: "Khalil Al-Balushi (خليل البلوشي)",
    isLive: false,
    progress: "Today"
  },
  {
    id: 3,
    homeTeam: "PSG",
    awayTeam: "Bayern Munich",
    homeFlag: "🇫🇷",
    awayFlag: "🇩🇪",
    league: "UEFA Champions League - Final 🏆",
    time: "22:00 KSA",
    channel: "beIN SPORTS 4K UHD",
    commentator: "Hafid Derradji (حفيظ دراجي)",
    isLive: false,
    progress: "Starts in 2 Hours"
  },
  {
    id: 4,
    homeTeam: "Novak Djokovic",
    awayTeam: "Carlos Alcaraz",
    homeFlag: "🇷🇸",
    awayFlag: "🇪🇸",
    league: "Wimbledon - Tennis Grand Slam 🎾",
    time: "15:30 KSA",
    channel: "beIN SPORTS 9 HD",
    commentator: "Adel Al-Shatti (عادل الشطي)",
    isLive: false,
    progress: "Completed Match"
  }
];

export default function App() {
  const [lang, setLang] = useState<'en' | 'ar'>('en');
  const [billingType, setBillingType] = useState<'monthly' | 'half_year' | 'annual'>('annual');
  const [activeTab, setActiveTab] = useState<'packages' | 'renew' | 'dashboard' | 'guide' | 'faqs'>('packages');
  const [alertMsg, setAlertMsg] = useState<string | null>(null);

  // Jeddah Support Live Chat State
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<Array<{ role: 'user' | 'assistant', content: string }>>([]);
  const [chatInput, setChatInput] = useState('');
  const [isTypingChat, setIsTypingChat] = useState(false);

  // Initialize or update chat greeting based on language choice
  useEffect(() => {
    const greeting = lang === 'en'
      ? "Ahlan! Welcome to the Jeddah beIN Sports Premium Support desk. I am your AI assistant. I can help resolve subscription issues (such as Card Error 14), offer price plans for new standard or VIP 4K receivers, configure satellite signals, or dispatch an express neighborhood installer across Jeddah. What can I do for you today?"
      : "أهلاً بك في الدعم الذكي لـ بي إن سبورتس جدة! أنا مساعدك التفاعلي المعتمد. يمكنني مساعدتك في حل أعطال الكروت المشهورة (مثل خطأ بطاقة 14)، حساب تكلفة الاشتراكات للفني بجدة، تقديم عروض الأجهزة الجديدة وتحديث الإرسال والإشارة فوراً. كيف تود البدء اليوم؟";
    
    setChatMessages([
      { role: 'assistant', content: greeting }
    ]);
  }, [lang]);

  // Search filter for packages
  const [packageFilter, setPackageFilter] = useState<'all' | 'sports' | 'family' | 'stream'>('all');

  // Selected package details for the Subscription/Renewal Wizard
  const [selectedPkgId, setSelectedPkgId] = useState<string | null>(null);

  // Custom user subscription form state
  const [quoteState, setQuoteState] = useState({
    action: 'renew' as 'renew' | 'new',
    smartcard: '',
    fullName: '',
    phoneNumber: '',
    districtIndex: 0,
    receiverHardware: 'vip_4k' as 'vip_4k' | 'standard' | 'none',
  });

  // Client Dashboard Smartcard Simulation State
  const [searchQueryCard, setSearchQueryCard] = useState('');
  const [activeSearchedCard, setActiveSearchedCard] = useState<any>(null);
  const [simPowerState, setSimPowerState] = useState<boolean>(true);
  const [simChannel, setSimChannel] = useState<number>(1);
  const [simBroadcastMsg, setSimBroadcastMsg] = useState<string>("SATELLITE SYNC OK - SIGNAL 98% (JEDDAH DOWNTOWN TRANSISTOR)");

  // Local state directory of logged memberships
  const [loadedMembership, setLoadedMembership] = useState<any>(null);

  // Notification helper
  const triggerAlert = (msg: string) => {
    setAlertMsg(msg);
    setTimeout(() => {
      setAlertMsg(null);
    }, 4500);
  };

  // Send message to backend AI assistant
  const handleSendChatMessage = async (e?: FormEvent) => {
    if (e) e.preventDefault();
    if (!chatInput.trim() || isTypingChat) return;

    const userText = chatInput.trim();
    setChatInput(''); // clear box right away

    // Append user message
    const updatedMessages = [
      ...chatMessages,
      { role: 'user' as const, content: userText }
    ];
    setChatMessages(updatedMessages);
    setIsTypingChat(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: updatedMessages.map(m => ({
            role: m.role,
            content: m.content
          }))
        })
      });

      if (!response.ok) {
        throw new Error('Server error');
      }

      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }

      setChatMessages(prev => [
        ...prev,
        { role: 'assistant' as const, content: data.reply }
      ]);
    } catch (err: any) {
      console.error("Chat error:", err);
      // Friendly localized error message
      const errorMsg = lang === 'en'
        ? "I am encountering some difficulties reaching the Jeddah center server right now. For emergency assistance or same-day dispatches, please click the green WhatsApp shortcut below to contact us directly!"
        : "عذرًا، نواجه صعوبة في الاتصال بخادم مكتب جدة حاليًا. للمساعدة الفورية أو زيارة الفني اليوم، يُرجى الضغط على زر واتساب الأخضر بالأسفل للتحدث معنا مباشرة!";
      
      setChatMessages(prev => [
        ...prev,
        { role: 'assistant' as const, content: errorMsg }
      ]);
    } finally {
      setIsTypingChat(false);
    }
  };

  // Helper translations getter
  const t = textTranslations[lang];
  const isRtl = lang === 'ar';

  // Hardcoded package matrix with values in USD
  const packageMatrix = [
    {
      id: "connect",
      title: t.connectOnly,
      desc: t.connectDesc,
      iconColor: "from-blue-600 to-indigo-700",
      type: "stream",
      sarMonthly: 30,
      sarHalfYear: 60,
      sarAnnual: 120, // USD Pricing tiers
      features: [
        t.connectIncluded,
        "HD Streaming (1080p)",
        "2 Simultaneous Screens Allowed",
        "Sports news & select matches",
        "No long contract obligation"
      ],
      channelsIncluded: "beIN Sports HD1, HD2, beIN Drama, Kids Channels"
    },
    {
      id: "together",
      title: t.togetherPlan,
      desc: t.togetherDesc,
      iconColor: "from-amber-600 to-orange-700",
      type: "family",
      sarMonthly: 45,
      sarHalfYear: 90,
      sarAnnual: 180, // USD Pricing tiers
      features: [
        t.entertainmentBonus,
        t.connectIncluded,
        "70+ high-fidelity premium television stations",
        "Includes Disney HD, Cartoon Network, and Dream Max",
        "Free Standard Receiver Choice for local Jeddah setup"
      ],
      channelsIncluded: "70+ Premium Channels (beIN Movies, Fox HD, Jeem, Baraem)"
    },
    {
      id: "premium",
      title: t.premiumPlan,
      desc: t.premiumDesc,
      iconColor: "from-purple-600 to-indigo-800",
      type: "sports",
      isPopular: true,
      sarMonthly: 54,
      sarHalfYear: 108,
      sarAnnual: 216, // $54, $108, $216 requested by user
      features: [
        t.allLeagues,
        t.championsFootball,
        t.localLeagues,
        t.connectIncluded,
        "90+ exclusive high definition entertainment channels",
        "Includes access to all match channels (beIN Sports Premium 1 to 3)"
      ],
      channelsIncluded: "90+ Elite Channels (beIN Sports 1-6 Premium, beIN Movies 1-4 HD)"
    },
    {
      id: "ultimate",
      title: t.ultimatePlan,
      desc: t.ultimateDesc,
      iconColor: "from-pink-700 to-purple-950",
      type: "sports",
      sarMonthly: 102,
      sarHalfYear: 204,
      sarAnnual: 408, // $102, $204, $408 requested by user
      features: [
        t.allLeagues,
        t.championsFootball,
        t.f4kAccess,
        t.connectIncluded,
        "100+ channels fully unlocked",
        "Includes $20 monthly store credit on beIN Box Office",
        "VIP Elite technical support priority dispatch in Jeddah neighborhoods"
      ],
      channelsIncluded: "100+ Premium channels including beIN 4K UHD Ultra Broadcast"
    }
  ];

  // Load custom account if stored in localStorage on load
  useEffect(() => {
    const savedCard = localStorage.getItem('bein_jeddah_active_smartcard');
    if (savedCard) {
      try {
        const parsed = JSON.parse(savedCard);
        setLoadedMembership(parsed);
      } catch (e) {
        console.error(e);
      }
    } else {
      // Auto pre-load a default demo subscription
      const demoSub = {
        smartcard: "1053276376",
        fullName: "Mohammed Ameen Kadiyarakam (Jeddah Elite Subscriber)",
        packageName: "Premium",
        billingType: "Annual",
        expiryDate: "2027-02-15",
        daysRemaining: 241,
        activeStatus: true,
        district: "Al-Zahra (Premium Zone)",
        receiverModel: "beIN TV VIP (4K Elite)"
      };
      localStorage.setItem('bein_jeddah_active_smartcard', JSON.stringify(demoSub));
      setLoadedMembership(demoSub);
    }
  }, []);

  // Update receiver choice based on package and option selected
  const handleOpenSubscriptionWizard = (pkgId: string) => {
    setSelectedPkgId(pkgId);
    
    // Auto set defaults: streaming only does not need hardware box
    if (pkgId === 'connect') {
      setQuoteState(prev => ({
        ...prev,
        receiverHardware: 'none'
      }));
    } else {
      setQuoteState(prev => ({
        ...prev,
        receiverHardware: pkgId === 'ultimate' ? 'vip_4k' : 'standard'
      }));
    }
    setActiveTab('renew');
  };

  const getPriceForSelected = () => {
    if (!selectedPkgId) return 0;
    const pkg = packageMatrix.find(p => p.id === selectedPkgId);
    if (!pkg) return 0;

    let subBase = 0;
    if (billingType === 'monthly') {
      subBase = pkg.sarMonthly;
    } else if (billingType === 'half_year') {
      subBase = pkg.sarHalfYear;
    } else {
      subBase = pkg.sarAnnual;
    }

    // Add physical box hardware setup premium only if Action = NEW subscription
    let boxFee = 0;
    if (quoteState.action === 'new') {
      if (quoteState.receiverHardware === 'vip_4k') {
        boxFee = 120; // VIP receiver price in USD
      } else if (quoteState.receiverHardware === 'standard') {
        boxFee = 60; // Standard HD receiver price
      }
    }

    return subBase + boxFee;
  };

  // Trigger quick demo card load
  const loadDemoCard = () => {
    const demoSub = {
      smartcard: "1023761532",
      fullName: "Majed bin Abdul Rahman",
      packageName: "Ultimate 4K",
      billingType: "Annual",
      expiryDate: "2027-08-30",
      daysRemaining: 436,
      activeStatus: true,
      district: "Al-Safa (Central District)",
      receiverModel: "beIN TV VIP (4K Elite Receiver)"
    };
    localStorage.setItem('bein_jeddah_active_smartcard', JSON.stringify(demoSub));
    setLoadedMembership(demoSub);
    setActiveSearchedCard(demoSub);
    setSearchQueryCard("1023761532");
    triggerAlert(t.alertDemoCard);
  };

  // Re-broadcast satellite signal command Simulator
  const handleSendSatellitePulse = () => {
    triggerAlert(t.alertSignal);
    setSimBroadcastMsg("SATELLITE SYNCING (سهيل سات)... RE-KEYING KEYS. UNLOCKING CHANNELS CODES S1 TO S240");
    setTimeout(() => {
      setSimBroadcastMsg("DECODER UPDATE COMPLETE successfully! 100% Signal quality locked.");
    }, 3000);
  };

  // Send package checkout order details direct to WhatsApp Agent +966532763761
  const triggerWhatsAppRedirect = () => {
    const activePkg = selectedPkgId 
      ? packageMatrix.find(p => p.id === selectedPkgId) 
      : packageMatrix.find(p => p.id === 'premium'); // Fallback premium

    const finalAmount = getPriceForSelected();
    
    // Simulate caching the newly purchased metadata locally so dashboard updates!
    if (quoteState.fullName && quoteState.fullName.trim() !== '') {
      const simulatedCardNo = quoteState.smartcard || "10" + Math.floor(Math.random() * 90000000 + 10000000).toString();
      const updatedSub = {
        smartcard: simulatedCardNo,
        fullName: quoteState.fullName,
        packageName: activePkg?.id.toUpperCase() || "PREMIUM",
        billingType: billingType === 'monthly' ? "Monthly" : billingType === 'half_year' ? "6-Month" : "Annual",
        expiryDate: billingType === 'monthly' ? "2026-07-20" : billingType === 'half_year' ? "2026-12-20" : "2027-06-20",
        daysRemaining: billingType === 'monthly' ? 31 : billingType === 'half_year' ? 183 : 365,
        activeStatus: true,
        district: jeddahDistrictsList[quoteState.districtIndex][lang],
        receiverModel: quoteState.receiverHardware === 'vip_4k' ? "beIN TV VIP (4K Elite Receiver)" : quoteState.receiverHardware === 'standard' ? "beIN Standard Box" : "SmartCard Only"
      };
      localStorage.setItem('bein_jeddah_active_smartcard', JSON.stringify(updatedSub));
      setLoadedMembership(updatedSub);
    }

    triggerAlert(t.alertCopied);

    // Build the dynamic WhatsApp API text linking the agent
    const billingCycleText = billingType === 'monthly' 
      ? (lang === 'en' ? "3-Month Term" : "اشتراك ٣ أشهر") 
      : billingType === 'half_year' 
        ? (lang === 'en' ? "6 Months Term" : "اشتراك ٦ أشهر") 
        : (lang === 'en' ? "Full Annual Term" : "اشتراك سنوي كامل (١٢ شهر)");

    const actionText = quoteState.action === 'new' 
      ? (lang === 'en' ? "🔑 Setup New beIN Box" : "🔑 طلب وتشييد جهاز استقبال جديد") 
      : (lang === 'en' ? "🔄 Quick Card Renewal Link" : "🔄 طلب تجديد بطاقة ذكية");

    const receiverText = quoteState.receiverHardware === 'vip_4k' 
      ? "beIN TV VIP (4K Ultra Box)" 
      : quoteState.receiverHardware === 'standard' 
        ? "beIN HD Standard Decoder" 
        : "None (Smartcard Satellite Only)";

    const chosenDistrict = jeddahDistrictsList[quoteState.districtIndex];
    const districtText = lang === 'en' ? chosenDistrict.en : chosenDistrict.ar;

    const whatsappNumber = "966532763761"; // Primary contact from user
    
    const englishMessage = `Assalamu Alaikum representitive of beIN JEDDAH!\nI would like to place an order:\n\n` +
      `*Service Request:* ${actionText}\n` +
      `*Selected Package:* beIN ${activePkg?.id.toUpperCase()} Bundle\n` +
      `*Billing Term:* ${billingCycleText}\n` +
      `*Name:* ${quoteState.fullName || 'Not specified'}\n` +
      `*KSA Mobile:* ${quoteState.phoneNumber || 'Not specified'}\n` +
      `${quoteState.action === 'renew' ? `*SmartCard ID:* ${quoteState.smartcard || 'Pending verify'}\n` : `*Decoder Box Type:* ${receiverText}\n`}` +
      `*Jeddah District:* ${districtText}\n` +
      `*Total Price (incl. 15% VAT):* $${finalAmount} (USD)\n\n` +
      `Please guide me on how to pay via secure online card or international transfer and get activated immediately! Thank you.`;

    const arabicMessage = `السلام عليكم ورحمة الله وبركاته - بي إن سبورتس جدة!\nأود تقديم طلب اشتراك / تجديد فوري:\n\n` +
      `*نوع الطلب:* ${actionText}\n` +
      `*الباقة المطلوبة:* بي إن ${activePkg?.title}\n` +
      `*دورة الفاتورة:* ${billingCycleText}\n` +
      `*الاسم الكريم:* ${quoteState.fullName || 'لم يحدد بعد'}\n` +
      `*رقم جوال الكلاينت:* ${quoteState.phoneNumber || 'لم يحدد بعد'}\n` +
      `${quoteState.action === 'renew' ? `*رقم البطاقة الذكية الحالية:* ${quoteState.smartcard || 'مطلوب فحصها'}\n` : `*نوع ريسيفر بي إن:* ${receiverText}\n`}` +
      `*حي السكن بجدة لسرعة الفني:* ${districtText}\n` +
      `*المبلغ المتوقع سداده (شامل الضريبة):* $${finalAmount} دولار أمريكي\n\n` +
      `أرجو تزويدي بخيارات الدفع السريع المتاحة (فيزا / مدى / تحويل سري) للتفعيل الفوري لمكاني. شكراً جزيلاً!`;

    const finalMessageText = lang === 'en' ? englishMessage : arabicMessage;
    const targetLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(finalMessageText)}`;
    
    // Open in new window or same tab safely
    window.open(targetLink, '_blank');
  };

  // Instant card search logic inside Simulated Service Space
  const handleQueryCardDB = (e: FormEvent) => {
    e.preventDefault();
    if (!searchQueryCard) return;

    if (loadedMembership && loadedMembership.smartcard === searchQueryCard.trim()) {
      setActiveSearchedCard(loadedMembership);
    } else {
      // Mock retrieve a valid state with calculations
      const randomIsActive = parseInt(searchQueryCard) % 2 === 0;
      const parsedMock = {
        smartcard: searchQueryCard,
        fullName: "SmartCard Query Result",
        packageName: "SPORTS / PREMIUM BUNDLE",
        billingType: "6-Months Cycle",
        expiryDate: randomIsActive ? "2027-01-20" : "2026-05-10",
        daysRemaining: randomIsActive ? 212 : 0,
        activeStatus: randomIsActive,
        district: "Al-Naeem & Al-Basateen",
        receiverModel: "beIN HD Receiver Standard"
      };
      setActiveSearchedCard(parsedMock);
    }
  };

  // Direct Renew option from Dashboard lookup
  const handleDashboardDirectRenew = (cardRecord: any) => {
    setQuoteState(prev => ({
      ...prev,
      action: 'renew',
      smartcard: cardRecord.smartcard,
      fullName: cardRecord.fullName !== "SmartCard Query Result" ? cardRecord.fullName : ""
    }));
    // Pre select premium package
    setSelectedPkgId("premium");
    setActiveTab("renew");
  };

  // Interactive Live TV simulator remote buttons
  const cycleSimChannels = (up: boolean) => {
    if (!simPowerState) return;
    setSimChannel(prev => {
      let next = up ? prev + 1 : prev - 1;
      if (next < 1) next = 10;
      if (next > 10) next = 1;

      // Update broadcast message output based on channel selected
      const showNames = [
        "beIN Sports News HD - Live Transfer window updates",
        "beIN Sports Premier League 1 HD - Manchester Match build up",
        "beIN Sports LaLiga HD - Real Madrid Pre-Match briefing",
        "beIN Sports 3 HD - French Ligue 1 preview",
        "beIN Sports 4K UHD - Tennis Roland-Garros live play",
        "beIN Sports Premium HD1 - Champions League archive classics",
        "beIN Movies 1 HD - Hollywood Blockbusters tonight",
        "beIN Movies 3 HD - Thriller Premium",
        "Jeem HD - Premium animated series",
        "beIN Sports 10 HD - NBA Live Courtside highlights"
      ];
      setSimBroadcastMsg(`TUNED TO CH ${next}: ${showNames[next - 1]}`);
      return next;
    });
  };

  const getDistrictDeliveryStatus = () => {
    const selectedDstObj = jeddahDistrictsList[quoteState.districtIndex];
    if (selectedDstObj.isExpress) {
      return {
        style: "bg-emerald-950/40 text-emerald-400 border border-emerald-500/30",
        tag: lang === 'en' ? "⚡ Elite Same-day Express" : "⚡ فني تركيب فوري عاجل في نفس اليوم",
        text: lang === 'en' ? `Available! Dispatch & installation completed within ${selectedDstObj.estMinutes} minutes by on-duty Jeddah technicians.` : `متوفر! يتم إرسال فني متخصص لباب بيتك للضبط والتركيب خلال ${selectedDstObj.estMinutes} دقيقة فقط حيّك.`
      };
    } else {
      return {
        style: "bg-purple-950/40 text-purple-300 border border-purple-500/30",
        tag: lang === 'en' ? "⏱️ Scheduled Delivery Available" : "⏱️ توصيل وجدولة وضبط خلال ٢٤ ساعة",
        text: lang === 'en' ? `Couriers depart within 2-3 hours. Setup completed today (estimated ${selectedDstObj.estMinutes} mins travel time).` : `الموقع متاح للتوصيل. يرجى التنسيق لإرسال شاحنة التركيب خلال نفس اليوم (الوقت المقدر للتوصيل والتركيب ${selectedDstObj.estMinutes} دقيقة).`
      };
    }
  };

  return (
    <div className={`min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-purple-600 selection:text-white ${isRtl ? 'rtl' : 'ltr'}`} style={{ direction: isRtl ? 'rtl' : 'ltr' }}>
      
      {/* Alert Banner / Toast */}
      {alertMsg && (
        <div className={`fixed bottom-6 ${isRtl ? 'left-6' : 'right-6'} z-50 animate-bounce max-w-md bg-purple-900 border-2 border-neon-yellow text-white py-4 px-6 rounded-2xl shadow-2xl flex items-center gap-3 backdrop-blur-md`}>
          <div className="bg-emerald-500 text-slate-900 p-1.5 rounded-full">
            <Check className="h-5 w-5" />
          </div>
          <div>
            <p className="font-semibold text-sm">{alertMsg}</p>
          </div>
        </div>
      )}

      {/* Top microbar */}
      <div className="bg-purple-950 border-b border-purple-900 text-xs py-2 px-4 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span className="font-bold text-purple-200">
              {lang === 'en' 
                ? "Authorized beIN Sales in Jeddah | Super-Fast Active Signal Sync" 
                : "الوكيل المعتمد لشبكة بي إن بجدة | تنشيط الإشارة الفوري المالي"}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a href="tel:+966532763761" className="flex items-center gap-1 hover:text-white text-purple-200 transition">
              <Phone className="h-3.5 w-3.5 text-purple-400" />
              <span>+966 53 276 3761</span>
            </a>
            <span className="text-purple-800">|</span>
            <button 
              onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              className="px-2.5 py-1 text-xs font-bold text-amber-300 hover:text-white hover:bg-purple-900 rounded-md transition flex items-center gap-1 border border-amber-300/30"
              id="langToggleBtn"
            >
              <Globe className="h-3 w-3" />
              <span>{t.toggleLanguage}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Luxury Header */}
      <header className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-purple-900/50" id="mainHeader">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Detailed pixel-perfect authentic horizontal beIN SPORTS & CONNECT branding */}
          <div className="flex items-center gap-4">
            <div className="relative flex items-center bg-slate-950 rounded-2xl p-1.5 border border-purple-500/30 shadow-2xl shadow-purple-950/40 shrink-0 select-none overflow-hidden group">
              {/* Animated soft purple glow behind */}
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600/30 to-pink-500/30 rounded-2xl blur opacity-20 group-hover:opacity-60 transition duration-500"></div>
              
              {/* Left brand pill: White background with purple beIN wordmark */}
              <div className="relative bg-white px-3.5 py-2 rounded-xl flex items-center justify-center shadow-md">
                <svg viewBox="0 0 160 55" className="h-[21px] text-[#5C2D91]" fill="none" stroke="currentColor" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round">
                  {/* b */}
                  <path d="M22,8 L22,48 C22,48 27,51 34,51 C43,51 49,44 49,34 C49,24 43,18 34,18 C28,18 22,22 22,22" />
                  {/* e */}
                  <path d="M78,34 L54,34 C54,23 61,17 70,17 C79,17 84,23 84,33 C84,43 78,49 69,49 C60,49 54,43 54,34" />
                  {/* i-dot */}
                  <circle cx="102" cy="11" r="4.5" fill="currentColor" stroke="none" />
                  {/* i-stem */}
                  <path d="M102,24 L102,48" />
                  {/* n-arch */}
                  <path d="M102,32 C108,21 123,21 123,34 L123,48" />
                </svg>
              </div>

              {/* Seamless vertical divider */}
              <div className="h-6 w-px bg-purple-900/40 mx-2"></div>

              {/* Right branding text: CONNECT */}
              <div className="relative px-3 py-1 flex items-center gap-1.5 font-sans">
                <span className="text-[11px] font-black tracking-[0.25em] text-white uppercase">
                  CONNECT
                </span>
                {/* Active Live Indicator Signal */}
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
                </span>
              </div>
            </div>

            {/* Title / Region context */}
            <div className="hidden sm:block text-left">
              <div className="flex items-center gap-2">
                <span className="text-sm font-extrabold text-slate-200 tracking-wide">
                  {lang === 'en' ? "Authorized Sales Portal" : "بوابة المبيعات المعتمدة"}
                </span>
                <span className="px-2 py-0.5 text-[9px] font-black bg-amber-400 text-purple-950 rounded uppercase tracking-wider animate-pulse font-sans">
                  {lang === 'en' ? "Jeddah" : "جدة"}
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-mono mt-0.5">{lang === 'en' ? "Registered Elite Desk • Active" : "مكتب الممثل محمد أمين • نشط"}</p>
            </div>
          </div>

          {/* Interactive Navigation Hub */}
          <nav className="flex flex-wrap justify-center items-center gap-1.5 bg-slate-950/80 p-1.5 rounded-2xl border border-slate-800">
            <button
              onClick={() => { setActiveTab('packages'); setSelectedPkgId(null); }}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition ${activeTab === 'packages' ? 'bg-purple-700 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'}`}
              id="tabPackages"
            >
              🔑 {t.packagesTitle}
            </button>
            <button
              onClick={() => {
                const premierPkg = packageMatrix.find(p => p.id === 'premium');
                if (!selectedPkgId) setSelectedPkgId('premium');
                setActiveTab('renew');
              }}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition ${activeTab === 'renew' ? 'bg-purple-700 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'}`}
              id="tabRenew"
            >
              ⚡ {quoteState.action === 'new' ? t.newSub : t.renewSub}
            </button>
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition ${activeTab === 'dashboard' ? 'bg-purple-700 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'}`}
              id="tabDashboard"
            >
              🧑‍💻 {t.manageMembership}
            </button>
            <button
              onClick={() => setActiveTab('guide')}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition ${activeTab === 'guide' ? 'bg-purple-700 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'}`}
              id="tabGuide"
            >
              ⚽ {t.tvGuide}
            </button>
            <button
              onClick={() => setActiveTab('faqs')}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition ${activeTab === 'faqs' ? 'bg-purple-700 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'}`}
              id="tabFaqs"
            >
              💬 {t.faqsTab}
            </button>
          </nav>

          {/* Direct Agent Contact WhatsApp Card */}
          <div className="flex items-center gap-2.5">
            <div className="text-right hidden xl:block">
              <span className="text-[10px] block text-slate-500 uppercase tracking-wider">{t.agentName}</span>
              <span className="text-xs font-bold text-slate-300">Authorized Jeddah Desk</span>
            </div>
            <a 
              href="https://wa.me/966532763761" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-2.5 px-4 rounded-xl transition shadow-lg shadow-emerald-950/40"
              id="directAgentContactWhatsappHeader"
            >
              <Send className="h-3.5 w-3.5" />
              <span>{t.contactUs}</span>
            </a>
          </div>

        </div>
      </header>

      {/* Hero promo ribbon */}
      <div className="bg-gradient-to-r from-purple-900 via-indigo-950 to-purple-900 border-b border-purple-800 text-center py-2.5 px-4 text-xs font-semibold text-purple-100 flex items-center justify-center gap-2">
        <Tag className="h-4 w-4 text-amber-400 animate-pulse" />
        <span>{t.activeCampaign}</span>
      </div>

      <main className="flex-grow">
        
        {/* Dynamic Hero Section */}
        {activeTab === 'packages' && (
          <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 py-12 px-4 border-b border-slate-900" id="heroSection">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(76,29,149,0.15),transparent_60%)]"></div>
            
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              
              <div className="lg:col-span-7 space-y-6">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold bg-purple-900/50 border border-purple-500/30 text-purple-200 rounded-full">
                  <ShieldCheck className="h-3.5 w-3.5 text-amber-400" />
                  {lang === 'en' ? "100% Guaranteed Activation Agent in KSA" : "وكالة معتمدة ومضمونة ١٠٠٪ داخل المملكة"}
                </span>
                
                <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white leading-tight">
                  {t.heroHeading}
                </h1>
                
                <p className="text-base text-slate-300 md:text-lg leading-relaxed max-w-2xl">
                  {t.heroSubheading}
                </p>

                {/* Quick Interactive Statistics */}
                <div className="grid grid-cols-3 gap-3 pt-2">
                  <div className="bg-slate-900/60 p-3 rounded-2xl border border-slate-800">
                    <span className="block text-xl font-extrabold text-amber-400">100+</span>
                    <span className="text-xs text-slate-400">{lang === 'en' ? "FHD Channels" : "قناة فائقة الدقة"}</span>
                  </div>
                  <div className="bg-slate-900/60 p-3 rounded-2xl border border-slate-800">
                    <span className="block text-xl font-extrabold text-purple-400">4K UHD</span>
                    <span className="text-xs text-slate-400">{lang === 'en' ? "Breathtaking VIP" : "دقة عرض ممتازة"}</span>
                  </div>
                  <div className="bg-slate-900/60 p-3 rounded-2xl border border-slate-800">
                    <span className="block text-xl font-extrabold text-emerald-400">3 Min</span>
                    <span className="text-xs text-slate-400">{lang === 'en' ? "Signal Reactivation" : "تنشيط سريع للنبضات"}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a 
                    href="#packages-section" 
                    className="bg-purple-600 hover:bg-purple-500 text-white text-sm font-bold py-3.5 px-6 rounded-2xl transition shadow-lg shadow-purple-950/50"
                  >
                    🚀 {t.explorePackages}
                  </a>
                  <button 
                    onClick={() => {
                      setQuoteState(prev => ({ ...prev, action: 'renew' }));
                      setSelectedPkgId('premium');
                      setActiveTab('renew');
                    }}
                    className="bg-slate-800 hover:bg-slate-700 text-white text-sm font-bold py-3.5 px-6 rounded-2xl transition border border-slate-700"
                  >
                    🔄 {t.renewSub}
                  </button>
                  <button 
                    onClick={loadDemoCard} 
                    className="text-xs text-slate-400 hover:text-amber-300 transition underline flex items-center gap-1 py-2"
                  >
                    💡 {t.loadSample}
                  </button>
                </div>
              </div>

              {/* Dynamic upcoming Match Card with Interactive countdown */}
              <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 to-purple-950/80 p-6 rounded-3xl border border-purple-900/50 shadow-2xl relative">
                
                {/* Visual match header */}
                <div className="flex justify-between items-center mb-4">
                  <span className="px-2.5 py-1 text-[10px] font-bold bg-amber-400 text-slate-950 rounded uppercase tracking-wider">
                    {lang === 'en' ? "BIGGEST TONIGHT" : "الحدث الأكبر الليلة"}
                  </span>
                  <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    {lang === 'en' ? "Live Stream Grounding" : "البث الحصري متاح"}
                  </span>
                </div>

                <div className="text-center space-y-4">
                  <p className="text-xs font-bold text-slate-400 tracking-wide uppercase">UEFA CHAMPIONS LEAGUE - GRAND FINAL</p>
                  
                  <div className="flex justify-center items-center gap-6 py-2">
                    <div className="text-center">
                      <div className="w-14 h-14 bg-slate-800 rounded-full flex items-center justify-center text-3xl shadow-md border border-slate-700">⚽</div>
                      <p className="text-xs font-extrabold text-slate-200 mt-2">REAL MADRID</p>
                    </div>
                    
                    <div className="text-center bg-purple-900/50 px-3 py-1.5 rounded-xl border border-purple-500/20">
                      <span className="text-lg font-black text-amber-300 block">VS</span>
                      <span className="text-[10px] text-purple-200 font-mono tracking-widest">22:00 KSA</span>
                    </div>

                    <div className="text-center">
                      <div className="w-14 h-14 bg-slate-800 rounded-full flex items-center justify-center text-3xl shadow-md border border-slate-700">🏆</div>
                      <p className="text-xs font-extrabold text-slate-200 mt-2">DORTMUND</p>
                    </div>
                  </div>

                  <div className="bg-slate-950/70 p-3 rounded-2xl text-left border border-slate-800/80">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-bold text-purple-300">📺 {lang === 'en' ? "Broadcast Channel:" : "قناة البث المحددة:"}</span>
                      <span className="text-white font-extrabold">beIN 4K Premium</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-400">🎙️ {lang === 'en' ? "Ar Commentator:" : "المعلق المباشر:"}</span>
                      <span className="text-amber-400 font-bold">Hafid Derradji</span>
                    </div>
                  </div>

                  <button 
                    onClick={() => {
                      setSelectedPkgId('premium');
                      setQuoteState(prev => ({ ...prev, action: 'renew' }));
                      setActiveTab('renew');
                      triggerAlert(lang === 'en' ? "Ready to customize subscription for this match!" : "تم تحضير الباقة لمشاهدة دوري الأبطال!");
                    }}
                    className="w-full bg-gradient-to-r from-purple-700 to-indigo-700 hover:from-purple-600 hover:to-indigo-600 text-white font-bold text-xs py-3 px-4 rounded-xl transition"
                  >
                    📢 Show Packages To Unlock This Match
                  </button>

                </div>

              </div>

            </div>
          </section>
        )}

        {/* PACKAGE LIST SECTION */}
        {activeTab === 'packages' && (
          <section className="py-12 max-w-7xl mx-auto px-4" id="packages-section">
            
            {/* Header of packages section */}
            <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
              <h2 className="text-3xl font-extrabold text-white tracking-tight">
                {t.packagesTitle}
              </h2>
              <p className="text-slate-400">
                {t.packagesSub}
              </p>

              {/* Billing Cycle Selector - High Quality Tab Options */}
              <div className="pt-4">
                <div className="inline-flex p-1 bg-slate-900 border border-purple-900/60 rounded-2xl">
                  <button 
                    onClick={() => setBillingType('monthly')}
                    className={`px-4 py-2 text-xs font-bold rounded-xl transition flex items-center gap-1.5 ${billingType === 'monthly' ? 'bg-purple-700 text-white' : 'text-slate-400 hover:text-slate-200'}`}
                  >
                    <span>{t.billingMonthly}</span>
                  </button>
                  <button 
                    onClick={() => setBillingType('half_year')}
                    className={`px-4 py-2 text-xs font-bold rounded-xl transition flex items-center gap-1.5 ${billingType === 'half_year' ? 'bg-purple-700 text-white' : 'text-slate-400 hover:text-slate-200'}`}
                  >
                    <span>{t.billingHalfYear}</span>
                  </button>
                  <button 
                    onClick={() => setBillingType('annual')}
                    className={`px-4 py-2 text-xs font-bold rounded-xl transition flex items-center gap-1.5 ${billingType === 'annual' ? 'bg-purple-700 text-white' : 'text-slate-400 hover:text-slate-200'}`}
                  >
                    <span className="bg-amber-400 text-slate-900 px-1.5 py-0.5 rounded text-[9px] font-extrabold">-15%</span>
                    <span>{t.billingAnnual}</span>
                  </button>
                </div>
              </div>

              {/* Filter controls by Categories */}
              <div className="flex flex-wrap justify-center gap-2 pt-3">
                <button
                  onClick={() => setPackageFilter('all')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition ${packageFilter === 'all' ? 'bg-purple-950/60 text-purple-300 border-purple-500' : 'bg-slate-900 text-slate-400 border-slate-800'}`}
                >
                  {lang === 'en' ? "All Packages" : "جميع الباقات"}
                </button>
                <button
                  onClick={() => setPackageFilter('sports')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition ${packageFilter === 'sports' ? 'bg-purple-950/60 text-purple-300 border-purple-500' : 'bg-slate-900 text-slate-400 border-slate-800'}`}
                >
                  ⚽ {lang === 'en' ? "Sports Focus" : "عشّاق الرياضة"}
                </button>
                <button
                  onClick={() => setPackageFilter('family')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition ${packageFilter === 'family' ? 'bg-purple-950/60 text-purple-300 border-purple-500' : 'bg-slate-900 text-slate-400 border-slate-800'}`}
                >
                  🍿 {lang === 'en' ? "Family & Movies" : "ترفيه عائلي"}
                </button>
                <button
                  onClick={() => setPackageFilter('stream')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition ${packageFilter === 'stream' ? 'bg-purple-950/60 text-purple-300 border-purple-500' : 'bg-slate-900 text-slate-400 border-slate-800'}`}
                >
                  📱 {lang === 'en' ? "Streaming app" : "المشاهدة الرقمية"}
                </button>
              </div>
            </div>

            {/* Matrix of Subscription Plans Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {packageMatrix
                .filter(p => packageFilter === 'all' || p.type === packageFilter)
                .map((pkg) => {
                  
                  // Extract correct duration price label
                  const price = billingType === 'monthly' 
                    ? pkg.sarMonthly 
                    : billingType === 'half_year' 
                      ? pkg.sarHalfYear 
                      : pkg.sarAnnual;
                  
                  const periodText = billingType === 'monthly' 
                    ? t.perMonth 
                    : billingType === 'half_year' 
                      ? t.perHalf 
                      : t.perYear;

                  return (
                    <div 
                      key={pkg.id} 
                      className={`relative bg-slate-900 rounded-3xl border-2 transition-all duration-500 ease-out flex flex-col justify-between overflow-hidden shadow-xl
                        hover:scale-[1.03] hover:-translate-y-3 md:hover:-translate-y-4.5
                        hover:border-purple-400/80 hover:shadow-[0_0_35px_rgba(168,85,247,0.25)]
                        ${pkg.isPopular ? 'border-purple-600/95 shadow-purple-950/30 md:-translate-y-2' : 'border-slate-800/80 shadow-black/45'}`}
                      id={`packageCard_${pkg.id}`}
                    >
                      {pkg.isPopular && (
                        <div className="bg-purple-600 text-slate-100 font-extrabold text-[10px] uppercase text-center py-1 tracking-wider">
                          {t.recommended}
                        </div>
                      )}

                      {/* Top Header Card */}
                      <div className="p-6">
                        <div className={`h-12 w-12 rounded-2xl bg-gradient-to-br ${pkg.iconColor} flex items-center justify-center text-white mb-4`}>
                          <Tv className="h-6 w-6" />
                        </div>

                        <h3 className="text-xl font-black text-slate-200 uppercase">{pkg.title}</h3>
                        <p className="text-xs text-slate-400 mt-2 min-h-[40px]">{pkg.desc}</p>
                        
                        {/* Price Container */}
                        <div className="my-5 py-4 border-t border-b border-slate-800/80">
                          <span className="text-[10px] text-slate-400 block tracking-wider uppercase">
                            {lang === 'en' ? "PRICE TO PAY" : "قيمة الاشتراك"}
                          </span>
                          <div className="flex items-baseline gap-1 mt-1">
                            <span className="text-4xl font-extrabold text-white text-gradient bg-gradient-to-r from-white to-slate-200">
                              {price}
                            </span>
                            <span className="text-sm font-semibold text-purple-400 text-uppercase pr-1">
                              {t.sar}
                            </span>
                            <span className="text-xs text-slate-500 font-normal">
                              {periodText}
                            </span>
                          </div>
                          
                          {/* Calculated Monthly Cost Equivalent details for visual layout improvement */}
                          <span className="text-[10px] text-emerald-400 font-medium block mt-1">
                            (≈ ${Math.round(price / (billingType === 'monthly' ? 3 : billingType === 'half_year' ? 6 : 12))} /mo equivalent)
                          </span>
                        </div>

                        {/* Feature Checklist */}
                        <ul className="space-y-3 mt-4">
                          {pkg.features.map((feat, idx) => (
                            <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                              <CheckCircle2 className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Footer CTA & Action Channel Overview */}
                      <div className="p-6 bg-slate-950/50 border-t border-slate-800">
                        <div className="mb-4">
                          <span className="text-[10px] block font-bold text-purple-400 uppercase tracking-widest">{t.channels}:</span>
                          <span className="text-[10px] text-slate-400 block line-clamp-2 mt-0.5">{pkg.channelsIncluded}</span>
                        </div>

                        <button 
                          onClick={() => handleOpenSubscriptionWizard(pkg.id)}
                          className={`w-full py-3.5 px-4 rounded-xl text-xs font-black transition-all duration-300 flex items-center justify-center gap-1.5 uppercase tracking-wide ${pkg.isPopular ? 'bg-purple-600 hover:bg-purple-500 text-white shadow-md' : 'bg-slate-800 hover:bg-slate-700 text-slate-200'}`}
                        >
                          <span>{t.orderNow}</span>
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
            </div>

            {/* Beautiful Virtual beIN Receiver Simulation & Live satellite alignment space */}
            <div className="mt-16 bg-gradient-to-r from-slate-900 to-indigo-950 rounded-3xl p-6 md:p-8 border border-purple-900/40 shadow-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                
                {/* Visual model details */}
                <div className="lg:col-span-7 space-y-4">
                  <span className="px-2 py-0.5 text-xs font-bold bg-purple-700 text-white rounded">
                    {lang === 'en' ? "PRO TECHNOLOGY SIMULATOR" : "محاكاة مهندس الستلايت بجدة"}
                  </span>
                  <h3 className="text-2xl font-black text-slate-100">{t.simTitle}</h3>
                  <p className="text-slate-300 text-sm leading-relaxed">{t.simSub}</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                      <span className="block text-xs font-bold text-slate-400">{t.signalStrength}</span>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex-grow bg-slate-800 h-2 rounded-full overflow-hidden">
                          <div className={`h-full ${simPowerState ? 'bg-emerald-500 w-[94%]' : 'bg-slate-700 w-0'} transition-all duration-1000`}></div>
                        </div>
                        <span className="text-xs font-mono font-extrabold text-emerald-400">{simPowerState ? '94%' : '0%'}</span>
                      </div>
                    </div>

                    <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                      <span className="block text-xs font-bold text-slate-400">{lang === 'en' ? "Satellite Position" : "القمر لقط الإشارة"}</span>
                      <span className="text-xs font-bold block text-white mt-1">
                        {simPowerState ? "Es'hail-2 (26.0° East) - Premium" : "Offline"}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2">
                    <button 
                      onClick={handleSendSatellitePulse}
                      className="bg-purple-900 hover:bg-purple-800 text-purple-100 text-xs font-bold py-2 px-4 rounded-xl border border-purple-700"
                    >
                      📡 {t.reSignal}
                    </button>
                    <button 
                      onClick={() => {
                        setSearchQueryCard("1053276376");
                        setActiveTab("dashboard");
                        triggerAlert(lang === 'en' ? "Sourcing Card 1053276376... keep decoder ON." : "البطاقة ١٠٥٣٢٧٦٣٧٦ جاهزة للمتابعة!");
                      }}
                      className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold py-2 px-4 rounded-xl"
                    >
                      🔍 Lookup Active Card Setup
                    </button>
                  </div>
                </div>

                {/* Simulated beIN VIP Receiver Render Box */}
                <div className="lg:col-span-5 bg-black rounded-2xl p-6 border-4 border-slate-800 shadow-2xl relative overflow-hidden flex flex-col justify-between min-h-[220px]">
                  
                  {/* Decorative beIN Logo element */}
                  <div className="flex justify-between items-center pb-2 border-b border-slate-900">
                    <div className="flex items-center gap-1">
                      <span className="text-xs font-black tracking-tight text-purple-500">beIN</span>
                      <span className="text-[8px] border border-purple-500 text-purple-500 px-0.5 rounded font-bold uppercase">4K VIP</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {/* LED Light */}
                      <span className={`h-2.5 w-2.5 rounded-full ${simPowerState ? 'bg-emerald-500 shadow-lg shadow-emerald-500' : 'bg-red-600 shadow-lg shadow-red-500'} transition-all`}></span>
                      <span className="text-[9px] font-mono font-bold text-slate-500">{simPowerState ? 'ACTIVE' : 'STANDBY'}</span>
                    </div>
                  </div>

                  {/* Virtual LED panel screen */}
                  <div className="my-4 bg-slate-950 p-3.5 rounded-xl border border-slate-900 font-mono text-center flex flex-col justify-center min-h-[90px]">
                    {simPowerState ? (
                      <div className="space-y-1.5">
                        <div className="flex justify-between items-center text-slate-400 text-[10px]">
                          <span>{t.channelShort} 10{simChannel}</span>
                          <span className="text-emerald-400 font-bold tracking-widest">{t.liveIndicator}</span>
                        </div>
                        <p className="text-xs font-bold text-amber-300 leading-tight">
                          {simChannel === 1 ? "beIN Sports News HD" : simChannel === 2 ? "beIN PL 1 HD Match" : `beIN Channels HD ${simChannel}`}
                        </p>
                        <p className="text-[10px] text-slate-500 line-clamp-1">{simBroadcastMsg}</p>
                      </div>
                    ) : (
                      <div className="space-y-1">
                        <span className="text-red-700 font-black text-xs block">● SYSTEM SLEEP</span>
                        <span className="text-[9px] text-slate-600 block">{lang === 'en' ? "Press Power button to awaken decoder UI" : "اضغط زر تشجير الريسيفر للبدء"}</span>
                      </div>
                    )}
                  </div>

                  {/* Remote / Box Hardware Buttons */}
                  <div className="flex justify-between items-center">
                    <button 
                      onClick={() => setSimPowerState(!simPowerState)}
                      className="bg-slate-900 hover:bg-slate-800 active:bg-slate-950 text-slate-300 text-[10px] font-extrabold px-3 py-1.5 rounded-lg border border-slate-800 select-none"
                    >
                      🔌 Toggle LED
                    </button>
                    
                    <div className="flex gap-1.5">
                      <button 
                        onClick={() => cycleSimChannels(false)}
                        className="bg-slate-900 hover:bg-slate-800 active:bg-slate-950 text-slate-300 text-xs font-black px-3 py-1 rounded-lg border border-slate-800 select-none"
                      >
                        ▼ CH-
                      </button>
                      <button 
                        onClick={() => cycleSimChannels(true)}
                        className="bg-slate-900 hover:bg-slate-800 active:bg-slate-950 text-slate-300 text-xs font-black px-3 py-1 rounded-lg border border-slate-800 select-none"
                      >
                        ▲ CH+
                      </button>
                    </div>
                  </div>

                </div>

              </div>
            </div>

          </section>
        )}

        {/* COMPREHENSIVE ORDERING WIZARD & QUOTE BUILDER */}
        {activeTab === 'renew' && (
          <section className="py-12 max-w-5xl mx-auto px-4" id="renew-section">
            
            <button 
              onClick={() => { setActiveTab('packages'); setSelectedPkgId(null); }}
              className="mb-6 inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition"
            >
              <ArrowRight className="h-4 w-4 rotate-180" />
              <span>{t.backBtn}</span>
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Form Configurator Card */}
              <div className="lg:col-span-7 bg-slate-900 p-6 md:p-8 rounded-3xl border border-slate-800 shadow-xl space-y-6">
                
                <div>
                  <h2 className="text-2xl font-black text-white tracking-tight">{t.wizardHeader}</h2>
                  <p className="text-xs text-slate-400 mt-1">
                    {lang === 'en' 
                      ? "Customize hardware, delivery, and calculate prices before sending the secure order to KSA agent Mohammed Ameen." 
                      : "تحكم بنوع الريسيفر وموقع التركيب مع حساب ضريبة القيمة المضافة قبل إرسال طلبك لوكيل بي إن جودة."}
                  </p>
                </div>

                {/* Package Selected Indicator details */}
                <div className="p-4 bg-purple-950/40 rounded-2xl border border-purple-500/20 flex justify-between items-center">
                  <div>
                    <span className="text-[10px] text-purple-300 block uppercase font-bold tracking-wider">{lang === 'en' ? "Selected Package Bundle" : "الباقة المحددة الآن"}</span>
                    <span className="text-sm font-extrabold text-white uppercase mt-0.5">
                      beIN {selectedPkgId ? selectedPkgId.toUpperCase() : "PREMIUM"} ({billingType === 'monthly' ? t.billingMonthly : billingType === 'half_year' ? t.billingHalfYear : t.billingAnnual})
                    </span>
                  </div>
                  <button 
                    onClick={() => setActiveTab('packages')} 
                    className="text-xs font-bold text-amber-300 hover:text-amber-400 underline"
                  >
                    {lang === 'en' ? "Change Box Bundle" : "تغيير الباقة"}
                  </button>
                </div>

                {/* Step 1: Type of Action */}
                <div className="space-y-3">
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">{t.orderType}</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setQuoteState(p => ({ ...p, action: 'renew' }))}
                      className={`p-4 rounded-xl text-xs font-extrabold border text-center transition flex flex-col items-center justify-center gap-1.5 ${quoteState.action === 'renew' ? 'bg-purple-900/60 text-white border-purple-500' : 'bg-slate-950 text-slate-400 border-slate-800/80'}`}
                    >
                      <span>🔄</span>
                      <span>{t.renewOption}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setQuoteState(p => ({ ...p, action: 'new' }))}
                      className={`p-4 rounded-xl text-xs font-extrabold border text-center transition flex flex-col items-center justify-center gap-1.5 ${quoteState.action === 'new' ? 'bg-purple-900/60 text-white border-purple-500' : 'bg-slate-950 text-slate-400 border-slate-800/80'}`}
                    >
                      <span>📦</span>
                      <span>{t.boxOption}</span>
                    </button>
                  </div>
                </div>

                {/* Input 1: Card Number (only if action is renew) */}
                {quoteState.action === 'renew' ? (
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-widest">{t.enterCard}</label>
                    <div className="relative">
                      <CreditCard className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-500" />
                      <input 
                        type="text" 
                        maxLength={10}
                        value={quoteState.smartcard}
                        onChange={(e) => setQuoteState(p => ({ ...p, smartcard: e.target.value.replace(/\D/g, '') }))}
                        placeholder={t.cardPlaceholder}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3.5 pl-10 pr-4 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-purple-600"
                        id="formInputSmartcard"
                      />
                    </div>
                    {quoteState.smartcard && quoteState.smartcard.length !== 10 && (
                      <p className="text-[10px] text-amber-500 flex items-center gap-1">
                        <AlertTriangle className="h-3 w-3" />
                        <span>{lang === 'en' ? "SmartCard must be exactly 10 digits." : "يجب أن يتكون رقم البطاقة من ١٠ أرقام صحيحة."}</span>
                      </p>
                    )}
                  </div>
                ) : (
                  /* Input Hardware Boxes choice (only if action is new box setup) */
                  <div className="space-y-3">
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-widest">{t.receiverBox}</label>
                    <div className="space-y-2">
                      
                      <label className={`p-4 rounded-xl border flex items-start gap-3 cursor-pointer transition ${quoteState.receiverHardware === 'vip_4k' ? 'bg-purple-950/40 border-purple-500' : 'bg-slate-950 border-slate-900'}`}>
                        <input 
                          type="radio" 
                          name="hardware" 
                          value="vip_4k"
                          checked={quoteState.receiverHardware === 'vip_4k'}
                          onChange={() => setQuoteState(p => ({ ...p, receiverHardware: 'vip_4k' }))}
                          className="mt-1 text-purple-600 focus:ring-purple-600"
                        />
                        <div className="text-xs">
                          <span className="block font-bold text-white">{t.hardwareVipTitle} (+$120)</span>
                          <span className="block text-slate-400 mt-1">{t.hardwareVipDesc}</span>
                        </div>
                      </label>

                      <label className={`p-4 rounded-xl border flex items-start gap-3 cursor-pointer transition ${quoteState.receiverHardware === 'standard' ? 'bg-purple-950/40 border-purple-500' : 'bg-slate-950 border-slate-900'}`}>
                        <input 
                          type="radio" 
                          name="hardware" 
                          value="standard"
                          checked={quoteState.receiverHardware === 'standard'}
                          onChange={() => setQuoteState(p => ({ ...p, receiverHardware: 'standard' }))}
                          className="mt-1 text-purple-600 focus:ring-purple-600"
                        />
                        <div className="text-xs">
                          <span className="block font-bold text-white">{t.hardwareStdTitle} (+$60)</span>
                          <span className="block text-slate-400 mt-1">{t.hardwareStdDesc}</span>
                        </div>
                      </label>

                    </div>
                  </div>
                )}

                {/* Input 2: Full Name */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-widest">{t.fullName}</label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-500" />
                    <input 
                      type="text" 
                      value={quoteState.fullName}
                      onChange={(e) => setQuoteState(p => ({ ...p, fullName: e.target.value }))}
                      placeholder={t.namePlaceholder}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3.5 pl-10 pr-4 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-purple-600"
                      id="formInputFullName"
                    />
                  </div>
                </div>

                {/* Input 3: WhatsApp Phone */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-widest">{t.phoneNum}</label>
                  <input 
                    type="tel" 
                    value={quoteState.phoneNumber}
                    onChange={(e) => setQuoteState(p => ({ ...p, phoneNumber: e.target.value }))}
                    placeholder={t.phonePlaceholder}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3.5 px-4 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-purple-600"
                    id="formInputPhone"
                  />
                  <p className="text-[10px] text-slate-500">
                    {lang === 'en' 
                      ? "Provide a valid Saudi mobile to receive signal verification updates instantly." 
                      : "أدخل رقم الجوال لضمان سرعة إرسال فني تركيب وجدولة طلبك لمدينة جدة."}
                  </p>
                </div>

                {/* Input 4: Jeddah Neighborhood drop tracker */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-widest">{t.jeddahDistrict}</label>
                  <div className="relative">
                    <select
                      value={quoteState.districtIndex}
                      onChange={(e) => setQuoteState(p => ({ ...p, districtIndex: parseInt(e.target.value) }))}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3.5 px-4 text-xs text-slate-200 focus:outline-none focus:border-purple-600 appearance-none cursor-pointer"
                      id="formInputDistrict"
                    >
                      {jeddahDistrictsList.map((dist, idx) => (
                        <option key={idx} value={idx}>
                          {lang === 'en' ? dist.en : dist.ar}
                        </option>
                      ))}
                    </select>
                    <div className="absolute inset-y-0 right-3.5 flex items-center pointer-events-none text-slate-500">
                      <ChevronDown className="h-4 w-4" />
                    </div>
                  </div>
                </div>

                {/* Estimate travel technical timing render details */}
                <div className={`p-4 rounded-xl ${getDistrictDeliveryStatus().style}`}>
                  <p className="text-xs font-black uppercase mb-1">{getDistrictDeliveryStatus().tag}</p>
                  <p className="text-xs leading-relaxed opacity-90">{getDistrictDeliveryStatus().text}</p>
                </div>

              </div>

              {/* LIVE QUOTE CALCULATOR & INVOICE PREVIEW */}
              <div className="lg:col-span-5 space-y-6">
                
                {/* Visual Real-Time Invoice Template */}
                <div className="bg-white text-slate-900 rounded-3xl p-6 shadow-2xl relative overflow-hidden font-mono border-t-[10px] border-purple-600">
                  <div className="absolute top-2 right-2 opacity-5 pointer-events-none">
                    <Tv className="h-36 w-36" />
                  </div>

                  <div className="text-center pb-4 border-b border-dashed border-slate-300 space-y-1">
                    <h3 className="text-sm font-black tracking-widest uppercase text-slate-800">{t.invoiceTitle}</h3>
                    <p className="text-[10px] text-purple-700 font-sans font-bold">{t.agentName}</p>
                    <p className="text-[9px] text-slate-500">{lang === 'en' ? "Licenced Satellite KSA Agent" : "موزع رسمي مرخص لشبكة بي إن"}</p>
                  </div>

                  <div className="py-4 space-y-2 text-[11px] border-b border-dashed border-slate-300">
                    <div className="flex justify-between">
                      <span className="text-slate-500">{t.invoiceNo}:</span>
                      <span className="font-bold text-slate-800">#BEIN-JD-{Math.floor(Math.random() * 90000 + 10000)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">{t.dateStamp}:</span>
                      <span className="font-bold text-slate-800">2026-06-20</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">{lang === 'en' ? "Customer Profile" : "صاحب الفاتورة"}:</span>
                      <span className="font-bold text-slate-800 text-right max-w-[180px] break-words">{quoteState.fullName || 'Guest client'}</span>
                    </div>
                    {quoteState.action === 'renew' && (
                      <div className="flex justify-between">
                        <span className="text-slate-500">SmartCard ID:</span>
                        <span className="font-bold text-purple-700">{quoteState.smartcard || t.sar}</span>
                      </div>
                    )}
                  </div>

                  {/* Calculations breakdown list */}
                  <div className="py-4 space-y-3 border-b border-dashed border-slate-300 text-[11px]">
                    <div className="flex justify-between">
                      <span>beIN Bundle Access:</span>
                      <span className="font-bold text-slate-900">
                        ${getPriceForSelected() - (quoteState.action === 'new' ? (quoteState.receiverHardware === 'vip_4k' ? 120 : 60) : 0)} USD
                      </span>
                    </div>
                    
                    {quoteState.action === 'new' && (
                      <div className="flex justify-between">
                        <span>Receiver Hardware Fee:</span>
                        <span className="font-bold text-slate-900">
                          +${quoteState.receiverHardware === 'vip_4k' ? '120' : '60'} USD
                        </span>
                      </div>
                    )}

                    <div className="flex justify-between text-slate-500 text-[10px]">
                      <span>{t.vatText}:</span>
                      <span>15% Included</span>
                    </div>
                  </div>

                  {/* Final block price */}
                  <div className="pt-4 pb-2 flex justify-between items-baseline">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-800">{t.totalPrice}:</span>
                    <div className="text-right">
                      <span className="text-2xl font-black text-purple-900">${getPriceForSelected()} USD</span>
                      <p className="text-[9px] text-slate-500">{lang === 'en' ? "Net Price" : "السعر الصافي"}</p>
                    </div>
                  </div>

                  {/* INSTANT PAYMENTS INTEGRATED QR SECTION */}
                  <div className="mt-2 mb-4 p-4 bg-slate-50 rounded-2xl border border-slate-200/80 font-sans">
                    <div className="flex items-center justify-between mb-3 text-left">
                      <div>
                        <span className="text-[10px] font-black text-purple-800 tracking-wider uppercase block">
                          {lang === 'en' ? "Instant Checkout QR (STC Pay / Apple Pay)" : "رمز السداد الفوري (أبل باي / STC Pay)"}
                        </span>
                        <span className="text-[9px] text-slate-500 block mt-0.5 font-normal">
                          {lang === 'en' ? "Scan directly with your phone camera or pay online" : "توجيه الكاميرا للمسح والتسديد المباشر من الجوال"}
                        </span>
                      </div>
                      <div className="flex gap-1 shrink-0">
                        <span className="text-[8px] font-extrabold tracking-tight text-white bg-slate-900 px-1.5 py-0.5 rounded shadow-sm"> Pay</span>
                        <span className="text-[8px] font-extrabold tracking-tight text-white bg-[#00cfb6] px-1.5 py-0.5 rounded shadow-sm">stc pay</span>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-4 bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                      <div className="p-1 border border-slate-200/60 rounded-xl bg-white relative group shrink-0">
                        <img 
                          src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&color=4d148c&data=${encodeURIComponent("https://www.paypal.me/mohammedameenk4442/" + getPriceForSelected())}`}
                          alt="Payment QR Code"
                          className="h-[100px] w-[100px] block rounded-md"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-purple-900/10 opacity-0 group-hover:opacity-100 transition duration-200 rounded-xl flex items-center justify-center">
                          <span className="text-[8px] font-black bg-purple-950 text-white px-2 py-1 rounded shadow-md uppercase tracking-wider">Open</span>
                        </div>
                      </div>

                      <div className="flex-1 text-center sm:text-left space-y-2 min-w-[120px]">
                        <div className="text-xs font-black text-slate-800">
                          {lang === 'en' ? "Invoice Total Due:" : "مستحق السداد الكلي:"}{" "}
                          <span className="text-purple-700 font-extrabold">${getPriceForSelected()} USD</span>
                        </div>
                        <p className="text-[9px] text-slate-500 leading-relaxed font-medium">
                          {lang === 'en' 
                            ? "This QR links directly to Mohammed Ameen's secure agent checkout desk for immediate plan assignment." 
                            : "هذا الرمز مخصص للمسح والدفع لطلبك الحالي. سيتم تنشيط الإشارة تلقائياً بعد الدفع."}
                        </p>
                        <a 
                          href={`https://www.paypal.me/mohammedameenk4442/${getPriceForSelected()}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1.5 text-[9px] font-black uppercase tracking-wider bg-purple-700 text-white rounded-lg hover:bg-purple-600 transition shadow-sm"
                        >
                          <span>{lang === 'en' ? "Open checkout link" : "رابط السداد السريع"}</span>
                          <span>↗</span>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Verification guidelines */}
                  <div className="mt-4 p-3 bg-purple-50 rounded-xl text-[10px] text-purple-950 font-sans leading-relaxed">
                    <p className="font-bold flex items-center gap-1 text-purple-800 mb-1">
                      <ShieldCheck className="h-4 w-4 shrink-0 text-purple-600" />
                      <span>{lang === 'en' ? "Fast Deployment Active" : "طريقة السداد والتفعيل المباشر"}</span>
                    </p>
                    <span>{t.paymentInstruct}</span>
                  </div>

                </div>

                {/* Direct Action Hub */}
                <div className="space-y-3">
                  <button
                    onClick={triggerWhatsAppRedirect}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-black text-sm py-4 px-6 rounded-2xl transition shadow-lg flex items-center justify-center gap-2"
                    id="submitOrderWhatsappBtn"
                  >
                    <Send className="h-4.5 w-4.5" />
                    <span>{t.sendWhatsApp}</span>
                  </button>

                  <button
                    onClick={() => {
                      window.print();
                      triggerAlert(lang === 'en' ? "Printing process initialized." : "جاري تحضير الفاتورة للطباعة...");
                    }}
                    className="w-full bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs py-3 rounded-xl transition flex items-center justify-center gap-2 border border-slate-700"
                  >
                    <Printer className="h-4 w-4" />
                    <span>{t.generateInvoice}</span>
                  </button>

                  <div className="p-4 bg-slate-900 rounded-2xl border border-slate-800 text-xs text-slate-400 space-y-1.5 leading-relaxed">
                    <p className="font-bold text-slate-200">ℹ️ {lang === 'en' ? "What Happens Next?" : "ما الذي سيحدث بعد نقر الزر؟"}</p>
                    <p>{lang === 'en' ? "1. Your quote details is generated in structured format for WhatsApp." : "١. سيفتح التطبيق حساب واتساب للوكيل محمد أمين مباشرة بجدة برسالة منسقة جاهزة."}</p>
                    <p>{lang === 'en' ? "2. The dealer verifies the order details and triggers payment transfer coordinates." : "٢. سيتحقق المندوب من رقم بطاقتك وتوفير رمز السداد الآمن لتنزيل إشارة فك التشفير."}</p>
                    <p>{lang === 'en' ? "3. The signal activation is transmitted safely on NaileSat or SohailSat." : "٣. يتم إرسال تحديث الإشارة مباشرة عبر القمر الاصطناعي وبدء المتعة الكروية."}</p>
                  </div>
                </div>

              </div>

            </div>

          </section>
        )}

        {/* CLIENT ONLINE SPACE & SUBSCRIPTION ARCHIVE */}
        {activeTab === 'dashboard' && (
          <section className="py-12 max-w-6xl mx-auto px-4" id="dashboard-section">
            
            <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-900/40 text-purple-300 font-mono text-[11px] font-bold tracking-wider uppercase rounded-full border border-purple-500/30">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>{lang === 'en' ? "Simulated beIN Web Billing Operator (WBO)" : "محاكي الفوترة الإلكترونية المعتمد بي إن WBO"}</span>
              </div>
              <h2 className="text-3xl font-extrabold text-white tracking-tight">{t.dashHeader}</h2>
              <p className="text-slate-400">{t.dashSub}</p>
              
              {/* Official Link Badge */}
              <div className="pt-2">
                <a 
                  href="https://www.bein.pro/wbo/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-purple-400 hover:text-purple-300 transition underline font-mono hover:scale-102"
                >
                  <span>🔗 {lang === 'en' ? "Open Official https://www.bein.pro/wbo/" : "فتح رابط الفحص الرسمي (https://www.bein.pro/wbo/)"}</span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
              
              {/* Left Column: Input Query Card block */}
              <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 space-y-6">
                <div>
                  <h3 className="text-base font-bold text-slate-200">{lang === 'en' ? "SmartCard Diagnostics Desk" : "لوحة تشخيص وتدقيق البطاقة"}</h3>
                  <p className="text-xs text-slate-400 mt-1">{lang === 'en' ? "Verify remaining days or check bundle status on active beIN decoders." : "استعلم عن وضع إشارة الاستيراد وقيمة التجديد المتبقية بدقة."}</p>
                </div>

                <form onSubmit={handleQueryCardDB} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-widest mb-1.5">{lang === 'en' ? "10-Digit decoder Card ID" : "رقم البطاقة الذكية (١٠ أرقام)"}</label>
                    <input 
                      type="text" 
                      maxLength={10}
                      value={searchQueryCard}
                      onChange={(e) => setSearchQueryCard(e.target.value.replace(/\D/g, ''))}
                      placeholder="e.g. 1053276376"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-xs font-mono text-slate-200 focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-purple-700 hover:bg-purple-600 text-white font-bold text-xs py-3 rounded-xl transition flex items-center justify-center gap-1.5"
                  >
                    <Search className="h-4 w-4" />
                    <span>{t.queryBtn}</span>
                  </button>
                </form>

                <div className="pt-2 border-t border-slate-800/80">
                  <span className="block text-xs text-slate-400 mb-2">{lang === 'en' ? "Quick Simulation Preloads" : "سرعة التنزيل والتحميل"}</span>
                  <button 
                    onClick={loadDemoCard}
                    className="w-full bg-slate-950 hover:bg-slate-900 text-[11px] text-amber-300 font-bold py-2.5 px-3 rounded-xl border border-slate-800 flex items-center justify-center gap-1.5"
                  >
                    🚀 {t.loadSample}
                  </button>
                </div>
              </div>

              {/* Middle & Right Column: Query Details Display Screen */}
              <div className="lg:col-span-2 space-y-6">
                {activeSearchedCard ? (
                  <div className="bg-slate-900 rounded-3xl border border-slate-800 p-6 md:p-8 space-y-6">
                    
                    {/* Header profile info */}
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-slate-800">
                      <div>
                        <span className="text-[10px] uppercase font-bold text-purple-400 tracking-wider">SMARTCARD ID #{activeSearchedCard.smartcard}</span>
                        <h4 className="text-xl font-bold text-white mt-1">{activeSearchedCard.fullName}</h4>
                        <p className="text-xs text-slate-400 mt-1">📍 Local Area: {activeSearchedCard.district || "Jeddah Area"}</p>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className={`inline-flex px-3 py-1 rounded-full text-xs font-extrabold ${activeSearchedCard.activeStatus ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/30' : 'bg-red-950 text-red-400 border border-red-500/30'}`}>
                          {activeSearchedCard.activeStatus ? t.cardStatusActive : t.cardStatusExpired}
                        </span>
                      </div>
                    </div>

                    {/* Numeric Diagnostics Cards Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      
                      <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800/80 text-center">
                        <span className="text-xs text-slate-400 block">{t.currentPackage}</span>
                        <span className="text-lg font-black text-white block mt-1.5 uppercase tracking-wide">{activeSearchedCard.packageName}</span>
                      </div>

                      <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800/80 text-center">
                        <span className="text-xs text-slate-400 block">{t.remainingDays}</span>
                        <div className="flex items-center justify-center gap-1 mt-1.5">
                          <span className="text-2xl font-black text-amber-300">{activeSearchedCard.daysRemaining}</span>
                          <span className="text-[10px] text-slate-500">{lang === 'en' ? "Days" : "يوم"}</span>
                        </div>
                      </div>

                      <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800/80 text-center">
                        <span className="text-xs text-slate-400 block">{t.nextBilling}</span>
                        <span className="text-xs font-mono font-bold text-purple-300 block mt-2.5">{activeSearchedCard.expiryDate}</span>
                      </div>

                    </div>

                    {/* Interactive days tracker visual gauge */}
                    {activeSearchedCard.activeStatus && (
                      <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2">
                        <div className="flex justify-between text-xs">
                          <span className="text-slate-400">{lang === 'en' ? "Subscription Status Scale" : "مقياس استبقاء الاشتراك الحالي"}</span>
                          <span className="text-emerald-400 font-extrabold">{activeSearchedCard.daysRemaining} {lang === 'en' ? "Days to Expiry" : "يوم متبقي"}</span>
                        </div>
                        <div className="bg-slate-800 h-2 rounded-full overflow-hidden">
                          <div 
                            className="bg-gradient-to-r from-purple-600 to-emerald-500 h-full transition-all duration-1000" 
                            style={{ width: `${Math.min(100, (activeSearchedCard.daysRemaining / 365) * 100)}%` }}
                          ></div>
                        </div>
                        <p className="text-[10px] text-slate-500">
                          {lang === 'en' 
                            ? "Auto-renewal triggers are silent. Contact support to schedule annual rollover safely." 
                            : "عمليات الفحص وتجديد الإشارة مؤمنة بالكامل على خادم بي إن."}
                        </p>
                      </div>
                    )}

                    {/* Operational controls */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      <button
                        onClick={() => handleDashboardDirectRenew(activeSearchedCard)}
                        className="bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs py-3 px-5 rounded-xl transition"
                      >
                        ⚡ {t.quickActionRenew}
                      </button>
                      <button
                        onClick={handleSendSatellitePulse}
                        className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs py-3 px-5 rounded-xl transition"
                      >
                        📡 {t.reSignal}
                      </button>
                    </div>

                  </div>
                ) : (
                  <div className="bg-slate-900 rounded-3xl border border-slate-800 p-8 text-center space-y-4">
                    <div className="w-16 h-16 bg-slate-950 rounded-full flex items-center justify-center mx-auto text-3xl">🗂️</div>
                    <div className="space-y-1">
                      <h4 className="text-base font-bold text-slate-300">{lang === 'en' ? "No Query Active" : "لا يوجد استعلام نشط حالياً"}</h4>
                      <p className="text-xs text-slate-400 max-w-sm mx-auto">{t.noCardFound}</p>
                    </div>
                    <button 
                      onClick={loadDemoCard}
                      className="bg-purple-950/60 hover:bg-purple-900 border border-purple-500/30 text-purple-300 text-xs font-bold py-2.5 px-4 rounded-xl inline-flex items-center gap-1.5"
                    >
                      <span>⚡ {lang === 'en' ? "Load beIN Active Demo Profile" : "تحميل الملف التجريبي المعتمد"}</span>
                    </button>
                  </div>
                )}
              </div>

            </div>

          </section>
        )}

        {/* TV MATCH GUIDE & CHANNELS TRACKER */}
        {activeTab === 'guide' && (
          <section className="py-12 max-w-6xl mx-auto px-4" id="guide-section">
            
            <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
              <h2 className="text-3xl font-extrabold text-white tracking-tight">{t.guideTitle}</h2>
              <p className="text-slate-400">{t.guideSub}</p>
            </div>

            {/* List of high stakes premium matches */}
            <div className="space-y-4 max-w-4xl mx-auto">
              {seedMatchesList.map((match) => (
                <div 
                  key={match.id} 
                  className="bg-slate-900 rounded-2xl border border-slate-800 p-5 flex flex-col md:flex-row justify-between items-center gap-4 transition hover:border-slate-700"
                >
                  
                  {/* Left: League tag & Time */}
                  <div className="text-center md:text-left space-y-1 sm:min-w-[170px]">
                    <span className="inline-block px-2.5 py-0.5 text-[10px] font-extrabold bg-purple-950 text-purple-300 border border-purple-500/20 rounded">
                      {match.league}
                    </span>
                    <p className="text-xs text-slate-400 font-bold mt-1">🕒 {match.time}</p>
                    <p className="text-[10px] text-slate-500 font-mono italic">{t.kickoff}</p>
                  </div>

                  {/* Middle: Versus team block */}
                  <div className="flex items-center justify-center gap-4 py-2">
                    <div className="text-right">
                      <span className="text-xs font-extrabold text-white block">{match.homeTeam}</span>
                      <span className="text-xl block">{match.homeFlag}</span>
                    </div>
                    
                    <div className="bg-slate-950 px-3 py-1 rounded-lg text-xs font-mono font-black text-amber-400 border border-slate-800">
                      {match.isLive ? `${match.progress} (1 - 0)` : "VS"}
                    </div>

                    <div className="text-left">
                      <span className="text-xs font-extrabold text-slate-200 block">{match.awayTeam}</span>
                      <span className="text-xl block">{match.awayFlag}</span>
                    </div>
                  </div>

                  {/* Right: Channel guidance & Alerts */}
                  <div className="text-center md:text-right space-y-2 min-w-[200px]">
                    <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800/80">
                      <p className="text-[10px] text-slate-400 block tracking-widest">{lang === 'en' ? "CHANNELS TUNE ID" : "ترددات القنوات الناقلة"}</p>
                      <span className="text-xs font-extrabold text-amber-300 block mt-0.5">{match.channel}</span>
                      <p className="text-[9px] text-slate-500 mt-1">{lang === 'en' ? "Commentary" : "بصوت المعلق"}: {match.commentator}</p>
                    </div>

                    <button 
                      onClick={() => {
                        triggerAlert(t.alarmSet);
                      }}
                      className="w-full bg-slate-850 hover:bg-slate-800 text-slate-350 text-[11px] font-bold py-1.5 px-3 rounded-lg border border-slate-800/80 transition flex items-center justify-center gap-1"
                    >
                      🔔 {t.setAlarm}
                    </button>
                  </div>

                </div>
              ))}
            </div>

            {/* TV Listings helpful support notice */}
            <div className="mt-12 p-6 bg-slate-900 rounded-2xl max-w-4xl mx-auto border border-slate-800/80 text-center space-y-3">
              <span className="text-2xl">📡</span>
              <h4 className="text-base font-bold text-slate-200">{lang === 'en' ? "Are you experiencing signal interference or black screens?" : "هل تواجه رمز خطأ الشاشة السوداء أو التشويش؟"}</h4>
              <p className="text-xs text-slate-400 max-w-xl mx-auto">
                {lang === 'en' 
                  ? "Make sure your decoder smartcard is pushed deep inside the reader slot. Ensure your LNB frequency is set to standard 9750/10600 on Sohail Sat." 
                  : "تأكد من إدخال ركن البطاقة بنفسجية اللون بشكل صحيح لأسفل داخل المعالج وسنرسل لك فني لزيارة بيتك وضبط مستويات طبق الإشارة."}
              </p>
              <div className="pt-2">
                <a 
                  href="https://wa.me/966532763761" 
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-2 px-4 rounded-xl transition inline-flex items-center gap-1.5"
                >
                  💬 {lang === 'en' ? "Connect Live Technical Support" : "التواصل المباشر مع فني كود الإشارة"}
                </a>
              </div>
            </div>

          </section>
        )}

        {/* FAQ & HELP CENTER */}
        {activeTab === 'faqs' && (
          <section className="py-12 max-w-4xl mx-auto px-4" id="faqs-section">
            
            <div className="text-center mb-10 space-y-3">
              <h2 className="text-3xl font-extrabold text-white tracking-tight">{t.faqTitle}</h2>
              <p className="text-slate-400">{t.faqSub}</p>
            </div>

            <div className="space-y-4">
              
              <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-2">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <HelpCircle className="h-4.5 w-4.5 text-purple-400 shrink-0" />
                  <span>{t.faqQ1}</span>
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed pl-6">
                  {t.faqA1}
                </p>
              </div>

              <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-2">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <HelpCircle className="h-4.5 w-4.5 text-purple-400 shrink-0" />
                  <span>{t.faqQ2}</span>
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed pl-6">
                  {t.faqA2}
                </p>
              </div>

              <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-2">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <HelpCircle className="h-4.5 w-4.5 text-purple-400 shrink-0" />
                  <span>{t.faqQ3}</span>
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed pl-6">
                  {t.faqA3}
                </p>
              </div>

              <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-2">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <HelpCircle className="h-4.5 w-4.5 text-purple-400 shrink-0" />
                  <span>{t.faqQ4}</span>
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed pl-6">
                  {t.faqA4}
                </p>
              </div>

            </div>

            {/* Professional beIN Corporate Signature & Digital Business Card */}
            <div className="mt-12 bg-black rounded-3xl border border-purple-500/20 shadow-2xl relative overflow-hidden font-sans text-left">
              {/* Premium Glow line at the top */}
              <div className="h-1 bg-gradient-to-r from-purple-800 via-pink-500 to-purple-800"></div>
              
              <div className="p-6 md:p-8 space-y-6">
                
                {/* Brand Header Line & Logo Badge */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-purple-950/40 pb-5">
                  {/* Detailed pixel-perfect white-box beIN Logo */}
                  <div className="bg-white px-5 py-2.5 rounded-lg shadow-md border border-slate-200 shrink-0 flex items-center justify-center">
                    <svg viewBox="0 0 160 55" className="h-[28px] text-[#5C2D91]" fill="none" stroke="currentColor" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round">
                      {/* b */}
                      <path d="M22,8 L22,48 C22,48 27,51 34,51 C43,51 49,44 49,34 C49,24 43,18 34,18 C28,18 22,22 22,22" />
                      {/* e */}
                      <path d="M78,34 L54,34 C54,23 61,17 70,17 C79,17 84,23 84,33 C84,43 78,49 69,49 C60,49 54,43 54,34" />
                      {/* i-dot */}
                      <circle cx="102" cy="11" r="4.5" fill="currentColor" stroke="none" />
                      {/* i-stem */}
                      <path d="M102,24 L102,48" />
                      {/* n-arch */}
                      <path d="M102,32 C108,21 123,21 123,34 L123,48" />
                    </svg>
                  </div>
                  <div className="text-right sm:text-right text-[10px] text-purple-400 font-mono tracking-widest uppercase">
                    {lang === 'en' ? "OFFICIAL REPRESENTATIVE DESK" : "مكتب الممثل المعتمد بجدة"}
                  </div>
                </div>

                {/* Identity Credits */}
                <div>
                  <h3 className="text-xl md:text-2xl font-black text-purple-400 tracking-wide uppercase leading-none">
                    MOHAMMED AMEEN KADIYARAKAM
                  </h3>
                  <p className="text-xs text-slate-300 mt-2 font-medium tracking-wide">
                    Specialist Sales & Marketing - Saudi Arabia - Jeddah
                  </p>
                </div>

                {/* Visual Phone / Contact Rail with sharp custom look */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  
                  {/* Phone 1 */}
                  <a 
                    href="https://wa.me/966532763761"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-purple-950/25 hover:bg-purple-900/35 border border-purple-500/10 hover:border-purple-500/20 transition group cursor-pointer"
                  >
                    <div className="h-10 w-10 text-white bg-purple-600/20 border border-purple-500 flex items-center justify-center rounded-xl shrink-0 group-hover:scale-105 transition">
                      <Phone className="h-5 w-5 text-purple-300" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-white block group-hover:text-purple-300 transition">+966 53 276 3761</span>
                      <span className="text-[10px] text-emerald-400 font-bold block mt-0.5">beIN SPORTS Jeddah • WhatsApp</span>
                    </div>
                  </a>

                  {/* Phone 2 */}
                  <a 
                    href="tel:+966546755360"
                    className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-purple-950/25 hover:bg-purple-900/35 border border-purple-500/10 hover:border-purple-500/20 transition group cursor-pointer"
                  >
                    <div className="h-10 w-10 text-white bg-purple-600/20 border border-purple-500 flex items-center justify-center rounded-xl shrink-0 group-hover:scale-105 transition">
                      <Monitor className="h-5 w-5 text-purple-300" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-white block group-hover:text-purple-300 transition">+966 54 675 5360</span>
                      <span className="text-[10px] text-slate-400 font-bold block mt-0.5">{lang === 'en' ? "Secondary Sales Hotline" : "الخط الساخن للمبيعات والتوريد"}</span>
                    </div>
                  </a>

                </div>

                {/* Core Values Banner section matched from physical image */}
                <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-950 via-purple-950/40 to-slate-950 border border-purple-500/10 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
                  <div className="space-y-1">
                    <span className="text-[10px] font-black tracking-widest text-[#00cfb6] uppercase block">OUR CORE VALUES</span>
                    <span className="text-[11px] text-slate-300 font-medium block">
                      Inspiration • Innovation • Collaboration • Storytelling • Inclusivity
                    </span>
                  </div>
                  {/* Subtle beIN awards label representation */}
                  <div className="px-3 py-1.5 rounded bg-purple-950/60 border border-purple-500/20 text-[9px] font-black text-amber-400 uppercase tracking-widest shrink-0 shrink-0">
                    🏆 2024 INTERNATIONAL CHOICE
                  </div>
                </div>

                {/* Official Website Link */}
                <div className="text-center sm:text-left">
                  <a 
                    href="https://www.beinmediagroup.com" 
                    target="_blank" 
                    rel="noreferrer"
                    className="text-xs text-purple-400 hover:text-purple-300 font-bold underline transition"
                  >
                    www.beinmediagroup.com
                  </a>
                </div>

                {/* Fine print official email signature legal disclaimer */}
                <div className="mt-4 pt-4 border-t border-purple-950/30 text-[9px] text-slate-500 space-y-2 leading-relaxed">
                  <p>
                    {lang === 'en' 
                      ? "This communication is intended only for the use of the individual or entity named above and may contain information that is confidential and privileged. If you are not the intended recipient, please note that any dissemination, distribution, or copying of this message or card is strictly prohibited. Opinions, conclusions, and other information in this message that do not relate to the official business of our firm shall be understood as neither given nor endorsed by it."
                      : "هذه المراسلة مخصصة فقط لاستخدام الفرد أو الجهة المذكورة أعلاه وقد تحتوي على معلومات سرية ومحمية قانوناً. إذا لم تكن المستقبل المقصود، يرجى العلم بأن أي نشر أو توزيع أو نسخ لهذه البطاقة أو الرسالة محظور تماماً. الآراء والنتائج والمعلومات الأخرى التي لا تتعلق بالعمل الرسمي لشركتنا تُفهم على أنها غير صادرة ولا معتمدة منها."}
                  </p>
                  
                  {/* Environment Conscious Eco Stamp */}
                  <p className="flex items-center gap-1.5 text-emerald-500/90 font-bold pt-1">
                    <span>🌳</span>
                    <span>{lang === 'en' ? "Please consider environment before printing this digital card." : "يرجى مراعاة البيئة والتقليل من استهلاك الورق قبل طباعة هذه البطاقة."}</span>
                  </p>
                </div>

              </div>
            </div>

          </section>
        )}

      </main>

      {/* FOOTER */}
      <footer className="bg-slate-950 border-t border-purple-950 text-slate-400 text-xs py-10 px-4 mt-auto">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-xl font-black text-white">beIN SPORTS <span className="text-purple-500">Jeddah</span></span>
            </div>
            <p className="text-slate-500 leading-relaxed">
              {lang === 'en' 
                ? "Authorized localized distributor desk managed for quick smartcard reactivation, dish setup, and legal satellite decoder compliance in Saudi Arabia." 
                : "بوابة غير رسمية لتسهيل خدمات تجديد الاشتراك الفوري والاستعلام لعملاء مدينة جدة تحت إدارة وإشراف فني معتمد."}
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">{lang === 'en' ? "Authorized Services" : "نطاق الخدمات بجدة"}</h4>
            <ul className="space-y-1.5 text-slate-500">
              <li>• {lang === 'en' ? "Sports Card Fast Renewal" : "تجديد بطاقات بي إن الرياضية الفورية"}</li>
              <li>• {lang === 'en' ? "beIN TV VIP 4K Box setup" : "تركيب أجهزة beIN TV VIP 4K المتقدمة"}</li>
              <li>• {lang === 'en' ? "Home Alignment & LNB adjustments" : "صيانة الأطباق اللاسلكية وضبط إشارة التردد"}</li>
              <li>• {lang === 'en' ? "beIN CONNECT streaming configuration" : "تعديل إعدادات المشاهدة الذكية جوال"}</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">{lang === 'en' ? "Direct Contact Desk" : "مكتب الاتصال المباشر بجدة"}</h4>
            <p className="text-slate-500">{lang === 'en' ? "Address: Jeddah, Kingdom of Saudi Arabia" : "الموقع: جدة، المملكة العربية السعودية"}</p>
            <p className="font-semibold text-slate-300">📞 {lang === 'en' ? "Phone:" : "الهاتف الساخن:"} <a href="tel:+966532763761" className="hover:underline hover:text-white">+966 53 276 3761</a></p>
            <p className="font-semibold text-slate-300">💬 {lang === 'en' ? "WhatsApp Service:" : "ساعات تنشيط واتساب:"} <a href="https://wa.me/966532763761" className="hover:underline text-emerald-400">0532763761</a></p>
          </div>

        </div>

        <div className="max-w-7xl mx-auto border-t border-slate-900 mt-8 pt-6 flex flex-col sm:flex-row justify-between items-center text-slate-600 text-center sm:text-left gap-4">
          <p>© 2026 beIN JEDDAH Agent Services Portal. All rights reserved. This utility serves as a secure gateway for direct dealer routing.</p>
          <div className="flex gap-4">
            <button onClick={() => setLang('en')} className={`hover:text-slate-300 ${lang === 'en' ? 'text-purple-400 font-bold' : ''}`}>English</button>
            <button onClick={() => setLang('ar')} className={`hover:text-slate-300 ${lang === 'ar' ? 'text-purple-400 font-bold' : ''}`}>العربية</button>
          </div>
        </div>
      </footer>

      {/* JEDDAH SUPPORT CHAT FLOATING ACTION BUTTON */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 font-sans leading-none">
        {/* CHAT WINDOW BOX */}
        {isChatOpen && (
          <div className="w-[360px] sm:w-[400px] max-w-[calc(100vw-2rem)] h-[560px] bg-slate-950 border border-purple-500/30 rounded-3xl shadow-2xl flex flex-col overflow-hidden transition-all duration-300">
            {/* Header */}
            <div className="bg-gradient-to-r from-slate-900 via-purple-950 to-slate-900 p-4 border-b border-purple-500/20 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="h-10 w-10 rounded-full bg-purple-600/30 border border-purple-500 flex items-center justify-center text-purple-300">
                    <Bot className="h-5 w-5" />
                  </div>
                  <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-emerald-500 border-2 border-slate-950 animate-pulse"></span>
                </div>
                <div className="text-left">
                  <h4 className="text-xs font-black text-white tracking-wide uppercase flex items-center gap-1.5">
                    <span>{lang === 'en' ? "beIN Jeddah AI Agent" : "مساعد بي إن الذكي بجدة"}</span>
                    <Sparkles className="h-3 w-3 text-purple-400" />
                  </h4>
                  <p className="text-[10px] text-emerald-400 font-medium">
                    {lang === 'en' ? "Dispatch & Support Desk • Online" : "مكتب التنشيط والدعم • متصل"}
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setIsChatOpen(false)}
                className="text-slate-400 hover:text-white p-1 rounded-xl bg-slate-900/50 border border-slate-800 transition cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 text-left bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-950/20 via-slate-950 to-slate-950">
              {chatMessages.map((msg, idx) => (
                <div 
                  key={idx} 
                  className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <span className="text-[9px] text-slate-500 mb-1 px-1 font-mono">
                    {msg.role === 'user' 
                      ? (lang === 'en' ? "Your Request" : "طلبك") 
                      : (lang === 'en' ? "Jeddah Support Assistant" : "مساعد دعم جدة")}
                  </span>
                  <div 
                    className={`rounded-2xl px-4 py-2.5 text-xs ${
                      msg.role === 'user' 
                        ? 'bg-purple-600 text-white rounded-tr-none shadow-lg shadow-purple-600/10' 
                        : 'bg-slate-900/90 text-slate-200 rounded-tl-none border border-slate-800/80 shadow-md'
                    }`}
                  >
                    {msg.role === 'user' ? (
                      <p className="whitespace-pre-line leading-relaxed">{msg.content}</p>
                    ) : (
                      <div className="space-y-1">
                        {msg.content.split('\n').map((line, lIdx) => {
                          const isListItem = line.trim().startsWith('* ') || line.trim().startsWith('- ');
                          const lineContent = isListItem ? line.trim().substring(2) : line;

                          const parts = lineContent.split(/(\*\*.*?\*\*)/g);
                          const parsed = parts.map((part, pIdx) => {
                            if (part.startsWith('**') && part.endsWith('**')) {
                              return <strong key={pIdx} className="font-extrabold text-purple-300">{part.slice(2, -2)}</strong>;
                            }
                            return part;
                          });

                          if (isListItem) {
                            return (
                              <div key={lIdx} className="flex gap-2 items-start ml-2 my-1.5 text-slate-300 leading-relaxed">
                                <span className="text-purple-400 mt-1">•</span>
                                <span className="flex-1">{parsed}</span>
                              </div>
                            );
                          }
                          return (
                            <p key={lIdx} className="leading-relaxed text-slate-300 my-1">
                              {parsed}
                            </p>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {/* Typing Indicator */}
              {isTypingChat && (
                <div className="flex flex-col items-start">
                  <span className="text-[9px] text-slate-500 mb-1 px-1 font-mono">
                    {lang === 'en' ? "Jeddah Support Assistant" : "مساعد دعم جدة"}
                  </span>
                  <div className="bg-slate-900/90 rounded-2xl rounded-tl-none border border-slate-800/80 px-4 py-3 flex items-center gap-1.5 shadow-md">
                    <span className="h-2 w-2 rounded-full bg-purple-500 animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="h-2 w-2 rounded-full bg-purple-500 animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="h-2 w-2 rounded-full bg-purple-500 animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Actions Suggestions Area */}
            <div className="p-2 border-t border-slate-900 bg-slate-950 flex flex-wrap gap-1.5 justify-center">
              {[
                { 
                  en: "Card Error 14 Fix?", 
                  ar: "حل مشكلة بطاقة 14؟", 
                  promptEn: "What is Card Error 14 and how can I resolve it with my active Jeddah setup?",
                  promptAr: "ما هو عطل بطاقة 14 وكيف يمكنني إصلاحه في جهازي بجدة؟"
                },
                { 
                  en: "VIP 4K Box Fees", 
                  ar: "سعر جهاز بي إن 4K", 
                  promptEn: "Tell me about the beIN TV VIP 4K Media Box costs and home delivery setup in Jeddah.",
                  promptAr: "أريد معرفة عروض وسعر ريسيفر بي إن 4K (VIP 4K) والتوصيل بجدة."
                },
                { 
                  en: "Send technician", 
                  ar: "طلب صيانة فني بجدة", 
                  promptEn: "How do I book an authorized beIN satellite alignment installer to fix my dish signals in Jeddah?",
                  promptAr: "كيف يمكنني حجز فني صيانة وبرمجة إشارة معتمد لإرسال طبق قمر صناعي في جدة؟"
                },
                { 
                  en: "Renewal Prices", 
                  ar: "باقات التجديد", 
                  promptEn: "What are the local 3, 6 and 12 months renew options for Together, Premium and Ultimate packages?",
                  promptAr: "ما هي تكلفة وكود تجديد باقات Together وباقة Premium وباقة Ultimate لـ 3, 6 و 12 شهر؟"
                }
              ].map((act, aIdx) => (
                <button
                  key={aIdx}
                  type="button"
                  onClick={() => {
                    setChatInput(lang === 'en' ? act.promptEn : act.promptAr);
                  }}
                  className="text-[10px] font-semibold text-purple-300 hover:text-white bg-purple-950/40 hover:bg-purple-900/50 border border-purple-500/20 hover:border-purple-500/40 px-2 py-1 rounded-xl transition cursor-pointer"
                >
                  {lang === 'en' ? act.en : act.ar}
                </button>
              ))}
            </div>

            {/* Chat Input form */}
            <form onSubmit={handleSendChatMessage} className="p-3 bg-slate-900 border-t border-slate-800 flex items-center gap-2">
              <input 
                type="text" 
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder={lang === 'en' ? "Type support question..." : "اكتب استفسارك هنا للفني والدعم..."}
                className="flex-1 bg-slate-950 text-xs text-white border border-slate-800 rounded-xl px-3 py-2.5 focus:outline-none focus:border-purple-500 transition text-left"
                dir={lang === 'ar' ? 'rtl' : 'ltr'}
              />
              <button 
                type="submit" 
                disabled={!chatInput.trim() || isTypingChat}
                className="p-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white disabled:bg-slate-800 disabled:text-slate-600 transition flex items-center justify-center shrink-0 cursor-pointer"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>

            {/* Escape Hatch Human transfer panel */}
            <div className="bg-slate-950 px-3 py-2 border-t border-slate-900 flex justify-between items-center text-[10px] text-slate-400">
              <span>{lang === 'en' ? "Need manual support?" : "تفضّل التواصل البشري؟"}</span>
              <div className="flex gap-2">
                <a 
                  href="https://wa.me/966532763761?text=Hi%20Mohammed,%20I%20am%20from%20beIN%20Jeddah%20App.%20I%20need%20human%20representative%20support%20for%20my%20subscription." 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center gap-1 text-emerald-400 hover:text-emerald-300 font-bold"
                >
                  <Send className="h-3 w-3" />
                  <span>WhatsApp</span>
                </a>
                <span className="text-slate-700">|</span>
                <a 
                  href="tel:+966532763761" 
                  className="flex items-center gap-1 text-purple-400 hover:text-purple-300 font-bold"
                >
                  <Phone className="h-3 w-3" />
                  <span>{lang === 'en' ? "Call Desk" : "اتصال"}</span>
                </a>
              </div>
            </div>
          </div>
        )}

        {/* FLOATING ACTION BUTTON TRIGGER */}
        <button
          onClick={() => setIsChatOpen(!isChatOpen)}
          className={`h-14 w-14 rounded-full bg-gradient-to-r from-purple-600 to-purple-800 hover:from-purple-500 hover:to-purple-700 text-white shadow-2xl flex items-center justify-center transition-all duration-300 select-none relative group border border-purple-400/30 cursor-pointer ${
            isChatOpen ? 'rotate-90 scale-95' : 'hover:scale-110 active:scale-95'
          }`}
          id="jeddah-support-chat-fab"
          title={lang === 'en' ? "Live Jeddah AI Support Desk" : "الدعم الفوري لمكتب جدة"}
        >
          {isChatOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <div className="relative">
              <MessageSquare className="h-6 w-6" />
              <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-emerald-400 border-2 border-purple-700 animate-ping"></span>
              <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-emerald-400 border-2 border-purple-700"></span>
            </div>
          )}
          
          {/* Subtle pop tooltip */}
          {!isChatOpen && (
            <span className="absolute right-16 bg-slate-900 border border-slate-800 text-[10px] font-bold text-slate-200 py-1.5 px-3 rounded-xl whitespace-nowrap shadow-xl opacity-0 group-hover:opacity-100 transition duration-300 pointer-events-none">
              💬 {lang === 'en' ? "Chat with Jeddah Support" : "تحدث مع دعم جدة فورا"}
            </span>
          )}
        </button>
      </div>

    </div>
  );
}
