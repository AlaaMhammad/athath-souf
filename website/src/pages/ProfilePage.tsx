import { useNavigate } from "react-router";
import { 
  User, 
  Mail, 
  LogOut, 
  Shield, 
  Phone,
  MapPin,
  Bell,
  HelpCircle,
  FileText,
  Star,
  ChevronLeft,
  Trash2
} from "lucide-react";
import { getCurrentUser, logout, deleteAccount } from "../utils/auth";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useState } from "react";

export function ProfilePage() {
  const navigate = useNavigate();
  const user = getCurrentUser();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  
  const handleLogout = () => {
    logout();
    navigate("/app/login");
  };
  
  const handleDeleteAccount = () => {
    setShowDeleteConfirm(true);
  };
  
  const confirmDelete = () => {
    const success = deleteAccount();
    if (success) {
      navigate("/app/login");
    }
  };
  
  if (!user) {
    return null;
  }
  
  const menuItems = [
    {
      icon: User,
      label: "معلومات الحساب",
      description: "عرض وتعديل البيانات الشخصية",
      action: () => navigate("/app/account-info"),
    },
    {
      icon: Shield,
      label: "سياسة الخصوصية",
      description: "كيف نحمي بياناتك ونستخدمها",
      action: () => navigate("/app/privacy"),
    },
    {
      icon: HelpCircle,
      label: "المساعدة والدعم",
      description: "تواصل معنا للحصول على المساعدة",
      action: () => navigate("/app/support"),
    },
    {
      icon: FileText,
      label: "الشروط والأحكام",
      description: "اطلع على شروط الخدمة",
      action: () => navigate("/app/terms"),
    },
  ];
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
        <div className="max-w-md mx-auto px-4 py-6">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-8 h-8" />
            <h1 className="text-2xl font-bold">الملف الشخصي</h1>
          </div>
        </div>
      </div>
      
      {/* Profile Card */}
      <div className="max-w-md mx-auto px-4 -mt-6 mb-6">
        <div className="bg-white rounded-3xl shadow-xl p-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-blue-100 flex-shrink-0">
              <ImageWithFallback
                src={user.picture}
                alt={user.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900 mb-1">
                {user.name}
              </h2>
              <div className="flex items-center gap-2 text-gray-600">
                <Mail className="w-4 h-4" />
                <span className="text-sm">{user.email}</span>
              </div>
            </div>
          </div>
          
          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-3 mb-4">
            <div className="bg-blue-50 rounded-xl p-3 text-center">
              <p className="text-2xl font-bold text-blue-600">12</p>
              <p className="text-xs text-gray-600">حجوزات</p>
            </div>
            <div className="bg-green-50 rounded-xl p-3 text-center">
              <p className="text-2xl font-bold text-green-600">4.9</p>
              <p className="text-xs text-gray-600">التقييم</p>
            </div>
            <div className="bg-purple-50 rounded-xl p-3 text-center">
              <p className="text-2xl font-bold text-purple-600">عضو VIP</p>
              <p className="text-xs text-gray-600">المستوى</p>
            </div>
          </div>
          
          {/* Contact Info */}
          <div className="space-y-3 pt-4 border-t-2 border-gray-100">
            <div className="flex items-center gap-3 text-gray-700">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Phone className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500">رقم الجوال</p>
                <p className="font-medium">{user.phone}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 text-gray-700">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <MapPin className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500">المدينة</p>
                <p className="font-medium">الرياض، المملكة العربية السعودية</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Menu Items */}
      <div className="max-w-md mx-auto px-4 pb-6">
        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={index}
                onClick={item.action}
                className={`w-full flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors ${
                  index !== menuItems.length - 1 ? "border-b border-gray-100" : ""
                }`}
              >
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon className="w-6 h-6 text-blue-600" />
                </div>
                <div className="flex-1 text-right">
                  <p className="font-medium text-gray-900">{item.label}</p>
                  <p className="text-sm text-gray-500">{item.description}</p>
                </div>
                <ChevronLeft className="w-5 h-5 text-gray-400 flex-shrink-0 transform rotate-180" />
              </button>
            );
          })}
        </div>
        
        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="w-full mt-4 bg-red-50 border-2 border-red-200 text-red-600 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-red-100 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span>تسجيل الخروج</span>
        </button>
        
        {/* Delete Account Button */}
        <button
          onClick={handleDeleteAccount}
          className="w-full mt-3 bg-white border-2 border-red-300 text-red-600 py-3 rounded-2xl font-medium flex items-center justify-center gap-2 hover:bg-red-50 transition-colors"
        >
          <Trash2 className="w-5 h-5" />
          <span>حذف الحساب</span>
        </button>
        
        {/* App Version */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">athath souf</p>
          <p className="text-xs text-gray-400 mt-1">الإصدار 1.0.0</p>
        </div>
      </div>
      
      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-sm w-full p-6 animate-fade-in">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Trash2 className="w-8 h-8 text-red-600" />
            </div>
            
            <h3 className="text-2xl font-bold text-gray-900 mb-2 text-center">
              تأكيد حذف الحساب
            </h3>
            
            <p className="text-gray-600 text-center mb-6">
              هل أنت متأكد من حذف حسابك؟ سيتم حذف جميع بياناتك وحجوزاتك بشكل نهائي ولا يمكن استرجاعها.
            </p>
            
            <div className="space-y-3">
              <button
                onClick={confirmDelete}
                className="w-full bg-red-600 text-white py-3 rounded-xl font-bold hover:bg-red-700 transition-colors"
              >
                نعم، احذف الحساب
              </button>
              
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="w-full bg-gray-100 text-gray-700 py-3 rounded-xl font-bold hover:bg-gray-200 transition-colors"
              >
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}