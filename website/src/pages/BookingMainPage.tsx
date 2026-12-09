import { Link } from "react-router";
import { Shield, Home, Users, Building2, Castle, Clock, ChevronLeft } from "lucide-react";
import { services } from "../data/services";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const iconMap: Record<string, any> = {
  Home,
  Users,
  Building2,
  Castle,
  Clock,
};

export function BookingMainPage() {
  const serviceImages = [
    "https://images.unsplash.com/photo-1550521915-1b993f1d7b15?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob21lJTIwc2VjdXJpdHklMjB0cmF2ZWx8ZW58MXx8fHwxNzY5MzUxODkzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", // حراسة منزلية أثناء السفر
    "https://images.unsplash.com/photo-1762337017371-d3846848950a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXNpZGVudGlhbCUyMGhvdXNlJTIwdmFjYXRpb258ZW58MXx8fHwxNzY5MzUxODk3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", // حراسة خلال المناسبات
    "https://images.unsplash.com/photo-1760866613530-e3e09e013c42?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcGFydG1lbnQlMjBidWlsZGluZyUyMHNlY3VyaXR5fGVufDF8fHx8MTc2OTM1MTg5NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", // حراسة الشقق السكنية
    "https://images.unsplash.com/photo-1598635031829-4bfae29d33eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB2aWxsYSUyMGV4dGVyaW9yfGVufDF8fHx8MTc2OTMxNjQyNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", // حراسة الفلل والقصور
    "https://images.unsplash.com/photo-1707733260992-73ff6dbed163?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob21lJTIwc2VjdXJpdHl8ZW58MXx8fHwxNzY5MjUwMjUxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", // حراسة قصيرة المدة
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
        <div className="max-w-md mx-auto px-4 py-6">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-8 h-8" />
            <div>
              <h1 className="text-3xl font-bold">خدمات الحراسة</h1>
              <p className="text-blue-100 text-sm">اختر الخدمة المناسبة لك</p>
            </div>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-md mx-auto px-4 py-6">
        <div className="space-y-4">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <Link
                key={service.id}
                to={`/booking/${service.id}`}
                className="block bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all transform hover:scale-[1.02]"
              >
                <div className="relative h-48 bg-gradient-to-br from-blue-100 to-indigo-100">
                  <ImageWithFallback
                    src={serviceImages[index]}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  
                  {/* Service Icon */}
                  <div className="absolute top-4 right-4 w-14 h-14 bg-white/95 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
                    <Icon className="w-7 h-7 text-blue-600" />
                  </div>

                  {/* Price Badge */}
                  <div className="absolute bottom-4 left-4 bg-blue-600 text-white px-4 py-2 rounded-xl shadow-lg">
                    <p className="text-xs opacity-90">يبدأ من</p>
                    <p className="text-xl font-bold">{service.basePrice} ريال</p>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-bold text-gray-900">
                      {service.title}
                    </h3>
                    <ChevronLeft className="w-6 h-6 text-gray-400 flex-shrink-0 transform rotate-180" />
                  </div>

                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features */}
                  <div className="grid grid-cols-2 gap-2">
                    {service.features.slice(0, 4).map((feature, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 text-sm text-gray-700"
                      >
                        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                        <span className="text-xs">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Pricing Info */}
                  <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between text-sm">
                    <span className="text-gray-600">السعر بالساعة</span>
                    <span className="font-bold text-blue-600">
                      {service.pricePerHour} ريال/ساعة
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Info Card */}
        <div className="mt-6 bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-2xl p-6">
          <h3 className="font-bold text-gray-900 mb-3 text-lg">
            كيفية الحجز؟
          </h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                1
              </div>
              <p className="text-sm text-gray-700 pt-1">
                اختر الخدمة المناسبة لاحتياجاتك
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                2
              </div>
              <p className="text-sm text-gray-700 pt-1">
                حدد التاريخ والمدة والعنوان
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                3
              </div>
              <p className="text-sm text-gray-700 pt-1">
                أكد الحجز وسنتواصل معك فوراً
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}