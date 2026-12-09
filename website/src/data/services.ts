export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  basePrice: number;
  pricePerHour: number;
  image: string;
  features: string[];
}

export const services: Service[] = [
  {
    id: "residential",
    title: "حراسة منزلية أثناء السفر",
    description: "حارس أمن محترف لحماية منزلك طوال فترة سفرك",
    icon: "Home",
    basePrice: 150,
    pricePerHour: 25,
    image: "security guard residential",
    features: [
      "حارس أمن مدرب ومعتمد",
      "مراقبة 24/7 طوال فترة السفر",
      "تقارير يومية وصور للمنزل",
      "تأمين شامل على الممتلكات",
    ],
  },
  {
    id: "event",
    title: "حراسة خلال المناسبات",
    description: "حماية منزلك خلال المناسبات العائلية أو السفر الطارئ",
    icon: "Users",
    basePrice: 300,
    pricePerHour: 50,
    image: "security guard event",
    features: [
      "فريق أمن محترف",
      "تغطية أمنية شاملة",
      "كاميرات مراقبة متنقلة",
      "تأمين كامل للمنزل",
    ],
  },
  {
    id: "office",
    title: "حراسة الشقق السكنية",
    description: "حراسة متخصصة للشقق والوحدات السكنية أثناء غيابك",
    icon: "Building2",
    basePrice: 200,
    pricePerHour: 30,
    image: "office security guard",
    features: [
      "حراسة احترافية للشقق",
      "إدارة الدخول والخروج",
      "مراقبة الكاميرات عن بعد",
      "تقارير أمنية دورية",
    ],
  },
  {
    id: "villa",
    title: "حراسة الفلل والقصور",
    description: "خدمة حراسة فاخرة للفلل والقصور خلال السفر",
    icon: "Castle",
    basePrice: 250,
    pricePerHour: 40,
    image: "villa security guard",
    features: [
      "حراس أمن VIP مدربون",
      "نظام مراقبة متقدم 24/7",
      "جولات أمنية منتظمة",
      "خدمة راقية وسرية تامة",
    ],
  },
  {
    id: "temporary",
    title: "حراسة قصيرة المدة",
    description: "حراسة سريعة للسفر المفاجئ أو الرحلات القصيرة",
    icon: "Clock",
    basePrice: 100,
    pricePerHour: 35,
    image: "temporary security",
    features: [
      "حجز فوري وتنفيذ سريع",
      "مثالي للرحلات القصيرة",
      "مرونة في المواعيد",
      "خدمة طوارئ متاحة",
    ],
  },
];