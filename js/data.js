// ===== بيانات المكتبة =====
// هون كل كتب الجامعة. لإضافة كتاب: انسخي سطر واحد وغيّري القيم.
// id: رقم فريد | title: عنوان الكتاب | category: التصنيف
// tone: رقم من 1 إلى 8 بيحدد لون الغلاف | available: true متوفر، false معار
// author: اسم المؤلف (اختياري، إذا ما انكتب بيظهر "جامعة الأقصى")

const BOOKS = [
  { id: 1, title: "مقدمة في نظم معلومات إدارية", category: "إدارة وأعمال", tone: 6, available: true },
  { id: 2, title: "أساسيات البرمجة للأعمال 1", category: "برمجة وتطبيقات", tone: 2, available: true },
  { id: 3, title: "إدارة الشبكات وأمن المعلومات", category: "شبكات وأمن", tone: 7, available: true },
  { id: 4, title: "تجربة المستخدم وتصميم الواجهات", category: "تصميم وويب", tone: 4, available: true },
  { id: 5, title: "الرياضيات المنفصلة ومنطق الحاسوب", category: "أسس ومنهجية", tone: 1, available: true },
  { id: 6, title: "التسويق الإلكتروني", category: "أعمال إلكترونية", tone: 5, available: true },
  { id: 7, title: "تصميم وإدارة مواقع الإنترنت 1", category: "تصميم وويب", tone: 3, available: true },
  { id: 8, title: "الوسائط المتعددة 1", category: "تصميم وويب", tone: 8, available: true },
  { id: 9, title: "نظم إدارة قواعد البيانات", category: "بيانات وقواعد", tone: 6, available: true },
  { id: 10, title: "الإدارة الإلكترونية للموارد البشرية", category: "أعمال إلكترونية", tone: 2, available: true },
  { id: 11, title: "برمجة تطبيقات الهواتف الذكية", category: "برمجة وتطبيقات", tone: 7, available: true },
  { id: 12, title: "تنقيب البيانات لذكاء الأعمال", category: "بيانات وقواعد", tone: 4, available: true },
  { id: 13, title: "مناهج البحث العلمي في نظم المعلومات", category: "أسس ومنهجية", tone: 3, available: true },
  { id: 14, title: "العمل الحر عبر الإنترنت", category: "أعمال إلكترونية", tone: 1, available: true },
  { id: 15, title: "دراسة الجدوى الاقتصادية الإلكترونية", category: "أعمال إلكترونية", tone: 8, available: true },
  { id: 16, title: "إدارة المنظمات الرقمية", category: "إدارة وأعمال", tone: 5, available: true },
  { id: 17, title: "تطبيقات إلكترونية في إدارة المشاريع", category: "إدارة وأعمال", tone: 2, available: true },
  { id: 18, title: "موضوعات مختارة في النظم الإدارية والتجارية", category: "إدارة وأعمال", tone: 7, available: true }
];