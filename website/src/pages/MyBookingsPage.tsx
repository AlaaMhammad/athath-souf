import { useState, useEffect } from "react";
import { Link } from "react-router";
import { 
  Calendar, 
  Clock, 
  MapPin, 
  CheckCircle, 
  XCircle, 
  AlertCircle,
  Package,
} from "lucide-react";
import { getCurrentUser } from "../utils/auth";
import { getUserBookings, Booking } from "../utils/booking";

const statusConfig = {
  all: {
    label: "الكل",
    icon: Package,
    color: "text-gray-600",
    bgColor: "bg-gray-50",
    borderColor: "border-gray-200",
  },
  confirmed: {
    label: "جاري التنفيذ",
    icon: AlertCircle,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
  },
  completed: {
    label: "مكتملة",
    icon: CheckCircle,
    color: "text-green-600",
    bgColor: "bg-green-50",
    borderColor: "border-green-200",
  },
};

export function MyBookingsPage() {
  const user = getCurrentUser();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filter, setFilter] = useState<"all" | Booking["status"]>("all");
  
  useEffect(() => {
    if (user) {
      // Force reload from localStorage
      const userBookings = getUserBookings(user.email);
      console.log("Loaded bookings:", userBookings); // Debug
      setBookings(userBookings.sort((a, b) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      ));
    }
  }, [user?.email]);
  
  const filteredBookings = filter === "all" 
    ? bookings 
    : bookings.filter(b => b.status === filter);
  
  console.log("Filtered bookings:", filteredBookings); // Debug
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
        <div className="max-w-md mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold mb-2">حجوزاتي</h1>
          <p className="text-blue-100">إدارة جميع حجوزاتك في مكان واحد</p>
        </div>
      </div>
      
      {/* Filters */}
      <div className="max-w-md mx-auto px-4 py-4">
        <div className="bg-white rounded-2xl shadow-md p-2 flex gap-2 overflow-x-auto">
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-2 rounded-xl font-medium whitespace-nowrap transition-all ${
              filter === "all"
                ? "bg-blue-600 text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            الكل ({bookings.length})
          </button>
          <button
            onClick={() => setFilter("confirmed")}
            className={`px-4 py-2 rounded-xl font-medium whitespace-nowrap transition-all ${
              filter === "confirmed"
                ? "bg-blue-600 text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            جاري التنفيذ ({bookings.filter(b => b.status === "confirmed").length})
          </button>
          <button
            onClick={() => setFilter("completed")}
            className={`px-4 py-2 rounded-xl font-medium whitespace-nowrap transition-all ${
              filter === "completed"
                ? "bg-blue-600 text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            مكتملة ({bookings.filter(b => b.status === "completed").length})
          </button>
        </div>
      </div>
      
      {/* Bookings List */}
      <div className="max-w-md mx-auto px-4 pb-6">
        {filteredBookings.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-md p-8 text-center">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Package className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              لا توجد حجوزات
            </h3>
            <p className="text-gray-600 mb-6">
              ابدأ بحجز خدمة حراسة الآ��
            </p>
            <Link
              to="/booking"
              className="inline-block bg-blue-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors"
            >
              تصفح الخدمات
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredBookings.map((booking) => {
              const statusInfo = statusConfig[booking.status] || statusConfig.confirmed;
              const StatusIcon = statusInfo.icon;
              
              return (
                <div
                  key={booking.id}
                  className={`bg-white rounded-2xl shadow-md overflow-hidden border-2 ${statusInfo.borderColor}`}
                >
                  <div className={`${statusInfo.bgColor} px-4 py-3 flex items-center justify-between`}>
                    <div className="flex items-center gap-2">
                      <StatusIcon className={`w-5 h-5 ${statusInfo.color}`} />
                      <span className={`font-medium ${statusInfo.color}`}>
                        {statusInfo.label}
                      </span>
                    </div>
                    <span className="text-sm text-gray-600">
                      رقم الحجز: {booking.id}
                    </span>
                  </div>
                  
                  <div className="p-4">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {booking.serviceTitle}
                    </h3>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-start gap-3">
                        <Calendar className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-sm text-gray-500">التاريخ</p>
                          <p className="font-medium text-gray-900">
                            {new Date(booking.date).toLocaleDateString('ar-SA', {
                              weekday: 'long',
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                            })}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3">
                        <Clock className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-sm text-gray-500">المدة</p>
                          <p className="font-medium text-gray-900">
                            {booking.duration} ساعة
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3">
                        <MapPin className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-sm text-gray-500">العنوان</p>
                          <p className="font-medium text-gray-900">
                            {booking.address}
                          </p>
                        </div>
                      </div>
                      
                      {booking.notes && (
                        <div className="bg-gray-50 rounded-xl p-3 mt-2">
                          <p className="text-sm text-gray-500 mb-1">الملاحظات</p>
                          <p className="text-sm text-gray-700">{booking.notes}</p>
                        </div>
                      )}
                    </div>
                    
                    <div className="flex items-center justify-between pt-3 border-t-2 border-gray-100">
                      <span className="text-gray-600">المبلغ الإجمالي</span>
                      <span className="text-2xl font-bold text-blue-600">
                        {booking.totalPrice} ريال
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}