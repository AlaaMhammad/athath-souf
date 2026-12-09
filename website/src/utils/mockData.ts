import { Booking } from "./booking";

// Create demo bookings for the demo account
export const createDemoBookings = (userId: string): Booking[] => {
  const today = new Date();
  const bookings: Booking[] = [
    {
      id: "BK1001",
      serviceId: "residential",
      serviceTitle: "حراسة منزلية",
      userId: userId,
      date: new Date(today.getTime() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 2 days from now
      duration: 8,
      address: "الرياض، حي النخيل، شارع الملك عبدالعزيز، مبنى رقم 123",
      notes: "يرجى التواصل قبل الحضور بساعة",
      totalPrice: 350,
      status: "confirmed",
      createdAt: new Date(today.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1002",
      serviceId: "event",
      serviceTitle: "حراسة الفعاليات",
      userId: userId,
      date: new Date(today.getTime() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 5 days from now
      duration: 12,
      address: "جدة، حي الروضة، قاعة الأفراح الكبرى",
      notes: "فعالية كبيرة - نحتاج 3 حراس",
      totalPrice: 900,
      status: "confirmed",
      createdAt: new Date(today.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1003",
      serviceId: "office",
      serviceTitle: "حراسة المكاتب",
      userId: userId,
      date: new Date(today.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 2 days ago
      duration: 24,
      address: "الدمام، شارع الأمير محمد، برج الأعمال - الطابق 5",
      notes: "خدمة ممتازة، شكراً لكم",
      totalPrice: 920,
      status: "completed",
      createdAt: new Date(today.getTime() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1004",
      serviceId: "villa",
      serviceTitle: "حراسة الفلل",
      userId: userId,
      date: new Date(today.getTime() + 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // tomorrow
      duration: 12,
      address: "الرياض، حي الياسمين، فيلا رقم 45",
      notes: "فيلا كبيرة - يفضل خبرة في حراسة الفلل",
      totalPrice: 730,
      status: "confirmed",
      createdAt: new Date(today.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1005",
      serviceId: "temporary",
      serviceTitle: "حراسة مؤقتة",
      userId: userId,
      date: new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 7 days ago
      duration: 4,
      address: "مكة المكرمة، حي العزيزية، شارع إبراهيم الخليل",
      notes: "حراسة مؤقتة لمدة 4 ساعات فقط",
      totalPrice: 240,
      status: "completed",
      createdAt: new Date(today.getTime() - 15 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1006",
      serviceId: "residential",
      serviceTitle: "حراسة منزلية",
      userId: userId,
      date: new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      duration: 12,
      address: "المدينة المنورة، حي السلام، شارع الملك فهد",
      notes: "منزل كبير - حارسين إن أمكن",
      totalPrice: 450,
      status: "confirmed",
      createdAt: new Date(today.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1007",
      serviceId: "event",
      serviceTitle: "حراسة الفعاليات",
      userId: userId,
      date: new Date(today.getTime() + 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      duration: 8,
      address: "الخبر، كورنيش الخبر، مركز المعارض",
      notes: "معرض تجاري - يحتاج مراقبة مداخل ومخارج",
      totalPrice: 700,
      status: "confirmed",
      createdAt: new Date(today.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1008",
      serviceId: "office",
      serviceTitle: "حراسة المكاتب",
      userId: userId,
      date: new Date(today.getTime() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      duration: 16,
      address: "الرياض، شارع العليا، برج المملكة - الطابق 12",
      notes: "مكتب شركة كبرى",
      totalPrice: 680,
      status: "confirmed",
      createdAt: new Date(today.getTime() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1009",
      serviceId: "villa",
      serviceTitle: "حراسة الفلل",
      userId: userId,
      date: new Date(today.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      duration: 24,
      address: "جدة، حي الشاطئ، فيلا البحر",
      notes: "خدمة ممتازة - سنحجز مرة أخرى",
      totalPrice: 1210,
      status: "completed",
      createdAt: new Date(today.getTime() - 20 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1010",
      serviceId: "temporary",
      serviceTitle: "حراسة مؤقتة",
      userId: userId,
      date: new Date(today.getTime() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      duration: 6,
      address: "أبها، حي المنسك، شارع الجامع��",
      notes: "حراسة أثناء السفر",
      totalPrice: 310,
      status: "confirmed",
      createdAt: new Date().toISOString(),
    },
    {
      id: "BK1011",
      serviceId: "residential",
      serviceTitle: "حراسة منزلية",
      userId: userId,
      date: new Date(today.getTime() - 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      duration: 8,
      address: "الطائف، حي شهار، طريق الملك فيصل",
      notes: "",
      totalPrice: 350,
      status: "completed",
      createdAt: new Date(today.getTime() - 25 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1012",
      serviceId: "event",
      serviceTitle: "حراسة الفعاليات",
      userId: userId,
      date: new Date(today.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      duration: 10,
      address: "الرياض، حي السفارات، قصر المؤتمرات",
      notes: "مؤتمر دولي - احترافية عالية",
      totalPrice: 800,
      status: "completed",
      createdAt: new Date(today.getTime() - 12 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ];

  return bookings;
};

export const initializeDemoData = (userId: string): void => {
  // Always create fresh demo bookings for demo account
  if (userId === "demo@athathsouf.shop") {
    const demoBookings = createDemoBookings(userId);
    localStorage.setItem("bookings", JSON.stringify(demoBookings));
  } else {
    // For new users, check if bookings exist
    const existingBookings = localStorage.getItem("bookings");
    if (!existingBookings || existingBookings === "[]") {
      const demoBookings = createDemoBookings(userId);
      localStorage.setItem("bookings", JSON.stringify(demoBookings));
    }
  }
};