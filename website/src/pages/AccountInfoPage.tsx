import { useState } from "react";
import { useNavigate } from "react-router";
import { 
  ArrowLeft, 
  User, 
  Mail, 
  Phone, 
  Lock,
  Save,
  Edit2,
  Camera
} from "lucide-react";
import { getCurrentUser } from "../utils/auth";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function AccountInfoPage() {
  const navigate = useNavigate();
  const user = getCurrentUser();
  
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  
  const handleSave = () => {
    if (!user) return;
    
    // Validate passwords if trying to change
    if (formData.newPassword) {
      if (formData.newPassword !== formData.confirmPassword) {
        alert("كلمة المرور الجديدة غير متطابقة");
        return;
      }
      if (formData.currentPassword !== user.password) {
        alert("كلمة المرور الحالية غير صحيحة");
        return;
      }
    }
    
    // Update user data
    const updatedUser = {
      ...user,
      name: formData.name,
      phone: formData.phone,
      password: formData.newPassword || user.password,
    };
    
    localStorage.setItem("user", JSON.stringify(updatedUser));
    
    // Update in users array
    const usersStr = localStorage.getItem("users");
    if (usersStr) {
      const users = JSON.parse(usersStr);
      const updatedUsers = users.map((u: any) => 
        u.email === user.email ? updatedUser : u
      );
      localStorage.setItem("users", JSON.stringify(updatedUsers));
    }
    
    alert("تم حفظ التغييرات بنجاح");
    setIsEditing(false);
    setFormData({
      ...formData,
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  };
  
  if (!user) {
    return null;
  }
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
        <div className="max-w-md mx-auto px-4 py-6">
          <button
            onClick={() => navigate("/profile")}
            className="flex items-center gap-2 mb-4 hover:opacity-80"
          >
            <ArrowLeft className="w-5 h-5 transform rotate-180" />
            <span>العودة</span>
          </button>
          <h1 className="text-3xl font-bold">معلومات الحساب</h1>
          <p className="text-blue-100 mt-2">عرض وتعديل البيانات الشخصية</p>
        </div>
      </div>
      
      {/* Content */}
      <div className="max-w-md mx-auto px-4 py-6">
        <div className="bg-white rounded-2xl shadow-md p-6 space-y-6">
          {/* Profile Picture */}
          <div className="flex flex-col items-center gap-4 pb-6 border-b-2 border-gray-100">
            <div className="relative">
              <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-blue-100">
                <ImageWithFallback
                  src={user.picture}
                  alt={user.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <button className="absolute bottom-0 right-0 w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center shadow-lg hover:bg-blue-700 transition-colors">
                <Camera className="w-5 h-5 text-white" />
              </button>
            </div>
            <div className="text-center">
              <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
              <p className="text-sm text-gray-500">{user.email}</p>
            </div>
          </div>
          
          {/* Name */}
          <div>
            <label className="flex items-center gap-2 text-gray-700 mb-2">
              <User className="w-5 h-5 text-blue-600" />
              <span>الاسم الكامل</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              disabled={!isEditing}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none disabled:bg-gray-100 disabled:text-gray-600"
            />
          </div>
          
          {/* Email */}
          <div>
            <label className="flex items-center gap-2 text-gray-700 mb-2">
              <Mail className="w-5 h-5 text-blue-600" />
              <span>البريد الإلكتروني</span>
            </label>
            <input
              type="email"
              value={formData.email}
              disabled
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl bg-gray-100 text-gray-600 cursor-not-allowed"
            />
            <p className="text-xs text-gray-500 mt-1">لا يمكن تغيير البريد الإلكتروني</p>
          </div>
          
          {/* Phone */}
          <div>
            <label className="flex items-center gap-2 text-gray-700 mb-2">
              <Phone className="w-5 h-5 text-blue-600" />
              <span>رقم الجوال</span>
            </label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              disabled={!isEditing}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none disabled:bg-gray-100 disabled:text-gray-600"
            />
          </div>
          
          {/* Password Section - Only when editing */}
          {isEditing && (
            <>
              <div className="border-t-2 border-gray-100 pt-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">تغيير كلمة المرور</h3>
                <p className="text-sm text-gray-600 mb-4">
                  اترك الحقول فارغة إذا كنت لا تريد تغيير كلمة المرور
                </p>
              </div>
              
              {/* Current Password */}
              <div>
                <label className="flex items-center gap-2 text-gray-700 mb-2">
                  <Lock className="w-5 h-5 text-blue-600" />
                  <span>كلمة المرور الحالية</span>
                </label>
                <input
                  type="password"
                  value={formData.currentPassword}
                  onChange={(e) => setFormData({ ...formData, currentPassword: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none"
                  placeholder="••••••••"
                />
              </div>
              
              {/* New Password */}
              <div>
                <label className="flex items-center gap-2 text-gray-700 mb-2">
                  <Lock className="w-5 h-5 text-blue-600" />
                  <span>كلمة المرور الجديدة</span>
                </label>
                <input
                  type="password"
                  value={formData.newPassword}
                  onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none"
                  placeholder="••••••••"
                />
              </div>
              
              {/* Confirm Password */}
              <div>
                <label className="flex items-center gap-2 text-gray-700 mb-2">
                  <Lock className="w-5 h-5 text-blue-600" />
                  <span>تأكيد كلمة المرور الجديدة</span>
                </label>
                <input
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none"
                  placeholder="••••••••"
                />
              </div>
            </>
          )}
          
          {/* Action Buttons */}
          <div className="pt-4 space-y-3">
            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors"
              >
                <Edit2 className="w-5 h-5" />
                <span>تعديل البيانات</span>
              </button>
            ) : (
              <>
                <button
                  onClick={handleSave}
                  className="w-full bg-green-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-green-700 transition-colors"
                >
                  <Save className="w-5 h-5" />
                  <span>حفظ التغييرات</span>
                </button>
                
                <button
                  onClick={() => {
                    setIsEditing(false);
                    setFormData({
                      name: user.name,
                      email: user.email,
                      phone: user.phone,
                      currentPassword: "",
                      newPassword: "",
                      confirmPassword: "",
                    });
                  }}
                  className="w-full bg-gray-200 text-gray-700 py-4 rounded-xl font-bold hover:bg-gray-300 transition-colors"
                >
                  إلغاء
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}