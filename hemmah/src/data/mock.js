const img = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=700&q=70`;

export const services = [
  {
    id: 1,
    title: 'التسجيل للأطفال والكبار',
    text: 'برامج تدريبية لكل الأعمار بإشراف مدربين معتمدين.',
    icon: '👥',
    to: '/register',
  },
  {
    id: 2,
    title: 'حجز الملاعب',
    text: 'احجز ملعبك بأوقات مرنة وأسعار واضحة.',
    icon: '📅',
    to: '/fields',
  },
  {
    id: 3,
    title: 'المسابقات والبطولات',
    text: 'دوريات وبطولات منظمة على مدار السنة.',
    icon: '🏆',
    to: '/tournaments',
  },
  {
    id: 4,
    title: 'المتجر الرياضي',
    text: 'ملابس ومعدات رياضية بجودة عالية.',
    icon: '🛍️',
    to: '/store',
  },
  {
    id: 5,
    title: 'الكافتيريا',
    text: 'مشروبات منعشة ووجبات صحية للّاعبين والزوّار.',
    icon: '☕',
    to: '/cafeteria',
  },
];

export const stats = [
  { id: 1, value: '12+', label: 'سنة خبرة' },
  { id: 2, value: '3', label: 'ملاعب مجهزة' },
  { id: 3, value: '450+', label: 'لاعب مسجل' },
];

export const matches = [
  { id: 1, day: 12, month: 'ديسمبر', teams: 'أكاديمية همة ضد نادي النجمة', time: '6:00 م', tag: 'قادمة' },
  { id: 2, day: 13, month: 'ديسمبر', teams: 'فريق همة الأول ضد شبور المدينة', time: '8:00 م', tag: 'ودية' },
  { id: 3, day: 15, month: 'ديسمبر', teams: 'ناشئو همة ضد أبطال المستقبل', time: '5:00 م', tag: 'دوري' },
];

export const achievements = [
  { id: 1, title: 'بطولة الناشئين 2026', text: 'المركز الأول في بطولة الناشئين على مستوى المحافظة.' },
  { id: 2, title: 'تأهل لنهائي الأكاديميات', text: 'فريق تحت 14 سنة يتأهل لنهائي دوري الأكاديميات.' },
 
];

export const menuCategories = ['الكل', 'وجبات', 'سندويشات', 'مشروبات', 'حلويات'];

export const menuItems = [
  { id: 1, name: 'طبق الدجاج المشوي', category: 'وجبات', price: 24, desc: 'صدر دجاج مشوي مع خضار وأرز بالزعفران.', image: '/images/chicken.jpg' },
  { id: 2, name: 'ساندويش كلوب', category: 'سندويشات', price: 18, desc: 'خبز محمص مع دجاج وجبنة وخضار طازجة.', image: '/images/club.jpg' },
  { id: 3, name: 'سموذي الفواكه', category: 'مشروبات', price: 12, desc: 'مزيج فواكه موسمية مع الزبادي.', image:'/images/smoothie.jpg' },
  { id: 4, name: 'قهوة لاتيه', category: 'مشروبات', price: 10, desc: 'إسبريسو مع حليب مبخر.', image:'/images/latte.jpg' },
  { id: 5, name: 'طبق فواكه', category: 'حلويات', price: 15, desc: 'تشكيلة فواكه طازجة مقطعة.', image:'/images/fruits.jpg' },
  { id: 6, name: 'سلطة بروتين', category: 'وجبات', price: 20, desc: 'سلطة خضار مع بيض وتونة وحمص.', image:'/images/salad.jpg'},
];

// بيانات تواصل وهمية للعرض فقط، بدّلوها ببيانات المركز الحقيقية
export const contactInfo = {
  phone: '0599 000 000',
  email: 'info@hemmah-fc.example',
  address: 'نابلس، شارع رفيديا، مجمع همة الرياضي',
  hours: 'يومياً: 4:00 م – 12:00 ص',
};

export const socialLinks = [
  { label: 'إنستغرام', href: '#' },
  { label: 'فيسبوك', href: '#' },
  { label: 'واتساب', href: '#' },
];
