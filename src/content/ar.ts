import type { SiteContent } from './types'

export const ar: SiteContent = {
  meta: {
    title: 'إس إف جي سي أو تيك | حلول تقنية',
    description:
      'شركة إس إف جي سي أو تيك — شركة تقنية في الظهران تبني حلولاً تقنية موثوقة للشركات في مختلف أنحاء المملكة.',
    ogLocale: 'ar_SA',
  },
  nav: {
    home: 'الرئيسية',
    services: 'الخدمات',
    about: 'من نحن',
    process: 'كيف نعمل',
    contact: 'تواصل معنا',
    cta: 'تواصل معنا',
    skipToContent: 'تجاوز إلى المحتوى',
    openMenu: 'فتح القائمة',
    closeMenu: 'إغلاق القائمة',
    switchTo: 'English',
    switchToShort: 'EN',
  },
  hero: {
    eyebrow: 'حلول تقنية',
    headline: 'تقنية يُعتمد عليها، تُبنى بدقة.',
    brandLine: 'نبني تقنية موثوقة للشركات في مختلف أنحاء المملكة.',
    primaryCta: 'تواصل معنا',
    secondaryCta: 'استعرض خدماتنا',
  },
  services: {
    eyebrow: 'الخدمات',
    title: 'ما نقدمه',
    intro: 'TODO: مقدمة قصيرة عن خدمات الشركة.',
    items: [
      {
        icon: 'code',
        title: 'TODO: عنوان الخدمة',
        description: 'TODO: وصف الخدمة في جملة أو جملتين.',
      },
      {
        icon: 'cloud',
        title: 'TODO: عنوان الخدمة',
        description: 'TODO: وصف الخدمة في جملة أو جملتين.',
      },
      {
        icon: 'shield',
        title: 'TODO: عنوان الخدمة',
        description: 'TODO: وصف الخدمة في جملة أو جملتين.',
      },
      {
        icon: 'network',
        title: 'TODO: عنوان الخدمة',
        description: 'TODO: وصف الخدمة في جملة أو جملتين.',
      },
      {
        icon: 'cpu',
        title: 'TODO: عنوان الخدمة',
        description: 'TODO: وصف الخدمة في جملة أو جملتين.',
      },
      {
        icon: 'headset',
        title: 'TODO: عنوان الخدمة',
        description: 'TODO: وصف الخدمة في جملة أو جملتين.',
      },
    ],
  },
  about: {
    eyebrow: 'من نحن',
    title: 'لماذا إس إف جي سي أو تيك',
    paragraphs: [
      'TODO: فقرة تعريفية عن الشركة: من نحن، ومتى تأسسنا، ولمن نعمل.',
      'TODO: فقرة ثانية عن منهجيتنا وما يميّز طريقة عملنا.',
    ],
    points: [
      { title: 'TODO: نقطة تميّز', description: 'TODO: شرح مختصر.' },
      { title: 'TODO: نقطة تميّز', description: 'TODO: شرح مختصر.' },
      { title: 'TODO: نقطة تميّز', description: 'TODO: شرح مختصر.' },
    ],
  },
  process: {
    eyebrow: 'كيف نعمل',
    title: 'من المُدخل إلى المُخرج',
    intro: 'TODO: جملة تمهيدية عن منهجية العمل في أربع خطوات.',
    inputLabel: 'مُدخل',
    outputLabel: 'مُخرج',
    steps: [
      { title: 'TODO: الاستكشاف', description: 'TODO: وصف الخطوة الأولى.' },
      { title: 'TODO: التصميم', description: 'TODO: وصف الخطوة الثانية.' },
      { title: 'TODO: التنفيذ', description: 'TODO: وصف الخطوة الثالثة.' },
      { title: 'TODO: التسليم والدعم', description: 'TODO: وصف الخطوة الرابعة.' },
    ],
  },
  contact: {
    eyebrow: 'تواصل معنا',
    title: 'لنتحدث عن مشروعك',
    intro: 'TODO: جملة ترحيبية قصيرة تدعو للتواصل.',
    phoneLabel: 'الهاتف',
    whatsappLabel: 'واتساب',
    whatsappCta: 'راسلنا على واتساب',
    addressLabel: 'العنوان',
    form: {
      title: 'أرسل رسالة',
      name: 'الاسم',
      email: 'البريد الإلكتروني',
      phone: 'رقم الجوال',
      phoneOptional: 'اختياري',
      message: 'الرسالة',
      submit: 'إرسال',
      sending: 'جارٍ الإرسال…',
      success: 'شكراً لك. تم استلام رسالتك وسنتواصل معك قريباً.',
      errors: {
        required: 'هذا الحقل مطلوب.',
        email: 'يرجى إدخال بريد إلكتروني صحيح.',
        phone: 'يرجى إدخال رقم جوال صحيح.',
        minMessage: 'يرجى كتابة رسالة لا تقل عن 10 أحرف.',
      },
    },
  },
  footer: {
    descriptor: 'شركة تقنية',
    navTitle: 'الموقع',
    registryTitle: 'بيانات الشركة',
    contactTitle: 'التواصل',
    rights: 'جميع الحقوق محفوظة.',
  },
  notFound: {
    code: '404',
    title: 'الصفحة غير موجودة',
    text: 'الرابط الذي اتبعته غير صحيح أو تم نقل الصفحة.',
    back: 'العودة إلى الرئيسية',
  },
}
