'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

export type Language = 'ar' | 'en' | 'de'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

// Translations object
const translations = {
  ar: {
    // Navigation
    home: 'الرئيسية',
    portfolio: 'المعرض',
    about: 'من نحن',
    marketplace: 'متجر صوفيا شات',
    
    // Language names
    arabic: 'العربية',
    english: 'English',
    german: 'Deutsch',
    chooseLanguage: 'اختر اللغة',
    
    // Hero section
    heroTitle: 'تيكساسوفت',
    heroSubtitle: 'اتصل بالعالم من أي مكان',
    heroDescription: 'تيكساسوفت تربط الناس من مختلف الثقافات والبلدان. تطبيقاتنا تجمع العرب والأوروبيين في منصة واحدة للتواصل والتفاعل.',
    getStarted: 'استعرض أعمالنا',
    learnMore: 'متجر صوفيا شات',
    globalConnection: 'تواصل عالمي بلا حدود',
    
    // Features
    featuresTitle: 'لماذا تختارنا',
    featuresSubtitle: 'نقدم لك أفضل تجربة تواصل مع ميزات فريدة ومبتكرة',
    ourFeatures: 'مميزاتنا',
    globalComm: 'تواصل عالمي',
    globalCommDesc: 'تواصل مع أشخاص من 150+ دولة حول العالم',
    diverseComm: 'مجتمعات متنوعة',
    diverseCommDesc: 'انضم لمجتمعات عربية وأوروبية متفاعلة',
    instantChat: 'محادثات فورية',
    instantChatDesc: 'دردشة صوتية ونصية بجودة عالية',
    readyApps: 'تطبيقات جاهزة',
    readyAppsDesc: 'حلول متكاملة جاهزة للاستخدام الفوري',
    
    // Stats
    statsTitle: 'أرقام تتحدث',
    statsSubtitle: 'نفخر بثقة ملايين المستخدمين حول العالم',
    ourAchievements: 'إنجازاتنا',
    activeUsers: 'مستخدم نشط',
    countries: 'دولة',
    dailyMessages: 'رسالة يومياً',
    userSatisfaction: 'رضا المستخدمين',
    
    // About
    aboutTitle: 'عن تيكساسوفت',
    aboutDescription: 'نحن شركة متخصصة في تقديم حلول رقمية مبتكرة تجمع بين التكنولوجيا المتطورة والتواصل الإنساني الدافئ.',
    ourStory: 'قصتنا',
    ourMission: 'رسالتنا',
    missionText: 'في تيكساسوفت، نؤمن بأن التكنولوجيا يجب أن تقرب الناس من بعضهم. نقدم تطبيقات جاهزة مصممة بعناية لتعزيز التواصل وبناء مجتمعات رقمية دافئة.',
    missionText2: 'منتجنا الرائد، صوفيا شات، يجسد رؤيتنا في دمج التكنولوجيا المتطورة مع تجربة مستخدم إنسانية ومريحة. نحن لا نبني برامج فحسب، بل نصنع جسوراً للتواصل.',
    yearsExperience: 'سنوات خبرة',
    apps: 'تطبيقات',
    teamMembers: 'فريق العمل',
    support: 'دعم فني',
    ourValues: 'قيمنا',
    focusedApproach: 'نهج مركز',
    focusedApproachDesc: 'حلول جاهزة ومدروسة بعناية لتلبية احتياجاتك',
    humanFirst: 'الإنسان أولاً',
    humanFirstDesc: 'تصميم يراعي احتياجات المستخدم ويضعه في المقدمة',
    innovation: 'الابتكار',
    innovationDesc: 'تقنيات حديثة ومتطورة في كل منتج نقدمه',
    quality: 'الجودة',
    qualityDesc: 'تجربة مستخدم استثنائية بأعلى معايير الجودة',
    security: 'الأمان',
    securityDesc: 'حماية بياناتك وخصوصيتك هي أولويتنا القصوى',
    evolution: 'التطور',
    evolutionDesc: 'تحديثات مستمرة وميزات جديدة لتجربة أفضل',
    readyToExplore: 'مستعد للاستكشاف؟',
    exploreText: 'اكتشف مجموعة تطبيقاتنا المبتكرة وعزز تجربتك مع صوفيا شات من خلال عروض متجرنا الحصرية.',
    viewPortfolio: 'استعرض أعمالنا',
    visitStore: 'زيارة المتجر',
    
    // Portfolio
    portfolioTitle: 'معرض أعمالنا',
    portfolioSubtitle: 'نظرة سريعة على تطبيقاتنا المبتكرة',
    ourApps: 'تطبيقاتنا',
    viewAllApps: 'عرض جميع التطبيقات',
    available: 'متاح',
    comingSoon: 'قريباً',
    downloadApp: 'تحميل التطبيق',
    buyApp: 'شراء',
    viewDetails: 'التفاصيل',
    chooseOS: 'اختر نظام التشغيل',
    
    // Footer
    footerDescription: 'شركة متخصصة في الحلول الرقمية المبتكرة التي تجمع بين التكنولوجيا والتواصل الإنساني.',
    footerRights: 'جميع الحقوق محفوظة',
    quickLinks: 'روابط سريعة',
    products: 'المنتجات',
    contact: 'التواصل',
    privacyPolicy: 'سياسة الخصوصية',
    termsOfService: 'شروط الخدمة',
    madeWith: 'صُنع بـ',
    
    // Marketplace
    marketplaceTitle: 'متجر صوفيا شات',
    marketplaceSubtitle: 'اكتشف مجموعتنا المميزة من المنتجات الرقمية',
    searchPlaceholder: 'البحث بالاسم أو الوصف...',
    productTags: 'علامات المنتج',
    categories: 'الفئات',
    all: 'الكل',
    addToCart: 'أضف إلى السلة',
    page: 'صفحة',
    of: 'من',
    product: 'منتج',
    goTo: 'انتقل إلى',
    go: 'انتقال',
    installApp: 'تثبيت التطبيق',
    backToStore: 'العودة للمتجر',
    
    // Sophia Hero
    sophiaTitle: 'تطبيق صوفيا شات',
    sophiaDescription: 'اكتشف قوة الذكاء الاصطناعي مع صوفيا شات، تطبيق محادثة ذكي يوفر لك تجربة فريدة وسلسة.',
    smartApp: 'تطبيق ذكي متقدم',
    smartConversations: 'محادثات ذكية مع الذكاء الاصطناعي',
    modernInterface: 'واجهة مستخدم حديثة وسهلة',
    multiLanguage: 'دعم العربية والإنجليزية',
    safeExperience: 'تجربة آمنة وخصوصية محمية',
    buyNow: 'شراء الآن',
    scrollToProducts: 'انتقل لمنتجات المتجر',
    
    // Explore Sophia
    exploreSophia: 'استكشف صوفيا شات',
    exploreDescription: 'اكتشف المميزات الرائعة التي تجعل صوفيا شات التطبيق الأفضل للتواصل والمحادثات الذكية',
    discoverFeature: 'اكتشف هذه الميزة',
    smartChats: 'محادثات ذكية',
    naturalInteraction: 'تفاعل طبيعي وسلس',
    activeCommunity: 'مجتمع نشط',
    connectWithOthers: 'تواصل مع الآخرين',
    protectedSecurity: 'أمان محمي',
    protectPrivacy: 'حماية خصوصيتك',
    superSpeed: 'سرعة فائقة',
    highPerformance: 'أداء عالي الجودة',
    
    // Phone screens
    screenFollow: 'شاشة المتابعة',
    screenFollowDesc: 'تابع أحدث الأنشطة والتحديثات من الأشخاص الذين تتابعهم بسهولة وسرعة',
    screenMoment: 'شاشة اللحظة',
    screenMomentDesc: 'شارك لحظاتك المميزة مع المجتمع واستمتع بالتفاعل الفوري من الآخرين',
    screenDiscover: 'شاشة الاكتشاف',
    screenDiscoverDesc: 'اكتشف محتوى جديد ومثير يناسب اهتماماتك من خلال خوارزمية ذكية',
    screenProfile: 'شاشة الملف الشخصي',
    screenProfileDesc: 'أدر ملفك الشخصي وعرض إحصائياتك وإنجازاتك بطريقة احترافية',
    screenVideos: 'شاشة الفيديوهات',
    screenVideosDesc: 'استمتع بمشاهدة فيديوهات عالية الجودة من منشئي محتوى مميزين',
    screenParty: 'شاشة الحفلة',
    screenPartyDesc: 'احتفل مع المجتمع في الأحداث الخاصة والعروض الحصرية',
    
    // Ad
    adTitle: 'ميوزيك برو',
    adDescription: 'استمع لملايين الأغاني بجودة عالية مع قوائم تشغيل مخصصة وتجربة صوتية استثنائية',
    adAction: 'حمّل التطبيق',
    adSkip: 'تخطي',
    adReopen: 'فتح الإعلان',
    
    // Product categories
    catAll: 'الكل',
    catVisualEffects: 'تأثيرات بصرية',
    catRoyalAccessories: 'إكسسوارات ملكية',
    catSeasonalCharacters: 'شخصيات موسمية',
    catMythicalCreatures: 'مخلوقات أسطورية',
    catNatureAnimals: 'طبيعة وحيوانات',
    
    // Product badges
    badgePopular: 'الأكثر شعبية',
    badgeNew: 'جديد',
    badgeExclusive: 'حصري',
    badgeFeatured: 'مميز',
    
    // Product tags
    tagAll: 'الكل',
    tagNationalDay: 'العيد الوطني',
    tagChristmas: 'عيد الميلاد',
    tagNewYear: 'سنة جديدة',
    tagEidAdha: 'عيد الأضحى',
    tagLove: 'الحب',
    tagWeddings: 'أفراح',
    
    // Products
    prod1Name: 'تأثيرات الطاقة السحرية',
    prod1Desc: 'تأثيرات بصرية متحركة للطاقة والسحر',
    prod2Name: 'تاج الملوك الذهبي',
    prod2Desc: 'تاج ملكي متحرك بتأثيرات ذهبية لامعة',
    prod3Name: 'وحش الهالوين',
    prod3Desc: 'شخصية هالوين متحركة مع تأثيرات مخيفة',
    prod4Name: 'يونيكورن الأحلام',
    prod4Desc: 'يونيكورن سحري متحرك بألوان الباستيل',
    prod5Name: 'التاج الملكي',
    prod5Desc: 'تاج ذهبي فاخر مع جواهر متلألئة',
    prod6Name: 'أجنحة الملاك',
    prod6Desc: 'أجنحة ملائكية ذهبية متحركة بتأثيرات',
    prod7Name: 'الفراشة السحرية',
    prod7Desc: 'فراشة متحركة بألوان قوس قزح الجميلة',
    prod8Name: 'كعكة الاحتفال',
    prod8Desc: 'كعكة عيد ميلاد متحركة مع شموع',
    prod9Name: 'نجمة الكريسماس',
    prod9Desc: 'نجمة متلألئة للاحتفالات والمناسبات',
    prod10Name: 'قلب الحب',
    prod10Desc: 'قلب متحرك بتأثيرات رومانسية ساحرة',
    prod11Name: 'التنين الناري',
    prod11Desc: 'تنين أسطوري بتأثيرات نارية مذهلة',
    prod12Name: 'الطائر الذهبي',
    prod12Desc: 'طائر فينيكس ذهبي متحرك بأجنحة نارية',
    prod13Name: 'زهرة اللوتس',
    prod13Desc: 'زهرة لوتس متفتحة متحركة بألوان زاهية',
    prod14Name: 'الأسد الملكي',
    prod14Desc: 'أسد ملكي بتاج ذهبي وتأثيرات قوية',
    prod15Name: 'البومة الحكيمة',
    prod15Desc: 'بومة متحركة بعيون متوهجة غامضة',
    prod16Name: 'سيف النور',
    prod16Desc: 'سيف متوهج بتأثيرات ضوئية مبهرة',
    
    // Download section
    downloadAppNow: 'حمّل التطبيق الآن',
    availableOn: 'متاح على جميع المنصات',
    rating: 'تقييم',
    
    // Cart
    cart: 'سلة التسوق',
    emptyCart: 'السلة فارغة',
    total: 'المجموع',
    checkout: 'إتمام الشراء',
    remove: 'إزالة',
    
    // Discount popup
    specialOffer: 'عرض خاص!',
    limitedTime: 'لفترة محدودة',
    getDiscount: 'احصل على الخصم',
    noThanks: 'لا شكراً'
  },
  
  en: {
    // Navigation
    home: 'Home',
    portfolio: 'Portfolio',
    about: 'About Us',
    marketplace: 'Sophia Chat Store',
    
    // Language names
    arabic: 'العربية',
    english: 'English',
    german: 'Deutsch',
    chooseLanguage: 'Choose Language',
    
    // Hero section
    heroTitle: 'TIXASoft',
    heroSubtitle: 'Connect to the World from Anywhere',
    heroDescription: 'TIXASoft connects people from different cultures and countries. Our apps bring Arabs and Europeans together on one platform for communication and interaction.',
    getStarted: 'View Our Work',
    learnMore: 'Sophia Chat Store',
    globalConnection: 'Global Connection Without Borders',
    
    // Features
    featuresTitle: 'Why Choose Us',
    featuresSubtitle: 'We offer you the best communication experience with unique and innovative features',
    ourFeatures: 'Our Features',
    globalComm: 'Global Communication',
    globalCommDesc: 'Connect with people from 150+ countries around the world',
    diverseComm: 'Diverse Communities',
    diverseCommDesc: 'Join interactive Arab and European communities',
    instantChat: 'Instant Messaging',
    instantChatDesc: 'High-quality voice and text chat',
    readyApps: 'Ready Apps',
    readyAppsDesc: 'Complete solutions ready for immediate use',
    
    // Stats
    statsTitle: 'Numbers That Speak',
    statsSubtitle: 'We are proud of the trust of millions of users around the world',
    ourAchievements: 'Our Achievements',
    activeUsers: 'Active Users',
    countries: 'Countries',
    dailyMessages: 'Daily Messages',
    userSatisfaction: 'User Satisfaction',
    
    // About
    aboutTitle: 'About TIXASoft',
    aboutDescription: 'We are a company specialized in providing innovative digital solutions that combine advanced technology with warm human communication.',
    ourStory: 'Our Story',
    ourMission: 'Our Mission',
    missionText: 'At TIXASoft, we believe technology should bring people closer together. We provide ready-made apps carefully designed to enhance communication and build warm digital communities.',
    missionText2: 'Our flagship product, Sophia Chat, embodies our vision of merging advanced technology with a human and comfortable user experience. We don\'t just build software, we build bridges for communication.',
    yearsExperience: 'Years Experience',
    apps: 'Apps',
    teamMembers: 'Team Members',
    support: 'Support',
    ourValues: 'Our Values',
    focusedApproach: 'Focused Approach',
    focusedApproachDesc: 'Ready and well-thought-out solutions to meet your needs',
    humanFirst: 'Human First',
    humanFirstDesc: 'Design that considers user needs and puts them first',
    innovation: 'Innovation',
    innovationDesc: 'Modern and advanced technologies in every product we offer',
    quality: 'Quality',
    qualityDesc: 'Exceptional user experience with the highest quality standards',
    security: 'Security',
    securityDesc: 'Protecting your data and privacy is our top priority',
    evolution: 'Evolution',
    evolutionDesc: 'Continuous updates and new features for a better experience',
    readyToExplore: 'Ready to Explore?',
    exploreText: 'Discover our innovative apps and enhance your experience with Sophia Chat through our exclusive store offers.',
    viewPortfolio: 'View Our Work',
    visitStore: 'Visit Store',
    
    // Portfolio
    portfolioTitle: 'Our Portfolio',
    portfolioSubtitle: 'A quick look at our innovative apps',
    ourApps: 'Our Apps',
    viewAllApps: 'View All Apps',
    available: 'Available',
    comingSoon: 'Coming Soon',
    downloadApp: 'Download App',
    buyApp: 'Buy',
    viewDetails: 'Details',
    chooseOS: 'Choose Operating System',
    
    // Footer
    footerDescription: 'A company specialized in innovative digital solutions that combine technology and human communication.',
    footerRights: 'All rights reserved',
    quickLinks: 'Quick Links',
    products: 'Products',
    contact: 'Contact',
    privacyPolicy: 'Privacy Policy',
    termsOfService: 'Terms of Service',
    madeWith: 'Made with',
    
    // Marketplace
    marketplaceTitle: 'Sophia Chat Store',
    marketplaceSubtitle: 'Discover our unique collection of digital products',
    searchPlaceholder: 'Search by name or description...',
    productTags: 'Product Tags',
    categories: 'Categories',
    all: 'All',
    addToCart: 'Add to Cart',
    page: 'Page',
    of: 'of',
    product: 'product',
    goTo: 'Go to',
    go: 'Go',
    installApp: 'Install App',
    backToStore: 'Back to Store',
    
    // Sophia Hero
    sophiaTitle: 'Sophia Chat App',
    sophiaDescription: 'Discover the power of AI with Sophia Chat, a smart chat app that provides you with a unique and smooth experience.',
    smartApp: 'Advanced Smart App',
    smartConversations: 'Smart conversations with AI',
    modernInterface: 'Modern and easy user interface',
    multiLanguage: 'Arabic and English support',
    safeExperience: 'Safe experience with protected privacy',
    buyNow: 'Buy Now',
    scrollToProducts: 'Scroll to Store Products',
    
    // Explore Sophia
    exploreSophia: 'Explore Sophia Chat',
    exploreDescription: 'Discover the amazing features that make Sophia Chat the best app for communication and smart conversations',
    discoverFeature: 'Discover this feature',
    smartChats: 'Smart Chats',
    naturalInteraction: 'Natural and smooth interaction',
    activeCommunity: 'Active Community',
    connectWithOthers: 'Connect with others',
    protectedSecurity: 'Protected Security',
    protectPrivacy: 'Protect your privacy',
    superSpeed: 'Super Speed',
    highPerformance: 'High quality performance',
    
    // Phone screens
    screenFollow: 'Follow Screen',
    screenFollowDesc: 'Follow the latest activities and updates from people you follow easily and quickly',
    screenMoment: 'Moment Screen',
    screenMomentDesc: 'Share your special moments with the community and enjoy instant interaction from others',
    screenDiscover: 'Discover Screen',
    screenDiscoverDesc: 'Discover new and exciting content that matches your interests through a smart algorithm',
    screenProfile: 'Profile Screen',
    screenProfileDesc: 'Manage your profile and display your statistics and achievements professionally',
    screenVideos: 'Videos Screen',
    screenVideosDesc: 'Enjoy watching high-quality videos from distinguished content creators',
    screenParty: 'Party Screen',
    screenPartyDesc: 'Celebrate with the community at special events and exclusive offers',
    
    // Ad
    adTitle: 'Music Pro',
    adDescription: 'Listen to millions of songs in high quality with custom playlists and exceptional audio experience',
    adAction: 'Download App',
    adSkip: 'Skip',
    adReopen: 'Open Ad',
    
    // Product categories
    catAll: 'All',
    catVisualEffects: 'Visual Effects',
    catRoyalAccessories: 'Royal Accessories',
    catSeasonalCharacters: 'Seasonal Characters',
    catMythicalCreatures: 'Mythical Creatures',
    catNatureAnimals: 'Nature & Animals',
    
    // Product badges
    badgePopular: 'Most Popular',
    badgeNew: 'New',
    badgeExclusive: 'Exclusive',
    badgeFeatured: 'Featured',
    
    // Product tags
    tagAll: 'All',
    tagNationalDay: 'National Day',
    tagChristmas: 'Christmas',
    tagNewYear: 'New Year',
    tagEidAdha: 'Eid Al-Adha',
    tagLove: 'Love',
    tagWeddings: 'Weddings',
    
    // Products
    prod1Name: 'Magic Energy Effects',
    prod1Desc: 'Animated visual effects for energy and magic',
    prod2Name: 'Golden Kings Crown',
    prod2Desc: 'Animated royal crown with shiny golden effects',
    prod3Name: 'Halloween Monster',
    prod3Desc: 'Animated Halloween character with scary effects',
    prod4Name: 'Dream Unicorn',
    prod4Desc: 'Magical animated unicorn in pastel colors',
    prod5Name: 'The Royal Crown',
    prod5Desc: 'Luxurious golden crown with sparkling jewels',
    prod6Name: 'Angel Wings',
    prod6Desc: 'Golden angelic wings animated with effects',
    prod7Name: 'Magic Butterfly',
    prod7Desc: 'Animated butterfly in beautiful rainbow colors',
    prod8Name: 'Celebration Cake',
    prod8Desc: 'Animated birthday cake with candles',
    prod9Name: 'Christmas Star',
    prod9Desc: 'Sparkling star for celebrations and occasions',
    prod10Name: 'Love Heart',
    prod10Desc: 'Animated heart with enchanting romantic effects',
    prod11Name: 'Fire Dragon',
    prod11Desc: 'Legendary dragon with amazing fire effects',
    prod12Name: 'Golden Bird',
    prod12Desc: 'Golden phoenix animated with fiery wings',
    prod13Name: 'Lotus Flower',
    prod13Desc: 'Blooming lotus flower animated in vibrant colors',
    prod14Name: 'Royal Lion',
    prod14Desc: 'Royal lion with golden crown and powerful effects',
    prod15Name: 'Wise Owl',
    prod15Desc: 'Animated owl with mysterious glowing eyes',
    prod16Name: 'Light Sword',
    prod16Desc: 'Glowing sword with dazzling light effects',
    
    // Download section
    downloadAppNow: 'Download App Now',
    availableOn: 'Available on all platforms',
    rating: 'Rating',
    
    // Cart
    cart: 'Shopping Cart',
    emptyCart: 'Cart is empty',
    total: 'Total',
    checkout: 'Checkout',
    remove: 'Remove',
    
    // Discount popup
    specialOffer: 'Special Offer!',
    limitedTime: 'Limited Time',
    getDiscount: 'Get Discount',
    noThanks: 'No Thanks'
  },
  
  de: {
    // Navigation
    home: 'Startseite',
    portfolio: 'Portfolio',
    about: 'Über uns',
    marketplace: 'Sophia Chat Store',
    
    // Language names
    arabic: 'العربية',
    english: 'English',
    german: 'Deutsch',
    chooseLanguage: 'Sprache wählen',
    
    // Hero section
    heroTitle: 'TIXASoft',
    heroSubtitle: 'Verbinden Sie sich von überall mit der Welt',
    heroDescription: 'TIXASoft verbindet Menschen aus verschiedenen Kulturen und Ländern. Unsere Apps bringen Araber und Europäer auf einer Plattform für Kommunikation und Interaktion zusammen.',
    getStarted: 'Unsere Arbeit ansehen',
    learnMore: 'Sophia Chat Store',
    globalConnection: 'Globale Verbindung ohne Grenzen',
    
    // Features
    featuresTitle: 'Warum uns wählen',
    featuresSubtitle: 'Wir bieten Ihnen das beste Kommunikationserlebnis mit einzigartigen und innovativen Funktionen',
    ourFeatures: 'Unsere Funktionen',
    globalComm: 'Globale Kommunikation',
    globalCommDesc: 'Verbinden Sie sich mit Menschen aus über 150 Ländern weltweit',
    diverseComm: 'Vielfältige Gemeinschaften',
    diverseCommDesc: 'Treten Sie interaktiven arabischen und europäischen Gemeinschaften bei',
    instantChat: 'Sofortnachrichten',
    instantChatDesc: 'Hochwertige Sprach- und Textchats',
    readyApps: 'Fertige Apps',
    readyAppsDesc: 'Komplette Lösungen für den sofortigen Einsatz',
    
    // Stats
    statsTitle: 'Zahlen, die sprechen',
    statsSubtitle: 'Wir sind stolz auf das Vertrauen von Millionen von Nutzern weltweit',
    ourAchievements: 'Unsere Erfolge',
    activeUsers: 'Aktive Nutzer',
    countries: 'Länder',
    dailyMessages: 'Tägliche Nachrichten',
    userSatisfaction: 'Nutzerzufriedenheit',
    
    // About
    aboutTitle: 'Über TIXASoft',
    aboutDescription: 'Wir sind ein Unternehmen, das sich auf innovative digitale Lösungen spezialisiert hat, die fortschrittliche Technologie mit warmherziger menschlicher Kommunikation verbinden.',
    ourStory: 'Unsere Geschichte',
    ourMission: 'Unsere Mission',
    missionText: 'Bei TIXASoft glauben wir, dass Technologie Menschen näher zusammenbringen sollte. Wir bieten fertige Apps, die sorgfältig entwickelt wurden, um die Kommunikation zu verbessern und warmherzige digitale Gemeinschaften aufzubauen.',
    missionText2: 'Unser Flaggschiffprodukt, Sophia Chat, verkörpert unsere Vision, fortschrittliche Technologie mit einer menschlichen und komfortablen Benutzererfahrung zu verbinden. Wir bauen nicht nur Software, wir bauen Brücken für die Kommunikation.',
    yearsExperience: 'Jahre Erfahrung',
    apps: 'Apps',
    teamMembers: 'Teammitglieder',
    support: 'Support',
    ourValues: 'Unsere Werte',
    focusedApproach: 'Fokussierter Ansatz',
    focusedApproachDesc: 'Fertige und durchdachte Lösungen für Ihre Bedürfnisse',
    humanFirst: 'Mensch zuerst',
    humanFirstDesc: 'Design, das die Bedürfnisse der Nutzer berücksichtigt',
    innovation: 'Innovation',
    innovationDesc: 'Moderne und fortschrittliche Technologien in jedem Produkt',
    quality: 'Qualität',
    qualityDesc: 'Außergewöhnliche Benutzererfahrung mit höchsten Qualitätsstandards',
    security: 'Sicherheit',
    securityDesc: 'Der Schutz Ihrer Daten und Privatsphäre hat höchste Priorität',
    evolution: 'Entwicklung',
    evolutionDesc: 'Kontinuierliche Updates und neue Funktionen für ein besseres Erlebnis',
    readyToExplore: 'Bereit zum Entdecken?',
    exploreText: 'Entdecken Sie unsere innovativen Apps und verbessern Sie Ihr Erlebnis mit Sophia Chat durch unsere exklusiven Store-Angebote.',
    viewPortfolio: 'Unsere Arbeit ansehen',
    visitStore: 'Store besuchen',
    
    // Portfolio
    portfolioTitle: 'Unser Portfolio',
    portfolioSubtitle: 'Ein kurzer Blick auf unsere innovativen Apps',
    ourApps: 'Unsere Apps',
    viewAllApps: 'Alle Apps anzeigen',
    available: 'Verfügbar',
    comingSoon: 'Demnächst',
    downloadApp: 'App herunterladen',
    buyApp: 'Kaufen',
    viewDetails: 'Details',
    chooseOS: 'Betriebssystem wählen',
    
    // Footer
    footerDescription: 'Ein Unternehmen, das sich auf innovative digitale Lösungen spezialisiert hat, die Technologie und menschliche Kommunikation verbinden.',
    footerRights: 'Alle Rechte vorbehalten',
    quickLinks: 'Schnelllinks',
    products: 'Produkte',
    contact: 'Kontakt',
    privacyPolicy: 'Datenschutzrichtlinie',
    termsOfService: 'Nutzungsbedingungen',
    madeWith: 'Erstellt mit',
    
    // Marketplace
    marketplaceTitle: 'Sophia Chat Store',
    marketplaceSubtitle: 'Entdecken Sie unsere einzigartige Sammlung digitaler Produkte',
    searchPlaceholder: 'Nach Name oder Beschreibung suchen...',
    productTags: 'Produkt-Tags',
    categories: 'Kategorien',
    all: 'Alle',
    addToCart: 'In den Warenkorb',
    page: 'Seite',
    of: 'von',
    product: 'Produkt',
    goTo: 'Gehe zu',
    go: 'Los',
    installApp: 'App installieren',
    backToStore: 'Zurück zum Store',
    
    // Sophia Hero
    sophiaTitle: 'Sophia Chat App',
    sophiaDescription: 'Entdecken Sie die Kraft der KI mit Sophia Chat, einer intelligenten Chat-App, die Ihnen ein einzigartiges und reibungsloses Erlebnis bietet.',
    smartApp: 'Fortschrittliche intelligente App',
    smartConversations: 'Intelligente Gespräche mit KI',
    modernInterface: 'Moderne und einfache Benutzeroberfläche',
    multiLanguage: 'Arabisch und Englisch Unterstützung',
    safeExperience: 'Sichere Erfahrung mit geschützter Privatsphäre',
    buyNow: 'Jetzt kaufen',
    scrollToProducts: 'Zu Store-Produkten scrollen',
    
    // Explore Sophia
    exploreSophia: 'Sophia Chat entdecken',
    exploreDescription: 'Entdecken Sie die erstaunlichen Funktionen, die Sophia Chat zur besten App für Kommunikation und intelligente Gespräche machen',
    discoverFeature: 'Diese Funktion entdecken',
    smartChats: 'Intelligente Chats',
    naturalInteraction: 'Natürliche und reibungslose Interaktion',
    activeCommunity: 'Aktive Gemeinschaft',
    connectWithOthers: 'Mit anderen verbinden',
    protectedSecurity: 'Geschützte Sicherheit',
    protectPrivacy: 'Ihre Privatsphäre schützen',
    superSpeed: 'Supergeschwindigkeit',
    highPerformance: 'Hochwertige Leistung',
    
    // Phone screens
    screenFollow: 'Folgen-Bildschirm',
    screenFollowDesc: 'Verfolgen Sie die neuesten Aktivitäten und Updates von Personen, denen Sie folgen, einfach und schnell',
    screenMoment: 'Moment-Bildschirm',
    screenMomentDesc: 'Teilen Sie Ihre besonderen Momente mit der Community und genießen Sie sofortige Interaktion',
    screenDiscover: 'Entdecken-Bildschirm',
    screenDiscoverDesc: 'Entdecken Sie neue und aufregende Inhalte, die Ihren Interessen entsprechen, durch einen intelligenten Algorithmus',
    screenProfile: 'Profil-Bildschirm',
    screenProfileDesc: 'Verwalten Sie Ihr Profil und zeigen Sie Ihre Statistiken und Erfolge professionell an',
    screenVideos: 'Videos-Bildschirm',
    screenVideosDesc: 'Genießen Sie hochwertige Videos von ausgezeichneten Content-Erstellern',
    screenParty: 'Party-Bildschirm',
    screenPartyDesc: 'Feiern Sie mit der Community bei besonderen Events und exklusiven Angeboten',
    
    // Ad
    adTitle: 'Music Pro',
    adDescription: 'Hören Sie Millionen von Songs in hoher Qualität mit benutzerdefinierten Playlists und außergewöhnlicher Audioerfahrung',
    adAction: 'App herunterladen',
    adSkip: 'Überspringen',
    adReopen: 'Anzeige öffnen',
    
    // Product categories
    catAll: 'Alle',
    catVisualEffects: 'Visuelle Effekte',
    catRoyalAccessories: 'Königliche Accessoires',
    catSeasonalCharacters: 'Saisonale Charaktere',
    catMythicalCreatures: 'Mythische Kreaturen',
    catNatureAnimals: 'Natur & Tiere',
    
    // Product badges
    badgePopular: 'Beliebteste',
    badgeNew: 'Neu',
    badgeExclusive: 'Exklusiv',
    badgeFeatured: 'Empfohlen',
    
    // Product tags
    tagAll: 'Alle',
    tagNationalDay: 'Nationalfeiertag',
    tagChristmas: 'Weihnachten',
    tagNewYear: 'Neujahr',
    tagEidAdha: 'Eid Al-Adha',
    tagLove: 'Liebe',
    tagWeddings: 'Hochzeiten',
    
    // Products
    prod1Name: 'Magische Energie-Effekte',
    prod1Desc: 'Animierte visuelle Effekte für Energie und Magie',
    prod2Name: 'Goldene Königskrone',
    prod2Desc: 'Animierte königliche Krone mit glänzenden goldenen Effekten',
    prod3Name: 'Halloween-Monster',
    prod3Desc: 'Animierter Halloween-Charakter mit gruseligen Effekten',
    prod4Name: 'Traum-Einhorn',
    prod4Desc: 'Magisches animiertes Einhorn in Pastellfarben',
    prod5Name: 'Die Königskrone',
    prod5Desc: 'Luxuriöse goldene Krone mit funkelnden Juwelen',
    prod6Name: 'Engelsflügel',
    prod6Desc: 'Goldene Engelsflügel animiert mit Effekten',
    prod7Name: 'Magischer Schmetterling',
    prod7Desc: 'Animierter Schmetterling in wunderschönen Regenbogenfarben',
    prod8Name: 'Feier-Kuchen',
    prod8Desc: 'Animierter Geburtstagskuchen mit Kerzen',
    prod9Name: 'Weihnachtsstern',
    prod9Desc: 'Funkelnder Stern für Feiern und Anlässe',
    prod10Name: 'Liebesherz',
    prod10Desc: 'Animiertes Herz mit bezaubernden romantischen Effekten',
    prod11Name: 'Feuerdrache',
    prod11Desc: 'Legendärer Drache mit erstaunlichen Feuereffekten',
    prod12Name: 'Goldener Vogel',
    prod12Desc: 'Goldener Phönix animiert mit feurigen Flügeln',
    prod13Name: 'Lotusblume',
    prod13Desc: 'Blühende Lotusblume animiert in lebhaften Farben',
    prod14Name: 'Königlicher Löwe',
    prod14Desc: 'Königlicher Löwe mit goldener Krone und kraftvollen Effekten',
    prod15Name: 'Weise Eule',
    prod15Desc: 'Animierte Eule mit geheimnisvoll leuchtenden Augen',
    prod16Name: 'Lichtschwert',
    prod16Desc: 'Leuchtendes Schwert mit blendenden Lichteffekten',
    
    // Download section
    downloadAppNow: 'App jetzt herunterladen',
    availableOn: 'Verfügbar auf allen Plattformen',
    rating: 'Bewertung',
    
    // Cart
    cart: 'Warenkorb',
    emptyCart: 'Warenkorb ist leer',
    total: 'Gesamt',
    checkout: 'Zur Kasse',
    remove: 'Entfernen',
    
    // Discount popup
    specialOffer: 'Sonderangebot!',
    limitedTime: 'Begrenzte Zeit',
    getDiscount: 'Rabatt erhalten',
    noThanks: 'Nein danke'
  }
}

interface LanguageProviderProps {
  children: ReactNode
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguageState] = useState<Language>('ar')

  // Load language from localStorage on mount
  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') as Language
    if (savedLanguage && ['ar', 'en', 'de'].includes(savedLanguage)) {
      setLanguageState(savedLanguage)
    }
  }, [])

  // Save language to localStorage when changed
  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem('language', lang)
    
    // Update document direction for RTL/LTR
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.lang = lang
  }

  // Translation function
  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key
  }

  // Set initial direction
  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.lang = language
  }, [language])

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}