import { Link } from "react-router";
import { Shield, Star, TrendingUp, Award, Bell, Search, ChevronLeft, Home, Users, Building2, User } from "lucide-react";
import { getCurrentUser } from "../utils/auth";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function HomePage() {
  const user = getCurrentUser();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
        <div className="max-w-md mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold mb-1">athath souf</h1>
              <p className="text-blue-100">حراسة منزلك أثناء سفرك</p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-white" />
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4">
            <p className="text-blue-100 text-sm mb-1">مرحباً،</p>
            <p className="text-xl font-semibold">{user?.name}</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-md mx-auto px-4 -mt-6 mb-6">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-xl shadow-md p-4 text-center">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <Star className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-2xl font-bold text-gray-900">4.9</p>
            <p className="text-xs text-gray-500">التقييم</p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-4 text-center">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <TrendingUp className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-2xl font-bold text-gray-900">500+</p>
            <p className="text-xs text-gray-500">حجز ناجح</p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-4 text-center">
            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <Award className="w-5 h-5 text-purple-600" />
            </div>
            <p className="text-2xl font-bold text-gray-900">100%</p>
            <p className="text-xs text-gray-500">موثوق</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="max-w-md mx-auto px-4 mb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">الإجراءات السريعة</h2>
        <div className="grid grid-cols-2 gap-4">
          <Link
            to="/booking"
            className="bg-gradient-to-br from-blue-600 to-indigo-600 text-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
          >
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-3">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg mb-1">حجز جديد</h3>
            <p className="text-sm text-blue-100">احجز حارس الآن</p>
          </Link>

          <Link
            to="/my-bookings"
            className="bg-white border-2 border-gray-200 rounded-2xl p-6 shadow-md hover:shadow-lg transition-all"
          >
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-3">
              <Search className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="font-bold text-lg mb-1 text-gray-900">حجوزاتي</h3>
            <p className="text-sm text-gray-600">عرض الحجوزات</p>
          </Link>
        </div>
      </div>

      {/* Popular Services */}
      <div className="max-w-md mx-auto px-4 pb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">الخدمات الأكثر طلباً</h2>
          <Link to="/booking" className="text-blue-600 text-sm font-medium flex items-center gap-1">
            <span>عرض الكل</span>
            <ChevronLeft className="w-4 h-4 transform rotate-180" />
          </Link>
        </div>

        <div className="space-y-3">
          <Link
            to="/booking/residential"
            className="flex items-center gap-4 bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition-shadow"
          >
            <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <Home className="w-7 h-7 text-blue-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-900 mb-1">حراسة منزلية أثناء السفر</h3>
              <p className="text-sm text-gray-600">حماية منزلك طوال فترة سفرك</p>
            </div>
            <div className="text-left">
              <p className="text-xs text-gray-500">من</p>
              <p className="font-bold text-blue-600">150 ريال</p>
            </div>
          </Link>

          <Link
            to="/booking/villa"
            className="flex items-center gap-4 bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition-shadow"
          >
            <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <Building2 className="w-7 h-7 text-purple-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-900 mb-1">حراسة الفلل والقصور</h3>
              <p className="text-sm text-gray-600">خدمة فاخرة خلال سفرك</p>
            </div>
            <div className="text-left">
              <p className="text-xs text-gray-500">من</p>
              <p className="font-bold text-purple-600">250 ريال</p>
            </div>
          </Link>

          <Link
            to="/booking/temporary"
            className="flex items-center gap-4 bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition-shadow"
          >
            <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <Users className="w-7 h-7 text-green-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-900 mb-1">حراسة قصيرة المدة</h3>
              <p className="text-sm text-gray-600">مثالي للرحلات القصيرة</p>
            </div>
            <div className="text-left">
              <p className="text-xs text-gray-500">من</p>
              <p className="font-bold text-green-600">100 ريال</p>
            </div>
          </Link>
        </div>
      </div>

      {/* Features Banner */}
      <div className="max-w-md mx-auto px-4 pb-6">
        <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-6 text-white shadow-xl">
          <h3 className="text-xl font-bold mb-2">لماذا أثاث صوف؟</h3>
          <p className="text-indigo-100 mb-4 text-sm">
            نوفر لك أفضل خدمات الحراسة مع ضمان الجودة والاحترافية
          </p>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
              <p className="font-bold mb-1">24/7</p>
              <p className="text-xs text-indigo-100">خدمة على مدار الساعة</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
              <p className="font-bold mb-1">معتمدون</p>
              <p className="text-xs text-indigo-100">حراس مدربون ومرخصون</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
              <p className="font-bold mb-1">سريع</p>
              <p className="text-xs text-indigo-100">استجابة فورية</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
              <p className="font-bold mb-1">موثوق</p>
              <p className="text-xs text-indigo-100">تأمين شامل</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}