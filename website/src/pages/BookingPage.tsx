import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { 
  ArrowRight, 
  Calendar, 
  Clock, 
  MapPin, 
  FileText,
  CheckCircle,
  Home,
  Users,
  Building2,
  Castle,
  Clock as ClockIcon
} from "lucide-react";
import { services } from "../data/services";
import { getCurrentUser } from "../utils/auth";
import { saveBooking, calculatePrice } from "../utils/booking";

const iconMap: Record<string, any> = {
  Home,
  Users,
  Building2,
  Castle,
  Clock: ClockIcon,
};

export function BookingDetailsPage() {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const user = getCurrentUser();
  
  const service = services.find(s => s.id === serviceId);
  
  const [formData, setFormData] = useState({
    date: "",
    duration: 8,
    address: "",
    notes: "",
  });
  
  const [showConfirmation, setShowConfirmation] = useState(false);
  
  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>الخدمة غير موجودة</p>
      </div>
    );
  }
  
  const Icon = iconMap[service.icon];
  const totalPrice = calculatePrice(service.basePrice, service.pricePerHour, formData.duration);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) return;
    
    saveBooking({
      serviceId: service.id,
      serviceTitle: service.title,
      userId: user.email,
      date: formData.date,
      duration: formData.duration,
      address: formData.address,
      notes: formData.notes,
      totalPrice,
      status: "confirmed",
    });
    
    setShowConfirmation(true);
    
    setTimeout(() => {
      navigate("/app/my-bookings");
    }, 2000);
  };
  
  if (showConfirmation) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">تم الحجز بنجاح!</h2>
          <p className="text-gray-600 mb-6">
            سيتم التواصل معك قريباً لتأكيد الحجز
          </p>
          <div className="text-sm text-gray-500">
            جاري التحويل إلى صفحة الحجوزات...
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
        <div className="max-w-md mx-auto px-4 py-4">
          <button
            onClick={() => navigate("/app/home")}
            className="flex items-center gap-2 text-white mb-4 hover:opacity-80"
          >
            <ArrowRight className="w-5 h-5" />
            <span>العودة</span>
          </button>
          
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <Icon className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl font-bold mb-1">{service.title}</h1>
              <p className="text-blue-100 text-sm">{service.description}</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Form */}
      <div className="max-w-md mx-auto px-4 py-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Date */}
          <div className="bg-white rounded-2xl shadow-md p-4">
            <label className="flex items-center gap-2 text-gray-700 font-medium mb-3">
              <Calendar className="w-5 h-5 text-blue-600" />
              <span>تاريخ بدء الخدمة</span>
            </label>
            <input
              type="date"
              required
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              min={new Date().toISOString().split('T')[0]}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none text-lg"
            />
          </div>
          
          {/* Duration */}
          <div className="bg-white rounded-2xl shadow-md p-4">
            <label className="flex items-center gap-2 text-gray-700 font-medium mb-3">
              <Clock className="w-5 h-5 text-blue-600" />
              <span>مدة الخدمة (ساعات)</span>
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[4, 8, 12, 24].map((hours) => (
                <button
                  key={hours}
                  type="button"
                  onClick={() => setFormData({ ...formData, duration: hours })}
                  className={`py-3 px-4 rounded-xl font-medium transition-all ${
                    formData.duration === hours
                      ? "bg-blue-600 text-white shadow-lg"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {hours}
                </button>
              ))}
            </div>
            <input
              type="number"
              min="1"
              value={formData.duration}
              onChange={(e) => setFormData({ ...formData, duration: Number(e.target.value) })}
              className="w-full mt-3 px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none"
              placeholder="أو أدخل عدد الساعات"
            />
          </div>
          
          {/* Address */}
          <div className="bg-white rounded-2xl shadow-md p-4">
            <label className="flex items-center gap-2 text-gray-700 font-medium mb-3">
              <MapPin className="w-5 h-5 text-blue-600" />
              <span>العنوان</span>
            </label>
            <textarea
              required
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              rows={3}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none resize-none"
              placeholder="أدخل العنوان بالتفصيل..."
            />
          </div>
          
          {/* Notes */}
          <div className="bg-white rounded-2xl shadow-md p-4">
            <label className="flex items-center gap-2 text-gray-700 font-medium mb-3">
              <FileText className="w-5 h-5 text-blue-600" />
              <span>ملاحظات إضافية (اختياري)</span>
            </label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              rows={3}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none resize-none"
              placeholder="أي ملاحظات خاصة..."
            />
          </div>
          
          {/* Price Summary */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-4 border-2 border-blue-200">
            <h3 className="font-bold text-gray-900 mb-3">ملخص التكلفة</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">السعر الأساسي</span>
                <span className="font-medium">{service.basePrice} ريال</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">السعر بالساعة</span>
                <span className="font-medium">{service.pricePerHour} ريال</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">عدد الساعات</span>
                <span className="font-medium">{formData.duration} ساعة</span>
              </div>
              <div className="border-t-2 border-blue-200 pt-2 mt-2">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-gray-900">الإجمالي</span>
                  <span className="text-2xl font-bold text-blue-600">
                    {totalPrice} ريال
                  </span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-shadow"
          >
            تأكيد الحجز
          </button>
        </form>
      </div>
    </div>
  );
}