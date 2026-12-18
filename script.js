/* ==========================================================
   525 SPECIALTY COFFEE - shared JavaScript (all four pages)
   Sections:
   1. Translations (English and Arabic text)
   2. Menu data (every drink and price from the official menu)
   3. Language switching
   4. Mobile navigation
   5. Menu: building the cards and filtering
   6. Contact form validation
   7. Wi-Fi password copy button
   8. Scroll reveal, back-to-top button, smooth scrolling
   9. Photo gallery (lightbox)
   10. Start-up
   ========================================================== */

"use strict";

/* ---------- 1. TRANSLATIONS ----------
   Every piece of text that changes language has a key.
   In the HTML, an element with data-i18n="hero_title" gets the text
   translations[language].hero_title. */
var translations = {
  en: {
    skip: "Skip to main content",
    aria_menu: "Menu",
    aria_nav: "Main navigation",
    aria_top: "Back to top",
    aria_close: "Close",
    aria_lightbox: "Photo viewer",
    aria_filters: "Menu categories",
    nav_home: "Home",
    nav_about: "About",
    nav_menu: "Menu",
    nav_contact: "Contact",
    lang_switch: "العربية",
    title_home: "525 Specialty Coffee | Home",
    title_about: "525 Specialty Coffee | About",
    title_menu: "525 Specialty Coffee | Menu",
    title_contact: "525 Specialty Coffee | Contact",
    alt_logo: "525 Five Two Five Specialty Coffee logo",
    footer_text: "Specialty coffee in Iraq.",
    footer_links: "Quick links",
    footer_follow: "Follow us",
    footer_copy: "© 2026 525 Specialty Coffee. All rights reserved.",
    footer_note: "Student website project. Menu names and prices follow the official 525 menu.",
    hero_title: "More Than Coffee, It's an Experience.",
    hero_text: "525 Specialty Coffee serves carefully prepared coffee, matcha and cold drinks in Iraq, with attention to every detail in the cup.",
    btn_menu: "Explore Our Menu",
    btn_story: "Discover Our Story",
    btn_instagram: "Instagram",
    alt_hero: "Barista pouring specialty coffee at a bright coffee bar",
    services_title: "What we serve",
    svc1_t: "Specialty Coffee",
    svc1_p: "Espresso drinks, plus single origin coffee brewed with V60, Chemex or cold brew.",
    svc2_t: "Signature Cold Drinks",
    svc2_p: "Iced lattes, tiramisu, pistachio and salted caramel served over ice.",
    svc3_t: "Matcha Collection",
    svc3_p: "Hot and iced matcha, including strawberry and lemon versions.",
    svc4_t: "Fresh & Creative Drinks",
    svc4_p: "Smoothies, mojitos, frappuccinos and fresh juice.",
    featured_title: "Featured drinks",
    featured_text: "A few drinks from the menu.",
    feat1: "Ice Spanish Latte",
    feat2: "Ice Matcha Latte",
    feat3: "Strawberry Mojito",
    feat4: "Mango Smoothie",
    alt_feat1: "A glass of Ice Spanish Latte",
    alt_feat2: "A glass of Ice Matcha Latte",
    alt_feat3: "A glass of Strawberry Mojito",
    alt_feat4: "A glass of Mango Smoothie",
    featured_btn: "See the Full Menu",
    insta_title: "Follow 525 on Instagram",
    insta_text: "New drinks and updates appear on our official account, @525.coffee.iraq.",
    insta_btn: "Open Instagram",
    about_title: "About 525",
    about_lead: "A specialty coffee shop in Iraq where coffee is made with care.",
    about_h2: "Who we are",
    about_p1: "525 Specialty Coffee, also known as Five Two Five, is a coffee shop in Iraq. Its menu covers classic espresso drinks, iced coffees, matcha, smoothies, mojitos, frappuccinos and fresh juice.",
    about_p2: "For guests who want to taste the bean itself, the menu offers single origin coffee brewed by V60, Chemex or cold brew. We care about quality in the cup and about how each guest feels during a visit.",
    alt_about: "Inside a bright specialty coffee shop with a coffee bar",
    mission_title: "Our Mission",
    mission_text: "To serve specialty coffee and creative drinks with care, so that every visit feels like more than a cup of coffee.",
    phil_title: "Our Philosophy",
    phil_intro: "Three ideas shape the experience.",
    phil1_t: "Respect for the coffee",
    phil1_p: "Good beans, the right method and steady preparation come first.",
    phil2_t: "Room to be creative",
    phil2_p: "Matcha with strawberry or lemon, pistachio lattes and fruit mojitos show a playful side.",
    phil3_t: "A welcoming visit",
    phil3_p: "The drink matters, and so does how guests are welcomed and served.",
    values_title: "Our values",
    val1_t: "Quality",
    val1_p: "Every cup is prepared with care and consistency.",
    val2_t: "Creativity",
    val2_p: "New flavours and combinations keep the menu interesting.",
    val3_t: "Attention to Detail",
    val3_p: "From the brewing method to the size and milk choice.",
    val4_t: "Coffee Culture",
    val4_p: "Sharing how coffee can taste, from espresso to single origin.",
    val5_t: "Customer Experience",
    val5_p: "A calm, friendly place to enjoy a drink.",
    methods_title: "How our specialty coffee is brewed",
    th_method: "Method",
    th_desc: "Description",
    spec_v60: "Filter coffee prepared using V60.",
    spec_chemex: "Coffee prepared using Chemex.",
    spec_cold: "Coffee brewed for 24 hours.",
    gallery_title: "Inside 525",
    gallery_hint: "Select a photo to view it larger.",
    alt_g1: "Coffee shop interior with soft natural light",
    alt_g2: "Barista preparing a pour-over coffee",
    alt_g3: "Roasted coffee beans",
    alt_g4: "A cup of specialty coffee",
    menu_title: "Our Menu",
    menu_lead: "Prices are in Iraqi dinars (IQD). M means medium and L means large.",
    filter_all: "All",
    cat_cold: "Cold Drinks",
    cat_matcha: "Matcha",
    cat_smoothie: "Smoothie",
    cat_mojito: "Mojito",
    cat_hot: "Hot Drinks",
    cat_specialty: "Specialty Coffee",
    cat_frappe: "Frappuccino",
    cat_juice: "Fresh Juice",
    price_label: "Price",
    price_na: "Price not listed",
    iqd: "IQD",
    dark_white: "Dark or White",
    badge_new: "New",
    extra_shot: "Extra Shot",
    alt_milk: "Alternative Milk",
    specialty_note: "Single origin. Made with specialty coffee beans.",
    menu_source: "Names and prices follow the official 525 menu.",
    contact_title: "Contact Us",
    contact_lead: "Questions about the menu or a visit? Write to us or follow us on Instagram.",
    form_title: "Send us a message",
    label_name: "Name",
    label_email: "Email",
    label_subject: "Subject",
    label_message: "Message",
    btn_send: "Send message",
    err_name: "Please enter your name.",
    err_email_empty: "Please enter your email address.",
    err_email_invalid: "Enter a valid email address, like name@example.com.",
    err_subject: "Please enter a subject.",
    err_message: "Please write your message.",
    form_demo: "This form is a frontend demonstration. Messages are not sent anywhere until a real submission service is connected.",
    form_ok: "Your form passed all checks. This is a demonstration, so your message was not actually sent.",
    form_bad: "Please correct the fields marked below.",
    info_title: "Contact details",
    info_address: "Address",
    info_address_v: "[Official address: owner to add before publishing]",
    info_phone: "Phone",
    info_phone_v: "[Official phone number: owner to add before publishing]",
    info_insta: "Instagram",
    wifi_title: "Internet (Wi-Fi)",
    wifi_network: "Network name",
    wifi_password: "Password",
    wifi_copy: "Copy password",
    wifi_copied: "Password copied.",
    wifi_copy_failed: "Copying is not available here. Select the password and copy it by hand.",
    visit_title: "Follow the 525 experience",
    visit_text: "See new drinks, the coffee bar and the atmosphere on our Instagram account.",
    alt_visit: "Coffee bar and seating area in a modern coffee shop"
  },
  ar: {
    skip: "تخطَّ إلى المحتوى الرئيسي",
    aria_menu: "القائمة",
    aria_nav: "التنقل الرئيسي",
    aria_top: "العودة إلى الأعلى",
    aria_close: "إغلاق",
    aria_lightbox: "عارض الصور",
    aria_filters: "أقسام القائمة",
    nav_home: "الرئيسية",
    nav_about: "من نحن",
    nav_menu: "القائمة",
    nav_contact: "اتصل بنا",
    lang_switch: "English",
    title_home: "525 سبيشالتي كوفي | الرئيسية",
    title_about: "525 سبيشالتي كوفي | من نحن",
    title_menu: "525 سبيشالتي كوفي | القائمة",
    title_contact: "525 سبيشالتي كوفي | اتصل بنا",
    alt_logo: "شعار 525 فايف تو فايف سبيشالتي كوفي",
    footer_text: "قهوة مختصة في العراق.",
    footer_links: "روابط سريعة",
    footer_follow: "تابعنا",
    footer_copy: "© 2026 525 سبيشالتي كوفي. جميع الحقوق محفوظة.",
    footer_note: "موقع مشروع طالب. أسماء وأسعار القائمة مأخوذة من قائمة 525 الرسمية.",
    hero_title: "أكثر من قهوة، إنها تجربة.",
    hero_text: "تقدّم 525 سبيشالتي كوفي في العراق القهوة والماتشا والمشروبات الباردة بعناية، مع اهتمام بكل تفصيل في الكوب.",
    btn_menu: "استكشف قائمتنا",
    btn_story: "اكتشف قصتنا",
    btn_instagram: "إنستغرام",
    alt_hero: "باريستا يسكب القهوة المختصة على بار قهوة مضيء",
    services_title: "ما نقدّمه",
    svc1_t: "قهوة مختصة",
    svc1_p: "مشروبات الإسبريسو، وقهوة مفردة المصدر تُحضَّر بالـ V60 أو الكيمكس أو الكولد برو.",
    svc2_t: "مشروبات باردة مميزة",
    svc2_p: "آيس لاتيه وتراميسو وبستاشيو وكراميل مملح تُقدَّم مع الثلج.",
    svc3_t: "تشكيلة الماتشا",
    svc3_p: "ماتشا ساخنة وباردة، منها بنكهة الفراولة والليمون.",
    svc4_t: "مشروبات طازجة ومبتكرة",
    svc4_p: "سموذي وموهيتو وفرابتشينو وعصائر طبيعية.",
    featured_title: "مشروبات مختارة",
    featured_text: "بعض المشروبات من القائمة.",
    feat1: "ايس سبانش لاتيه",
    feat2: "ايس ماتشا لاتيه",
    feat3: "موهيتو فراولة",
    feat4: "سموذي منجا",
    alt_feat1: "كأس من ايس سبانش لاتيه",
    alt_feat2: "كأس من ايس ماتشا لاتيه",
    alt_feat3: "كأس من موهيتو الفراولة",
    alt_feat4: "كأس من سموذي المنجا",
    featured_btn: "شاهد القائمة كاملة",
    insta_title: "تابع 525 على إنستغرام",
    insta_text: "تجد المشروبات الجديدة والأخبار على حسابنا الرسمي @525.coffee.iraq.",
    insta_btn: "افتح إنستغرام",
    about_title: "عن 525",
    about_lead: "مقهى قهوة مختصة في العراق، تُحضَّر فيه القهوة بعناية.",
    about_h2: "من نحن",
    about_p1: "525 سبيشالتي كوفي، أو فايف تو فايف، مقهى في العراق. تضم قائمته مشروبات الإسبريسو الكلاسيكية والقهوة الباردة والماتشا والسموذي والموهيتو والفرابتشينو والعصائر الطبيعية.",
    about_p2: "للضيوف الذين يريدون تذوّق الحبّة نفسها، تقدّم القائمة قهوة مفردة المصدر تُحضَّر بالـ V60 أو الكيمكس أو الكولد برو. نهتم بجودة الكوب وبشعور كل ضيف أثناء زيارته.",
    alt_about: "داخل مقهى قهوة مختصة مضيء مع بار للقهوة",
    mission_title: "رسالتنا",
    mission_text: "أن نقدّم القهوة المختصة والمشروبات المبتكرة بعناية، ليكون كل زيارة أكثر من مجرد فنجان قهوة.",
    phil_title: "فلسفتنا",
    phil_intro: "ثلاث أفكار تصنع التجربة.",
    phil1_t: "احترام القهوة",
    phil1_p: "الحبوب الجيدة والطريقة الصحيحة والتحضير المتقن تأتي أولًا.",
    phil2_t: "مساحة للإبداع",
    phil2_p: "ماتشا بالفراولة أو الليمون، وبستاشيو لاتيه، وموهيتو الفواكه تُظهر جانبًا مرحًا.",
    phil3_t: "زيارة مرحِّبة",
    phil3_p: "المشروب مهم، وكذلك طريقة استقبال الضيوف وخدمتهم.",
    values_title: "قيمنا",
    val1_t: "الجودة",
    val1_p: "يُحضَّر كل كوب بعناية وثبات.",
    val2_t: "الإبداع",
    val2_p: "نكهات وتركيبات جديدة تُبقي القائمة مثيرة للاهتمام.",
    val3_t: "الاهتمام بالتفاصيل",
    val3_p: "من طريقة التحضير إلى الحجم ونوع الحليب.",
    val4_t: "ثقافة القهوة",
    val4_p: "مشاركة ما يمكن أن تكون عليه نكهة القهوة، من الإسبريسو إلى القهوة مفردة المصدر.",
    val5_t: "تجربة الضيف",
    val5_p: "مكان هادئ وودود للاستمتاع بمشروب.",
    methods_title: "كيف تُحضَّر قهوتنا المختصة",
    th_method: "الطريقة",
    th_desc: "الوصف",
    spec_v60: "قهوة مقطرة باستخدام أداة الـ V60.",
    spec_chemex: "تحضير القهوة باستخدام أداة الكيمكس.",
    spec_cold: "قهوة مخمّرة لمدة 24 ساعة.",
    gallery_title: "داخل 525",
    gallery_hint: "اضغط على الصورة لعرضها أكبر.",
    alt_g1: "داخل مقهى بإضاءة طبيعية هادئة",
    alt_g2: "باريستا يحضّر قهوة مقطرة",
    alt_g3: "حبوب قهوة محمّصة",
    alt_g4: "فنجان قهوة مختصة",
    menu_title: "قائمتنا",
    menu_lead: "الأسعار بالدينار العراقي. M تعني وسط و L تعني كبير.",
    filter_all: "الكل",
    cat_cold: "مشروبات باردة",
    cat_matcha: "ماتشا",
    cat_smoothie: "سموذي",
    cat_mojito: "موهيتو",
    cat_hot: "المشروبات الحارة",
    cat_specialty: "القهوة المختصة",
    cat_frappe: "الفرابتشينو",
    cat_juice: "عصائر طبيعية",
    price_label: "السعر",
    price_na: "السعر غير مذكور",
    iqd: "د.ع",
    dark_white: "دارك أو وايت",
    badge_new: "جديد",
    extra_shot: "اكسترا شوت",
    alt_milk: "حليب بديل",
    specialty_note: "مفردة المصدر. تُصنع بحبوب القهوة المختصة.",
    menu_source: "الأسماء والأسعار مطابقة لقائمة 525 الرسمية.",
    contact_title: "اتصل بنا",
    contact_lead: "لديك سؤال عن القائمة أو زيارة؟ راسلنا أو تابعنا على إنستغرام.",
    form_title: "أرسل لنا رسالة",
    label_name: "الاسم",
    label_email: "البريد الإلكتروني",
    label_subject: "الموضوع",
    label_message: "الرسالة",
    btn_send: "إرسال الرسالة",
    err_name: "يرجى إدخال اسمك.",
    err_email_empty: "يرجى إدخال بريدك الإلكتروني.",
    err_email_invalid: "أدخل بريدًا إلكترونيًا صحيحًا، مثل name@example.com.",
    err_subject: "يرجى إدخال الموضوع.",
    err_message: "يرجى كتابة رسالتك.",
    form_demo: "هذا النموذج تجريبي للواجهة فقط. لا تُرسل الرسائل إلى أي جهة حتى يتم ربط خدمة إرسال حقيقية.",
    form_ok: "اجتاز النموذج جميع الفحوصات. هذا عرض تجريبي، لذلك لم تُرسل رسالتك فعليًا.",
    form_bad: "يرجى تصحيح الحقول المشار إليها أدناه.",
    info_title: "معلومات التواصل",
    info_address: "العنوان",
    info_address_v: "[العنوان الرسمي: يضيفه المالك قبل النشر]",
    info_phone: "الهاتف",
    info_phone_v: "[رقم الهاتف الرسمي: يضيفه المالك قبل النشر]",
    info_insta: "إنستغرام",
    wifi_title: "الإنترنت (واي فاي)",
    wifi_network: "اسم الشبكة",
    wifi_password: "رمز الإنترنت",
    wifi_copy: "نسخ الرمز",
    wifi_copied: "تم نسخ الرمز.",
    wifi_copy_failed: "النسخ غير متاح هنا. حدّد الرمز وانسخه يدويًا.",
    visit_title: "تابع تجربة 525",
    visit_text: "شاهد المشروبات الجديدة وبار القهوة والأجواء على حسابنا في إنستغرام.",
    alt_visit: "بار القهوة ومنطقة الجلوس في مقهى عصري"
  }
};

/* ---------- 2. MENU DATA ----------
   m = medium price, l = large price, price = one price for a single size.
   An item with no price at all is shown as "Price not listed".
   darkWhite = the menu offers Dark or White. isNew = the menu marks it NEW.
   desc = key of a short description in the translations. */
var menuCategories = ["cold", "matcha", "smoothie", "mojito", "hot", "specialty", "frappe", "juice"];

var menuItems = [
  { id: "ice-tiramisu", cat: "cold", en: "Ice Tiramisu", ar: "ايس ترامسيو", m: 6000, l: 7000 },
  { id: "ice-mocha", cat: "cold", en: "Ice Mocha", ar: "ايس موكا", m: 4500, l: 5500, darkWhite: true },
  { id: "ice-spanish-latte", cat: "cold", en: "Ice Spanish Latte", ar: "ايس سبانش لاتيه", m: 4500, l: 5500 },
  { id: "ice-pistachio", cat: "cold", en: "Ice Pistachio", ar: "ايس بستاشيو", m: 5000, l: 6000 },
  { id: "ice-caramel-latte", cat: "cold", en: "Ice Caramel Latte", ar: "ايس كراميل لاتيه", m: 4500, l: 5500 },
  { id: "ice-latte", cat: "cold", en: "Ice Latte", ar: "ايس لاتيه", m: 4000, l: 5000 },
  { id: "ice-salted-caramel", cat: "cold", en: "Ice Salted Caramel", ar: "ايس كراميل مملح", m: 5500, l: 6500 },
  { id: "ice-caramel-macchiato", cat: "cold", en: "Ice Caramel Macchiato", ar: "ايس كراميل ماكياتو", m: 5000, l: 6000 },
  { id: "ice-americano", cat: "cold", en: "Ice Americano", ar: "ايس امريكانو", m: 4000 },
  { id: "matcha-latte", cat: "matcha", en: "Matcha Latte", ar: "ماتشا لاتيه", m: 6000, l: 7000 },
  { id: "ice-matcha-latte", cat: "matcha", en: "Ice Matcha Latte", ar: "ايس ماتشا لاتيه", m: 6000, l: 7000 },
  { id: "ice-matcha", cat: "matcha", en: "Ice Matcha", ar: "ايس ماتشا", m: 6000, l: 7000, darkWhite: true },
  { id: "ice-strawberry-matcha", cat: "matcha", en: "Ice Strawberry Matcha", ar: "ايس ماتشا فراولة", m: 6000, l: 7000 },
  { id: "ice-lemon-matcha", cat: "matcha", en: "Ice Lemon Matcha", ar: "ايس ماتشا بالليمون", m: 6000, l: 7000, isNew: true },
  { id: "strawberry-smoothie", cat: "smoothie", en: "Strawberry Smoothie", ar: "سموذي فراولة", price: 5000 },
  { id: "mango-smoothie", cat: "smoothie", en: "Mango Smoothie", ar: "سموذي منجا", price: 5500 },
  { id: "pineapple-smoothie", cat: "smoothie", en: "Pineapple Smoothie", ar: "سموذي اناناس", price: 5000 },
  { id: "passion-fruits-smoothie", cat: "smoothie", en: "Passion Fruits Smoothie", ar: "سموذي باشن فروت", price: 5000 },
  { id: "mixed-berries-smoothie", cat: "smoothie", en: "Mixed Berries Smoothie", ar: "سموذي مكس بيري", price: 5000 },
  { id: "viola-mojito", cat: "mojito", en: "Viola Mojito", ar: "موهيتو فيولا", price: 4000 },
  { id: "lychee-mojito", cat: "mojito", en: "Lychee Mojito", ar: "موهيتو ليتشي", price: 4000 },
  { id: "strawberry-mojito", cat: "mojito", en: "Strawberry Mojito", ar: "موهيتو فراولة", price: 4000 },
  { id: "blue-berry-mojito", cat: "mojito", en: "Blue Berry Mojito", ar: "موهيتو بلوبيري", price: 4000 },
  { id: "kiwi-mojito", cat: "mojito", en: "Kiwi Mojito", ar: "موهيتو كيوي", price: 4000 },
  { id: "double-espresso", cat: "hot", en: "Double Espresso", ar: "إسبريسو دبل", m: 3000 },
  { id: "americano", cat: "hot", en: "Americano", ar: "أمريكانو", m: 4000 },
  { id: "cortado", cat: "hot", en: "Cortado", ar: "كورتادو", m: 4000 },
  { id: "flat-white", cat: "hot", en: "Flat White", ar: "فلات وايت", m: 4500 },
  { id: "cafe-latte", cat: "hot", en: "Cafe Latte", ar: "كافيه لاتيه", m: 4000, l: 5000 },
  { id: "pistachio-latte", cat: "hot", en: "Pistachio Latte", ar: "بستاشيو لاتيه", m: 5000, l: 6000 },
  { id: "spanish-latte", cat: "hot", en: "Spanish Latte", ar: "سبانش لاتيه", m: 4000, l: 5000 },
  { id: "caramel-macchiato", cat: "hot", en: "Caramel Macchiato", ar: "كراميل ماكياتو", m: 4500, l: 5500 },
  { id: "caramel-latte", cat: "hot", en: "Caramel Latte", ar: "لاتيه كراميل", m: 4500, l: 5500 },
  { id: "salted-caramel-latte", cat: "hot", en: "Salted Caramel Latte", ar: "لاتيه كراميل مملح", m: 4500, l: 5500 },
  { id: "mocha", cat: "hot", en: "Mocha", ar: "موكا", m: 4500, l: 5000, darkWhite: true },
  { id: "hot-chocolate", cat: "hot", en: "Hot Chocolate", ar: "هوت شوكليت", m: 4000, l: 5000 },
  { id: "turkish-coffee", cat: "hot", en: "Turkish Coffee", ar: "قهوة تركية", m: 3000, l: 5000 },
  { id: "v60", cat: "specialty", en: "V60", ar: "V60", desc: "spec_v60" },
  { id: "chemex", cat: "specialty", en: "Chemex", ar: "كيمكس", desc: "spec_chemex" },
  { id: "cold-brew", cat: "specialty", en: "Cold Brew", ar: "كولد برو", desc: "spec_cold" },
  { id: "mocha-frappe", cat: "frappe", en: "Mocha Frappe", ar: "موكا فرابي", m: 5000, l: 6000, darkWhite: true },
  { id: "caramel-frappe", cat: "frappe", en: "Caramel Frappe", ar: "كراميل فرابي", m: 5000, l: 6000 },
  { id: "pistachio-frappe", cat: "frappe", en: "Pistachio Frappe", ar: "بستاشيو فرابي", m: 5000, l: 6000 },
  { id: "salted-caramel-frappe", cat: "frappe", en: "Salted Caramel Frappe", ar: "كراميل مملح فرابي", m: 5000, l: 6000 },
  { id: "orange-juice", cat: "juice", en: "Orange Juice", ar: "عصير برتقال", price: 4500 },
  { id: "lemon-juice", cat: "juice", en: "Lemon Juice", ar: "عصير ليمون", price: 4500 }
];

/* The language currently shown ("en" or "ar") and the menu filter currently chosen */
var currentLanguage = "en";
var activeFilter = "all";

/* Returns the text for a key in the current language */
function t(key) {
  return translations[currentLanguage][key];
}

/* ---------- 3. LANGUAGE SWITCHING ---------- */

/* Reads the saved language from localStorage (the try/catch protects us
   if the browser blocks storage) */
function getSavedLanguage() {
  try {
    var saved = localStorage.getItem("language525");
    if (saved === "ar" || saved === "en") {
      return saved;
    }
  } catch (error) {
    // storage is not available: use the default
  }
  return "en";
}

/* Changes language without reloading the page */
function setLanguage(lang) {
  currentLanguage = lang;

  // 1. Set the language and the direction (right-to-left for Arabic)
  document.documentElement.lang = lang;
  document.documentElement.dir = (lang === "ar") ? "rtl" : "ltr";

  // 2. Remember the choice so the other pages use it too
  try {
    localStorage.setItem("language525", lang);
  } catch (error) {
    // ignore: the language still changes on this page
  }

  // 3. Replace all the text
  translatePage();
}

/* Goes through the page and replaces text, image descriptions and labels */
function translatePage() {
  var i;

  // text of elements marked data-i18n
  var textElements = document.querySelectorAll("[data-i18n]");
  for (i = 0; i < textElements.length; i++) {
    textElements[i].textContent = t(textElements[i].getAttribute("data-i18n"));
  }

  // alt text of images marked data-i18n-alt
  var altElements = document.querySelectorAll("[data-i18n-alt]");
  for (i = 0; i < altElements.length; i++) {
    altElements[i].setAttribute("alt", t(altElements[i].getAttribute("data-i18n-alt")));
  }

  // aria-label of elements marked data-i18n-aria (for screen readers)
  var ariaElements = document.querySelectorAll("[data-i18n-aria]");
  for (i = 0; i < ariaElements.length; i++) {
    ariaElements[i].setAttribute("aria-label", t(ariaElements[i].getAttribute("data-i18n-aria")));
  }

  // the browser tab title, taken from <body data-page="home"> and so on
  var page = document.body.getAttribute("data-page");
  document.title = t("title_" + page);

  // the menu cards are built by JavaScript, so build them again
  renderMenu();

  // old form messages were written in the previous language: remove them
  clearFormMessages();
}

/* The language button toggles between the two languages */
function initLanguageButton() {
  var button = document.getElementById("langBtn");
  button.addEventListener("click", function () {
    setLanguage(currentLanguage === "en" ? "ar" : "en");
  });
}

/* ---------- 4. MOBILE NAVIGATION ---------- */
function initNavigation() {
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("siteNav");

  // open or close the menu when the hamburger is pressed
  toggle.addEventListener("click", function () {
    var isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  // close the menu after choosing a link
  var links = nav.querySelectorAll("a");
  for (var i = 0; i < links.length; i++) {
    links[i].addEventListener("click", function () {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  }
}

/* ---------- 5. MENU: CARDS AND FILTERING ---------- */

/* Writes a number with a thousands separator: 4500 becomes "4,500" */
function formatNumber(number) {
  return number.toLocaleString("en-US");
}

/* Builds one small price box, for example  M  4,500 IQD */
function buildPriceBox(label, value) {
  var box = document.createElement("div");
  box.className = "price";

  var labelSpan = document.createElement("span");
  labelSpan.className = "price-label";
  labelSpan.textContent = label;

  var valueSpan = document.createElement("span");
  valueSpan.className = "price-value";
  valueSpan.textContent = formatNumber(value) + " " + t("iqd");

  box.appendChild(labelSpan);
  box.appendChild(valueSpan);
  return box;
}

/* Builds the card for one drink */
function buildCard(item) {
  var otherLanguage = (currentLanguage === "en") ? "ar" : "en";

  var card = document.createElement("article");
  card.className = "menu-card";

  // drink name in the current language
  var name = document.createElement("h3");
  name.textContent = item[currentLanguage];
  card.appendChild(name);

  // the same name in the other language, smaller
  var otherName = document.createElement("p");
  otherName.className = "menu-card-alt";
  otherName.lang = otherLanguage;
  otherName.textContent = item[otherLanguage];
  card.appendChild(otherName);

  // optional description (used by the specialty coffee methods)
  if (item.desc) {
    var description = document.createElement("p");
    description.className = "menu-card-desc";
    description.textContent = t(item.desc);
    card.appendChild(description);
  }

  // badges: "Dark or White" and "New"
  if (item.darkWhite || item.isNew) {
    var badges = document.createElement("div");
    badges.className = "badges";
    if (item.darkWhite) {
      var darkWhite = document.createElement("span");
      darkWhite.className = "badge";
      darkWhite.textContent = t("dark_white");
      badges.appendChild(darkWhite);
    }
    if (item.isNew) {
      var newBadge = document.createElement("span");
      newBadge.className = "badge badge-new";
      newBadge.textContent = t("badge_new");
      badges.appendChild(newBadge);
    }
    card.appendChild(badges);
  }

  // prices: M and/or L, or one single price, or "not listed"
  var prices = document.createElement("div");
  prices.className = "prices";
  if (item.m) {
    prices.appendChild(buildPriceBox("M", item.m));
  }
  if (item.l) {
    prices.appendChild(buildPriceBox("L", item.l));
  }
  if (item.price) {
    prices.appendChild(buildPriceBox(t("price_label"), item.price));
  }
  if (!item.m && !item.l && !item.price) {
    var notListed = document.createElement("div");
    notListed.className = "price price-na";
    notListed.textContent = t("price_na");
    prices.appendChild(notListed);
  }
  card.appendChild(prices);

  return card;
}

/* The two extras printed under the hot drinks on the official menu */
function buildExtras() {
  var extras = document.createElement("div");
  extras.className = "extras";

  var shot = document.createElement("span");
  shot.innerHTML = "<strong></strong> ";
  shot.querySelector("strong").textContent = t("extra_shot");
  shot.appendChild(document.createTextNode(formatNumber(750) + " " + t("iqd")));

  var milk = document.createElement("span");
  milk.innerHTML = "<strong></strong> ";
  milk.querySelector("strong").textContent = t("alt_milk");
  milk.appendChild(document.createTextNode(formatNumber(1250) + " " + t("iqd")));

  extras.appendChild(shot);
  extras.appendChild(milk);
  return extras;
}

/* Builds the whole menu: one section per category */
function renderMenu() {
  var list = document.getElementById("menuList");
  if (!list) {
    return; // this page has no menu
  }
  list.innerHTML = "";

  for (var c = 0; c < menuCategories.length; c++) {
    var category = menuCategories[c];

    var group = document.createElement("section");
    group.className = "menu-group fade-in";
    group.setAttribute("data-category", category);
    group.setAttribute("aria-labelledby", "cat-" + category);

    var heading = document.createElement("h2");
    heading.id = "cat-" + category;
    heading.textContent = t("cat_" + category);
    group.appendChild(heading);

    if (category === "specialty") {
      var note = document.createElement("p");
      note.className = "menu-note";
      note.textContent = t("specialty_note");
      group.appendChild(note);
    }

    var grid = document.createElement("div");
    grid.className = "menu-grid";
    for (var i = 0; i < menuItems.length; i++) {
      if (menuItems[i].cat === category) {
        grid.appendChild(buildCard(menuItems[i]));
      }
    }
    group.appendChild(grid);

    if (category === "hot") {
      group.appendChild(buildExtras());
    }

    list.appendChild(group);
  }

  applyFilter(activeFilter);
}

/* Shows only the chosen category (or all of them) */
function applyFilter(filter) {
  activeFilter = filter;
  var groups = document.querySelectorAll(".menu-group");
  for (var i = 0; i < groups.length; i++) {
    var show = (filter === "all") || (groups[i].getAttribute("data-category") === filter);
    groups[i].hidden = !show;
  }
}

/* Connects the filter buttons */
function initMenuFilters() {
  var buttons = document.querySelectorAll(".filter-btn");
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", function () {
      // mark only the clicked button as pressed
      for (var j = 0; j < buttons.length; j++) {
        buttons[j].setAttribute("aria-pressed", "false");
      }
      this.setAttribute("aria-pressed", "true");
      applyFilter(this.getAttribute("data-filter"));
    });
  }
}

/* ---------- 6. CONTACT FORM VALIDATION ---------- */

/* A simple email check: text, one @, text, a dot, text, and no spaces */
function isValidEmail(value) {
  var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(value);
}

/* Shows an error under one field */
function showFieldError(fieldId, messageKey) {
  document.getElementById(fieldId).classList.add("invalid");
  document.getElementById(fieldId).setAttribute("aria-invalid", "true");
  document.getElementById(fieldId + "Error").textContent = t(messageKey);
}

/* Removes all errors and the big message above the button */
function clearFormMessages() {
  var form = document.getElementById("contactForm");
  if (!form) {
    return; // this page has no form
  }
  var fields = form.querySelectorAll("input, textarea");
  for (var i = 0; i < fields.length; i++) {
    fields[i].classList.remove("invalid");
    fields[i].removeAttribute("aria-invalid");
    document.getElementById(fields[i].id + "Error").textContent = "";
  }
  var message = document.getElementById("formMessage");
  message.hidden = true;
  message.textContent = "";
}

function initContactForm() {
  var form = document.getElementById("contactForm");
  if (!form) {
    return;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();   // stop the browser from sending the form
    clearFormMessages();

    var isValid = true;
    var firstInvalid = null;

    var name = document.getElementById("name");
    var email = document.getElementById("email");
    var subject = document.getElementById("subject");
    var message = document.getElementById("message");

    // empty fields: trim() removes spaces so "   " counts as empty
    if (name.value.trim() === "") {
      showFieldError("name", "err_name");
      isValid = false;
      firstInvalid = firstInvalid || name;
    }

    // email: first empty, then format
    if (email.value.trim() === "") {
      showFieldError("email", "err_email_empty");
      isValid = false;
      firstInvalid = firstInvalid || email;
    } else if (!isValidEmail(email.value.trim())) {
      showFieldError("email", "err_email_invalid");
      isValid = false;
      firstInvalid = firstInvalid || email;
    }

    if (subject.value.trim() === "") {
      showFieldError("subject", "err_subject");
      isValid = false;
      firstInvalid = firstInvalid || subject;
    }

    if (message.value.trim() === "") {
      showFieldError("message", "err_message");
      isValid = false;
      firstInvalid = firstInvalid || message;
    }

    // result message
    var result = document.getElementById("formMessage");
    result.hidden = false;
    if (isValid) {
      result.className = "form-message success";
      result.textContent = t("form_ok");
      form.reset();
    } else {
      result.className = "form-message error";
      result.textContent = t("form_bad");
      firstInvalid.focus();   // move the cursor to the first problem
    }
  });
}

/* ---------- 7. WI-FI PASSWORD COPY BUTTON ---------- */
function initWifiCopy() {
  var button = document.getElementById("copyWifi");
  if (!button) {
    return;
  }
  var status = document.getElementById("copyStatus");

  button.addEventListener("click", function () {
    var password = document.getElementById("wifiPassword").textContent;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(password).then(function () {
        status.textContent = t("wifi_copied");
      }, function () {
        status.textContent = t("wifi_copy_failed");
      });
    } else {
      status.textContent = t("wifi_copy_failed");
    }
  });
}

/* ---------- 8. SCROLL REVEAL, BACK-TO-TOP, SMOOTH SCROLLING ---------- */

/* True when the visitor asked their device for less animation */
function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* Elements with class "reveal" fade in when they enter the screen */
function initScrollReveal() {
  var items = document.querySelectorAll(".reveal");
  var i;

  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
    for (i = 0; i < items.length; i++) {
      items[i].classList.add("visible");
    }
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    for (var j = 0; j < entries.length; j++) {
      if (entries[j].isIntersecting) {
        entries[j].target.classList.add("visible");
        observer.unobserve(entries[j].target);   // only animate once
      }
    }
  }, { threshold: 0.15 });

  for (i = 0; i < items.length; i++) {
    observer.observe(items[i]);
  }
}

/* The round button that scrolls back to the top */
function initBackToTop() {
  var button = document.getElementById("backToTop");

  window.addEventListener("scroll", function () {
    if (window.scrollY > 400) {
      button.classList.add("show");
    } else {
      button.classList.remove("show");
    }
  });

  button.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  });
}

/* Links that start with # (like the skip link) scroll smoothly */
function initSmoothScroll() {
  var links = document.querySelectorAll('a[href^="#"]');
  for (var i = 0; i < links.length; i++) {
    links[i].addEventListener("click", function (event) {
      var target = document.querySelector(this.getAttribute("href"));
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
        target.focus({ preventScroll: true });
      }
    });
  }
}

/* ---------- 9. PHOTO GALLERY (LIGHTBOX) ---------- */
function initGallery() {
  var lightbox = document.getElementById("lightbox");
  if (!lightbox) {
    return;
  }
  var bigImage = document.getElementById("lightboxImg");
  var closeButton = document.getElementById("lightboxClose");
  var items = document.querySelectorAll(".gallery-item");

  function closeLightbox() {
    lightbox.hidden = true;
  }

  // clicking a small photo shows it large
  for (var i = 0; i < items.length; i++) {
    items[i].addEventListener("click", function () {
      var small = this.querySelector("img");
      bigImage.src = small.src;
      bigImage.alt = small.alt;
      lightbox.hidden = false;
      closeButton.focus();
    });
  }

  closeButton.addEventListener("click", closeLightbox);

  // clicking the dark background also closes it
  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  // the Escape key closes it
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeLightbox();
    }
  });
}

/* ---------- 10. START-UP ---------- */
document.addEventListener("DOMContentLoaded", function () {
  document.documentElement.classList.add("js");   // tells the CSS that JavaScript works

  initLanguageButton();
  initNavigation();
  initMenuFilters();
  initContactForm();
  initWifiCopy();
  initScrollReveal();
  initBackToTop();
  initSmoothScroll();
  initGallery();

  // finally, apply the saved language (this also builds the menu)
  setLanguage(getSavedLanguage());
});
