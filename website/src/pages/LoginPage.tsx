import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { Shield, Mail, Lock, AlertCircle, Info, ArrowRight } from "lucide-react";
import { login } from "../utils/auth";

export function LoginPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const user = login(formData.email, formData.password);
    
    if (user) {
      navigate("/app/home");
    } else {
      setError("البريد الإلكتروني أو كلمة المرور غير صحيحة");
    }
    
    setLoading(false);
  };

  const useDemoAccount = () => {
    setFormData({
      email: "demo@athathsouf.shop",
      password: "123456",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Back to Website Button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium mb-6 transition-colors"
        >
          <ArrowRight className="w-5 h-5" />
          العودة للموقع
        </Link>

        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
            <Shield className="w-12 h-12 text-blue-600" />
          </div>
          <h1 className="text-4xl font-bold text-blue-600 mb-2 drop-shadow-sm">athath souf</h1>
          <p className="text-lg text-gray-700 font-medium">نظام حجز حراس المنازل</p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-3xl shadow-xl p-8 mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            تسجيل الدخول
          </h2>

          {error && (
            <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4 mb-4 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                البريد الإلكتروني
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2">
                  <Mail className="w-5 h-5 text-gray-400" />
                </div>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none"
                  placeholder="example@email.com"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                كلمة المرور
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2">
                  <Lock className="w-5 h-5 text-gray-400" />
                </div>
                <input
                  type="password"
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {/* Forgot Password */}
            <div className="text-right">
              <Link
                to="/app/forgot-password"
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                نسيت كلمة المرور؟
              </Link>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all disabled:opacity-50"
            >
              {loading ? "جاري الدخول..." : "تسجيل الدخول"}
            </button>
          </form>

          {/* Register Link */}
          <div className="mt-6 text-center">
            <p className="text-gray-600">
              ليس لديك حساب?{" "}
              <Link
                to="/app/register"
                className="text-blue-600 hover:text-blue-700 font-bold"
              >
                إنشاء حساب جديد
              </Link>
            </p>
          </div>
        </div>
        
        {/* Demo Account Info */}
        <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-6">
          <div className="flex items-start gap-3">
            <Info className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-blue-900 mb-2">حساب تجريبي</h3>
              <p className="text-sm text-blue-800 mb-3">
                يمكنك تجربة التطبيق باستخدام الحساب التجريبي:
              </p>
              <div className="bg-white rounded-xl p-4 space-y-2 text-sm">
                <div>
                  <span className="text-gray-600">البريد: </span>
                  <span className="font-mono text-blue-600">demo@athathsouf.shop</span>
                </div>
                <div>
                  <span className="text-gray-600">كلمة السر: </span>
                  <span className="font-mono text-blue-600">123456</span>
                </div>
              </div>
              <button
                onClick={useDemoAccount}
                className="mt-3 text-sm text-blue-600 hover:text-blue-700 font-medium underline"
              >
                استخدم الحساب التجريبي
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}